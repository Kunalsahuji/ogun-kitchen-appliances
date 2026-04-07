const express = require('express');
const { body, param } = require('express-validator');
const customerProductController = require('../controllers/customerProduct.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect } = require('../middlewares/authMiddleware');
const { upload } = require('../middlewares/uploadMiddleware');

const router = express.Router();

// All routes require authentication
router.use(protect);

router
  .route('/')
  .get(customerProductController.getCustomerProducts)
  .post(
    upload.single('invoice'),
    [
      body('productName').notEmpty().withMessage('Product name is required'),
      body('brand').notEmpty().withMessage('Brand is required'),
      body('purchaseDate').isISO8601().withMessage('Purchase date must be a valid date'),
      body('warrantyMonths').isNumeric().withMessage('Warranty months must be a number'),
    ],
    validateRequest,
    customerProductController.registerProduct
  );

router
  .route('/:id')
  .get(
    param('id').isMongoId().withMessage('Invalid product registration ID'),
    validateRequest,
    customerProductController.getCustomerProductById
  )
  .put(
    upload.single('invoice'),
    [param('id').isMongoId().withMessage('Invalid product registration ID')],
    validateRequest,
    customerProductController.updateCustomerProduct
  )
  .delete(
    param('id').isMongoId().withMessage('Invalid product registration ID'),
    validateRequest,
    customerProductController.deleteCustomerProduct
  );

module.exports = router;
