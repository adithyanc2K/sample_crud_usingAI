const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.list);
router.get('/create', productController.createForm);
router.post('/create', productController.create);
router.get('/:id/edit', productController.editForm);
router.post('/:id/edit', productController.update);
router.post('/:id/delete', productController.delete);

module.exports = router;
