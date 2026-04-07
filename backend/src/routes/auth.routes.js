const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/auth.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
    body('role')
      .optional()
      .isIn(['admin', 'subadmin', 'distributor', 'retailer', 'customer'])
      .withMessage('Invalid role'),
  ],
  validateRequest,
  authController.register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  authController.login
);

router.post(
  '/otp/request',
  [body('email').isEmail().withMessage('Valid email is required')],
  validateRequest,
  authController.requestEmailOtp
);

router.post(
  '/otp/verify',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('otp').isLength({ min: 4, max: 8 }).withMessage('Valid OTP is required'),
  ],
  validateRequest,
  authController.verifyEmailOtp
);

router.get('/me', protect, authController.getMe);

module.exports = router;
