const express = require('express');
const app = express();
const port = 3000;
const ordersRoutes = require('./routes/ordersRoutes');

app.use(express.json());

// Rute utama orders
app.use('/api/orders', ordersRoutes);

// Endpoint info (sesuai prinsip Discoverability)
app.get('/api/info', (req, res) => {
  res.json({
    status: 'success',
    message: 'UTS Web Service Engineering - Orders API',
    author: 'Rifat Alhadi',
    nim: '230104040228',
    resource: 'orders'
  });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
