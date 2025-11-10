const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/ordersController');

// ✅ Aktifkan hanya route POST (karena createOrder saja yang sudah ada)
router.post('/', ordersController.createOrder);

// ✅ Tambah GET test sederhana (untuk memastikan route aktif)
router.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Orders route aktif!' });
});

module.exports = router;
