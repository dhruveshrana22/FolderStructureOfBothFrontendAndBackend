const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticate, authorize } = require('../middleware/auth');
const {
  validateCreateProduct,
  validateUpdateProduct,
} = require('../validators/product.validator');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/category/:category', productController.getProductsByCategory);
router.get('/:id', productController.getProductById);

// Protected routes (require authentication)
router.post('/', authenticate, validateCreateProduct, productController.createProduct);
router.put('/:id', authenticate, validateUpdateProduct, productController.updateProduct);
router.delete('/:id', authenticate, productController.deleteProduct);

module.exports = router;

