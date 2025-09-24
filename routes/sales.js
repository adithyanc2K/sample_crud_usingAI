const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');

router.get('/', saleController.list);
router.get('/create', saleController.createForm);
router.post('/create', saleController.create);

module.exports = router;
