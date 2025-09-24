const Sale = require('../models/sale');
const Product = require('../models/product');

exports.daily = async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const sales = await Sale.find().populate('productId');
  const dailySales = sales.filter(s => s.date.toISOString().slice(0, 10) === today);
  const products = await Product.find();
  res.render('reports/daily', { dailySales, products });
};

exports.all = async (req, res) => {
  let { start, end } = req.query;
  let filter = {};
  if (start && end) {
    // Set start to 00:00:00 and end to 23:59:59.999 for the selected day(s)
    const startDate = new Date(start);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);
    filter.date = { $gte: startDate, $lte: endDate };
  }
  const sales = await Sale.find(filter).populate('productId');
  const products = await Product.find();
  res.render('reports/all', { sales, products, start, end });
};
