const express = require('express');
const { body, param } = require('express-validator');
const orderController = require('../controllers/order.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  [
    body('items').isArray({ min: 1 }).withMessage('Order items are required'),
    body('items.*.product')
      .notEmpty()
      .withMessage('Product ID is required for each item'),
    body('items.*.quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
  ],
  validateRequest,
  orderController.createOrder
);

router.get('/', orderController.getOrders);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid order ID')],
  validateRequest,
  orderController.getOrderById
);

router.patch(
  '/:id/status',
  authorize('admin', 'subadmin', 'distributor', 'retailer'),
  [
    param('id').isMongoId().withMessage('Invalid order ID'),
    body('status').notEmpty().withMessage('Status is required'),
  ],
  validateRequest,
  orderController.updateOrderStatus
);

module.exports = router;
