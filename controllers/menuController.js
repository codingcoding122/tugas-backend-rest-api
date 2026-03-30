const pool = require('../config/db');

const createMenu = async (req, res) => {
    try {
        const { name, description, price } = req.body;
        const newMenu = await pool.query(
            'INSERT INTO menus (name, description, price) VALUES ($1, $2, $3) RETURNING *',
            [name, description, price]
        );
        res.status(201).json(newMenu.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getAllMenus = async (req, res) => {
    try {
        const allMenus = await pool.query('SELECT * FROM menus');
        res.status(200).json({ page: 1, limit: 10, total_pages: 1, data: allMenus.rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getMenuById = async (req, res) => {
    try {
        const { id } = req.params;
        const menu = await pool.query('SELECT * FROM menus WHERE id = $1', [id]);
        if (menu.rows.length === 0) return res.status(404).json({ message: "Menu tidak ditemukan" });
        res.status(200).json(menu.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateMenu = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, is_available } = req.body;
        const updateQuery = await pool.query(
            'UPDATE menus SET name = $1, description = $2, price = $3, is_available = $4 WHERE id = $5 RETURNING *',
            [name, description, price, is_available, id]
        );
        if (updateQuery.rows.length === 0) return res.status(404).json({ message: "Menu tidak ditemukan" });
        res.status(200).json(updateQuery.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteMenu = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteQuery = await pool.query('DELETE FROM menus WHERE id = $1 RETURNING *', [id]);
        if (deleteQuery.rows.length === 0) return res.status(404).json({ message: "Menu tidak ditemukan" });
        res.status(200).json({ message: "Menu deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { createMenu, getAllMenus, getMenuById, updateMenu, deleteMenu };