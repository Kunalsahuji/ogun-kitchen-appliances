const { sendEmail } = require('../services/emailService');
const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/response');
  
// Send order confirmation email
exports.sendOrderConfirmation = asyncHandler(async (req, res) => {
  const { orderId, customerEmail, customerName, totalAmount } = req.body;

  if (!orderId || !customerEmail || !customerName || !totalAmount) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: orderId, customerEmail, customerName, totalAmount'
    });
  }

  try {
    await sendEmail(customerEmail, 'orderConfirmation', {
      orderId,
      customerName,
      totalAmount,
    });

    successResponse(res, { message: 'Order confirmation email sent successfully' });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Send service request created email
exports.sendServiceRequestCreated = asyncHandler(async (req, res) => {
  const { serviceId, customerEmail, customerName, applianceType, issueDescription } = req.body;

  if (!serviceId || !customerEmail || !customerName || !applianceType || !issueDescription) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: serviceId, customerEmail, customerName, applianceType, issueDescription'
    });
  }

  try {
    await sendEmail(customerEmail, 'serviceRequestCreated', {
      serviceId,
      customerName,
      applianceType,
      issueDescription,
    });

    successResponse(res, { message: 'Service request email sent successfully' });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Send dispatch notification email
exports.sendDispatchNotification = asyncHandler(async (req, res) => {
  const { orderId, customerEmail, trackingId, estimatedDelivery } = req.body;

  if (!orderId || !customerEmail) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: orderId, customerEmail'
    });
  }

  try {
    await sendEmail(customerEmail, 'dispatchNotification', {
      orderId,
      trackingId,
      estimatedDelivery,
    });

    successResponse(res, { message: 'Dispatch notification email sent successfully' });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Send low stock alert email
exports.sendLowStockAlert = asyncHandler(async (req, res) => {
  const { adminEmail, productName, currentStock, minThreshold } = req.body;

  if (!adminEmail || !productName || currentStock === undefined || !minThreshold) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: adminEmail, productName, currentStock, minThreshold'
    });
  }

  try {
    await sendEmail(adminEmail, 'lowStockAlert', {
      productName,
      currentStock,
      minThreshold,
    });

    successResponse(res, { message: 'Low stock alert email sent successfully' });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Send OTP verification email
exports.sendOtpEmail = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: email, otp'
    });
  }

  try {
    await sendEmail(email, 'otpVerification', {
      otp,
    });

    successResponse(res, { message: 'OTP email sent successfully' });
  } catch (error) {
    console.error('Email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Test email functionality
exports.sendTestEmail = asyncHandler(async (req, res) => {
  const { to } = req.body;

  if (!to) {
    return res.status(400).json({
      success: false,
      message: 'Missing required field: to (email address)'
    });
  }

  try {
    await sendEmail(to, 'orderConfirmation', {
      orderId: 'TEST-001',
      customerName: 'Test Customer',
      totalAmount: '999.00',
    });

    successResponse(res, { message: 'Test email sent successfully' });
  } catch (error) {
    console.error('Test email sending failed:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send test email',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});