const Sale = require('../models/sale');
const Product = require('../models/product');

exports.buy = async (req, res) => {
  if (!req.session.user || req.session.user.role !== 'user') {
    return res.redirect('/login');
  }
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (product && product.stock >= quantity) {
    product.stock -= quantity;
    await product.save();
    await Sale.create({ productId, quantity });
    return res.redirect('/products/bookings');
  } else {
    return res.render('products/book', { products: await Product.find(), error: 'Not enough stock' });
  }
};
