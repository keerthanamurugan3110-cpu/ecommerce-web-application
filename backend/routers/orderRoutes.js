const express = require('express');
const db = require('../config/db');
const { authenticate, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  const { items, shipping_address, phone } = req.body;
  if (!Array.isArray(items) || items.length === 0 || !shipping_address?.trim() || !phone?.trim()) {
    return res.status(400).json({ success: false, message: 'Cart, delivery address and phone are required.' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    let total = 0;
    const validated = [];
    for (const item of items) {
      const id = Number(item.product_id), quantity = Number(item.quantity);
      if (!Number.isInteger(id) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        throw new Error('Invalid cart item.');
      }
      const [rows] = await connection.execute('SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE', [id]);
      if (!rows.length) throw new Error('A product is no longer available.');
      if (rows[0].stock < quantity) throw new Error(`Not enough stock for ${rows[0].name}.`);
      const p = rows[0];
      total += Number(p.price) * quantity;
      validated.push({ product_id: p.id, quantity, price: Number(p.price) });
    }

    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id, total_amount, status, shipping_address, phone) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, total.toFixed(2), 'Pending', shipping_address.trim(), phone.trim()]
    );
    for (const item of validated) {
      await connection.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
        [orderResult.insertId, item.product_id, item.quantity, item.price]
      );
      await connection.execute('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);
    }
    await connection.commit();
    res.status(201).json({ success: true, message: 'Order placed successfully.', order_id: orderResult.insertId, total_amount: total.toFixed(2) });
  } catch (error) {
    await connection.rollback();
    res.status(400).json({ success: false, message: error.message || 'Could not place order.' });
  } finally {
    connection.release();
  }
});

router.get('/my-orders', authenticate, async (req, res) => {
  try {
    const [orders] = await db.execute(
      `SELECT o.id, o.total_amount, o.status, o.shipping_address, o.phone, o.created_at,
       GROUP_CONCAT(CONCAT(p.name, ' x ', oi.quantity) SEPARATOR ', ') AS items
       FROM orders o JOIN order_items oi ON oi.order_id = o.id
       JOIN products p ON p.id = oi.product_id
       WHERE o.user_id = ? GROUP BY o.id ORDER BY o.created_at DESC`, [req.user.id]
    );
    res.json({ success: true, orders });
  } catch (error) {
    console.error('My orders error:', error.message);
    res.status(500).json({ success: false, message: 'Could not load orders.' });
  }
});

router.get('/', authenticate, adminOnly, async (req, res) => {
  const [orders] = await db.execute(
    `SELECT o.id, o.user_id, u.name AS customer, o.total_amount, o.status, o.created_at
     FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.created_at DESC`
  );
  res.json({ success: true, orders });
});

router.patch('/:id/status', authenticate, adminOnly, async (req, res) => {
  const allowed = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const { status } = req.body;
  if (!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid order status.' });
  const [result] = await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Order not found.' });
  res.json({ success: true, message: 'Order status updated.' });
});

module.exports = router;
