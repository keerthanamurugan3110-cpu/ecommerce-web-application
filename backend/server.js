require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const authRoutes = require('./routers/authRoutes');
const productRoutes = require('./routers/productRoutes');
const orderRoutes = require('./routers/orderRoutes');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN ? process.env.FRONTEND_ORIGIN.split(',') : true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (req, res) => res.json({ success: true, message: 'E-Commerce Backend is Running!' }));
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ success: true, message: 'API and TiDB connection are working.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database connection failed.' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));
const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`E-Commerce API running at http://localhost:${PORT}`));
}
module.exports = app;
