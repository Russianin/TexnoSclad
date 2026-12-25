const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const pool = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10kb' }));

const swaggerSpec = swaggerJsdoc({
    definition: {
        openapi: '3.0.0',
        info: { title: 'Equipment API', version: '1.0.0' },
    },
    apis: ['./app.js'],
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const auth = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ error: 'Требуется авторизация' });
    const token = header.split(' ')[1];
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ error: 'Неверный токен' });
    }
};

const adminOnly = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Доступ только для администратора' });
    }
    next();
};

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('select 1');
        res.status(200).json({ status: 'ok', db: 'connected' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', db: 'disconnected' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Введите email и пароль' });
        }
        const result = await pool.query('select * from users where email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }
        const user = result.rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.json({ token, role: user.role, email: user.email });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

/**
 * @swagger
 * /api/equipment:
 *   get:
 *     summary: Список оборудования
 *     responses:
 *       200:
 *         description: Список
 */

app.get('/api/equipment', async (req, res) => {
    try {
        const { search, category_id, status } = req.query;
        let conditions = [];
        let values = [];
        let idx = 1;

        if (search && search.trim() !== '') {
            conditions.push(`(e.name ilike $${idx} or e.inv_num ilike $${idx})`);
            values.push(`%${search.trim()}%`);
            idx++;
        }
        if (category_id) {
            conditions.push(`e.categories_id = $${idx}`);
            values.push(category_id);
            idx++;
        }
        if (status) {
            conditions.push(`e.status = $${idx}`);
            values.push(status);
            idx++;
        }

        const whereClause = conditions.length > 0 ? `where ${conditions.join(' and ')}` : '';

        const query = `
      select 
        e.id, e.inv_num, e.name, e.manufactured, e.model, e.status, e.created_at, 
        e.categories_id, e.employees_id, e.locations_id,
        c.name as category_name,
        emp.full_name as employee_name, 
        loc.name as location_name
      from equipment e
      left join categories c on e.categories_id = c.id
      left join employees emp on e.employees_id = emp.id
      left join locations loc on e.locations_id = loc.id
      ${whereClause}
      order by e.id asc;
    `;
        const result = await pool.query(query, values);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/equipment/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
      select 
        e.id, e.inv_num, e.name, e.manufactured, e.model, e.status, e.created_at, 
        e.categories_id, e.employees_id, e.locations_id,
        c.name as category_name,
        emp.full_name as employee_name, 
        loc.name as location_name
      from equipment e
      left join categories c on e.categories_id = c.id
      left join employees emp on e.employees_id = emp.id
      left join locations loc on e.locations_id = loc.id
      where e.id = $1;
    `;
        const result = await pool.query(query, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Оборудование не найдено' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.post('/api/equipment', auth, adminOnly, async (req, res) => {
    try {
        const { name, inv_num, categories_id, status, manufactured, model, employees_id, locations_id } = req.body;

        if (!name || !inv_num) {
            return res.status(400).json({ error: 'Поля name и inv_num обязательны' });
        }

        const query = `
      insert into equipment (name, inv_num, categories_id, status, manufactured, model, employees_id, locations_id)
      values ($1, $2, $3, $4, $5, $6, $7, $8)
      returning *;
    `;

        const values = [
            name,
            inv_num,
            categories_id || null,
            status || 'В эксплуатации',
            manufactured || null,
            model || null,
            employees_id || null,
            locations_id || null
        ];

        const result = await pool.query(query, values);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        if (err.code === '23505') {
            return res.status(409).json({ error: 'Оборудование с таким инвентарным номером уже существует' });
        }
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.put('/api/equipment/:id', auth, adminOnly, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, inv_num, categories_id, status, manufactured, model, employees_id, locations_id } = req.body;

        if (!name || !inv_num) {
            return res.status(400).json({ error: 'Поля name и inv_num обязательны' });
        }

        const query = `
      update equipment 
      set name = $1, inv_num = $2, categories_id = $3, status = $4, 
          manufactured = $5, model = $6, employees_id = $7, locations_id = $8
      where id = $9
      returning *;
    `;

        const values = [
            name, inv_num, categories_id || null, status || 'В эксплуатации',
            manufactured || null, model || null, employees_id || null, locations_id || null, id
        ];

        const result = await pool.query(query, values);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Оборудование не найдено' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.delete('/api/equipment/:id', auth, adminOnly, async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('delete from equipment where id = $1 returning *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Оборудование не найдено' });
        }
        res.json({ message: 'Оборудование удалено', deleted: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/categories', async (req, res) => {
    try {
        const result = await pool.query('select * from categories order by id asc');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/employees', async (req, res) => {
    try {
        const result = await pool.query('select * from employees order by full_name asc');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.get('/api/locations', async (req, res) => {
    try {
        const result = await pool.query('select * from locations order by id asc');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

const distDir = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req, res, next) => {
        if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
        res.sendFile(path.join(distDir, 'index.html'));
    });
}

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
    console.error('Ошибка сервера:', err.message);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;