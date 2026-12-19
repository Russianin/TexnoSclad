const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const pool = require('./db');
require('dotenv').config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.status(200).json({ status: 'ok', db: 'connected' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', db: 'disconnected' });
    }
});

app.get('/api/equipment', async (req, res) => {
    try {
        const { search, category_id, status } = req.query;
        let conditions = [];
        let values = [];
        let idx = 1;

        if (search && search.trim() !== '') {
            conditions.push(`(e.name ILIKE $${idx} OR e.inv_num ILIKE $${idx})`);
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

        const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

        const query = `
            select 
                e.id, e.inv_num, e.name, e.manufactured, e.model, e.status, e.created_at, 
                e.categories_id, e.employees_id, e.locations_id,
                c.name AS category_name,
                emp.full_name AS employee_name, 
                loc.name AS location_name
            from equipment e
            left join categories c ON e.categories_id = c.id
            left join employees emp ON e.employees_id = emp.id
            left join locations loc ON e.locations_id = loc.id
            ${whereClause}
            order by e.id ASC;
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
                c.name AS category_name,
                emp.full_name AS employee_name, 
                loc.name AS location_name
            from equipment e
            left join categories c ON e.categories_id = c.id
            left join employees emp ON e.employees_id = emp.id
            left join locations loc ON e.locations_id = loc.id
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

app.get('/api/categories', async (req, res) => {
    try {
        const result = await pool.query('select * from categories order by id asc');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.post('/api/equipment', async (req, res) => {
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

app.put('/api/equipment/:id', async (req, res) => {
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

app.delete('/api/equipment/:id', async (req, res) => {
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

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
    console.error('Ошибка сервера:', err.message);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;