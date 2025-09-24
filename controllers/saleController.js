const Sale = require('../models/sale');
const Product = require('../models/product');

exports.list = async (req, res) => {
  const sales = await Sale.find().populate('productId');
  const products = await Product.find();
  res.render('sales/list', { sales, products });
};

exports.createForm = async (req, res) => {
  const products = await Product.find();
  res.render('sales/create', { products });
};

exports.create = async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (product && product.stock >= quantity) {
    product.stock -= quantity;
    await product.save();
    await Sale.create({ productId, quantity });
    res.redirect('/sales');
  } else {
    const products = await Product.find();
    res.render('sales/create', { products, error: 'Not enough stock' });
  }
};
