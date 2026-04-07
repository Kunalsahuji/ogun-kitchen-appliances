const { sendEmail } = require('../services/emailService');

// Utility functions to send emails from different parts of the app
// These can be called from controllers after successful operations

const emailUtils = {
  // Send order confirmation email
  async sendOrderConfirmation(order) {
    try {
      await sendEmail(order.customer.email, 'orderConfirmation', {
        orderId: order._id,
        customerName: order.customer.name,
        totalAmount: order.totalAmount,
      });
      console.log(`Order confirmation email sent for order ${order._id}`);
    } catch (error) {
      console.error('Failed to send order confirmation email:', error);
      // Don't throw error - email failure shouldn't break the main flow
    }
  },

  // Send service request created email
  async sendServiceRequestCreated(service) {
    try {
      await sendEmail(service.customer.email, 'serviceRequestCreated', {
        serviceId: service._id,
        customerName: service.customer.name,
        productName: service.product?.name || 'Appliance',
        issueDescription: service.issue,
      });
      console.log(`Service request email sent for service ${service._id}`);
    } catch (error) {
      console.error('Failed to send service request email:', error);
    }
  },

  // Send dispatch notification email
  async sendDispatchNotification(order) {
    try {
      await sendEmail(order.customer.email, 'dispatchNotification', {
        orderId: order._id,
        trackingId: order.trackingId,
        estimatedDelivery: order.estimatedDelivery,
      });
      console.log(`Dispatch notification email sent for order ${order._id}`);
    } catch (error) {
      console.error('Failed to send dispatch notification email:', error);
    }
  },

  // Send low stock alert to admin
  async sendLowStockAlert(product, adminEmail) {
    try {
      await sendEmail(adminEmail, 'lowStockAlert', {
        productName: product.name,
        currentStock: product.stock,
        minThreshold: product.minStockThreshold || 10,
      });
      console.log(`Low stock alert email sent for product ${product.name}`);
    } catch (error) {
      console.error('Failed to send low stock alert email:', error);
    }
  },

  // Send OTP verification email
  async sendOtpVerification(email, otp) {
    try {
      await sendEmail(email, 'otpVerification', {
        otp,
      });
      console.log(`OTP verification email sent to ${email}`);
    } catch (error) {
      console.error('Failed to send OTP verification email:', error);
    }
  },
};

module.exports = emailUtils;