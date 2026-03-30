const express = require('express');
const dotenv = require('dotenv');
const pool = require('./config/db');
const menuRoutes = require('./routes/menuRoutes'); // Import routes yang baru dibuat

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Menggunakan routes untuk endpoint /menus
app.use('/', menuRoutes);

// Endpoint test koneksi (bisa dibiarkan untuk jaga-jaga)
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ message: 'Koneksi Berhasil!', time: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server aktif di http://localhost:${PORT}`);
});