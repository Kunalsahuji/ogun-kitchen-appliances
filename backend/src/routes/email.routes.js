const express = require('express');
const emailController = require('../controllers/email.controller');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All email routes require authentication
router.use(protect);

// Order confirmation email
router.post('/order-confirmation', emailController.sendOrderConfirmation);

// Service request created email
router.post('/service-request-created', emailController.sendServiceRequestCreated);

// Dispatch notification email
router.post('/dispatch-notification', emailController.sendDispatchNotification);

// Low stock alert email
router.post('/low-stock-alert', emailController.sendLowStockAlert);

// OTP verification email
router.post('/otp-verification', emailController.sendOtpEmail);

// Test email (for development)
router.post('/test', emailController.sendTestEmail);

module.exports = router;