const express = require('express');
const { body, param } = require('express-validator');
const productController = require('../controllers/product.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(productController.getProducts)
  .post(
    authorize('admin', 'distributor'),
    [
      body('name').notEmpty().withMessage('Product name is required'),
      body('sku').notEmpty().withMessage('SKU is required'),
      body('price').isNumeric().withMessage('Price must be a number'),
    ],
    validateRequest,
    productController.createProduct
  );

router
  .route('/:id')
  .get(
    param('id').isMongoId().withMessage('Invalid product ID'),
    validateRequest,
    productController.getProductById
  )
  .put(
    authorize('admin', 'distributor'),
    [param('id').isMongoId().withMessage('Invalid product ID')],
    validateRequest,
    productController.updateProduct
  )
  .delete(
    authorize('admin'),
    [param('id').isMongoId().withMessage('Invalid product ID')],
    validateRequest,
    productController.deleteProduct
  );

module.exports = router;
