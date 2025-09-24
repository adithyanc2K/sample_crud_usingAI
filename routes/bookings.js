const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/book', bookingController.createForm);
router.post('/book', bookingController.create);
router.get('/bookings', bookingController.list);

module.exports = router;
