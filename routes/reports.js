const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/daily', reportController.daily);
router.get('/all', reportController.all);

module.exports = router;
