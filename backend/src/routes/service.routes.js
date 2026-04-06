const express = require('express');
const { body, param } = require('express-validator');
const serviceController = require('../controllers/service.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  [
    body('product').notEmpty().withMessage('Product ID is required'),
    body('issue').notEmpty().withMessage('Service issue is required'),
  ],
  validateRequest,
  serviceController.createServiceRequest
);

router.get('/', serviceController.getServiceRequests);

router.patch(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid service request ID')],
  validateRequest,
  serviceController.updateServiceRequest
);

module.exports = router;
