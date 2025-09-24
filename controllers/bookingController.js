const Booking = require('../models/booking');
const Product = require('../models/product');

exports.list = async (req, res) => {
  const bookings = await Booking.find().populate('productId');
  const products = await Product.find();
  const isAdmin = req.session.user && req.session.user.role === 'admin';
  res.render('products/bookings', { bookings, products, isAdmin });
};

exports.createForm = async (req, res) => {
  const products = await Product.find();
  res.render('products/book', { products });
};

exports.create = async (req, res) => {
  if (!req.session.user || req.session.user.role !== 'user') {
    return res.redirect('/login');
  }
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (product && product.stock >= quantity) {
    product.stock -= quantity;
    await product.save();
    await Booking.create({ productId, userEmail: req.session.user.email, quantity });
    res.redirect('/products/bookings');
  } else {
    const products = await Product.find();
    res.render('products/book', { products, error: 'Not enough stock' });
  }
};
