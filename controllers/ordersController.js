const orders = require('../data/ordersData');

// ✅ POST: Bad Request jika field 'quantity' tidak ada di body
const createOrder = (req, res) => {
  const { product, quantity, price } = req.body;

  // 🧩 Validasi field wajib
  if (!product || !price) {
    return res.status(400).json({
      status: 'fail',
      message: "Field 'product' dan 'price' wajib diisi."
    });
  }

  // 🚫 Jika quantity tidak dikirim
  if (quantity === undefined || quantity === null || quantity === "") {
    return res.status(400).json({
      status: 'fail',
      message: "Field 'quantity' wajib diisi"
    });
  }

  // ✅ Jika semua lengkap → tambahkan order baru
  const newOrder = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    product,
    quantity,
    price
  };

  orders.push(newOrder);

  const responseData = {
    product: newOrder.product,
    quantity: newOrder.quantity,
    price: newOrder.price
  };

  return res.status(201).json({
    status: 'success',
    message: 'Order berhasil ditambahkan',
    data: responseData
  });
};

module.exports = {
  createOrder
};
