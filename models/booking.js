const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  userEmail: String,
  quantity: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
