const express = require('express');
const db = require('../config/db');
const { authenticate, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [products] = await db.execute('SELECT id, name, description, price, image_url, stock FROM products ORDER BY id DESC');
    res.json({ success: true, products });
  } catch (error) {
    console.error('Products error:', error.message);
    res.status(500).json({ success: false, message: 'Could not load products.' });
  }
});

router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { name, description = '', price, image_url = '', stock = 0 } = req.body;
    const amount = Number(price), quantity = Number(stock);
    if (!name?.trim() || !Number.isFinite(amount) || amount <= 0 || !Number.isInteger(quantity) || quantity < 0) {
      return res.status(400).json({ success: false, message: 'Enter a product name, positive price and valid stock.' });
    }
    const [result] = await db.execute(
      'INSERT INTO products (name, description, price, image_url, stock) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), description, amount, image_url, quantity]
    );
    res.status(201).json({ success: true, message: 'Product added.', id: result.insertId });
  } catch (error) {
    console.error('Add product error:', error.message);
    res.status(500).json({ success: false, message: 'Could not add product.' });
  }
});

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.json({ success: true, message: 'Product deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not delete product.' });
  }
});

module.exports = router;
