const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();

app.use(cors());

app.use(express.json({limit: '10kb'}));

app.get('/api/health', async (req, res) => {
    try{
        await pool.query('select 1');
        res.status(200).json({status: 'ok', db: 'connected'});

    }catch (err){
        res.status(500).json({status: 'error', db: 'disconnected'});
    }
});

app.get('/api/equipment', async (req, res) =>{
    try{
        const query = `
        select
        e.id, e.inv_num, e.name, e.manufactured, e.model, e.status, e.created_at, 
        c.name as category_name,
        emp.full_name as employees_name,
        loc.name as location_name
        from equipment e
        left join categories c on e.categories_id = c.id
        left join employees emp on e.employees_id = emp.id
        left join locations loc on e.locations_id = loc.id
        order by e.id asc;
        `;
        const result = await pool.query(query);
        res.json(result.rows);
    }catch(err){
        console.error(err);
        res.status(500).json({error: 'Ошибка сервера'});
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
