const Product = require('../models/product');

exports.list = async (req, res) => {
  const products = await Product.find();
  res.render('products/list', { products });
};

exports.createForm = (req, res) => {
  res.render('products/create');
};

exports.create = async (req, res) => {
  const { name, category, price, stock } = req.body;
  await Product.create({ name, category, price, stock });
  res.redirect('/products');
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('products/edit', { product });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/products');
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
