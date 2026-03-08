const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const protect = require('../middleware/auth');

// basic CRUD endpoints
router.route('/')
    .get(protect, productController.getProducts)
    .post(protect, productController.createProduct);

router.route('/:id')
    .get(protect, productController.getProductById)
    .put(protect, productController.updateProduct)
    .delete(protect, productController.deleteProduct);

module.exports = router;
