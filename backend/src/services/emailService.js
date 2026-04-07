const nodemailer = require('nodemailer');
const path = require('path');

// Create transporter
const createTransporter = () => {
  try {
    return nodemailer.createTransporter({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // App password for Gmail
      },
    });
  } catch (error) {
    console.error('Error creating email transporter:', error);
    throw error;
  }
};

// Email templates
const emailTemplates = {
  orderConfirmation: (data) => ({
    subject: `Order Confirmation - ${data.orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #A67C52, #8B5E3C); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">🍳 ${process.env.APP_NAME || 'Ogun Kitchen'}</h1>
          <p style="color: #FBF6F1; margin: 10px 0 0 0;">Premium Appliance Care</p>
        </div>

        <div style="background: white; padding: 30px; border: 1px solid #E8D9CC;">
          <h2 style="color: #2c2c2c; margin-bottom: 20px;">Order Confirmed!</h2>

          <div style="background: #FBF6F1; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #5C3A21;"><strong>Order ID:</strong> ${data.orderId}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Customer:</strong> ${data.customerName}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Total Amount:</strong> ₹${data.totalAmount}</p>
          </div>

          <p style="color: #8B7355; line-height: 1.6;">
            Thank you for choosing ${process.env.APP_NAME || 'Ogun Kitchen'}. Your order has been confirmed and is being processed.
            You will receive updates on your order status.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/orders"
               style="background: linear-gradient(135deg, #A67C52, #8B5E3C); color: white; padding: 12px 24px;
                      text-decoration: none; border-radius: 6px; font-weight: bold;">
              View Order Details
            </a>
          </div>
        </div>

        <div style="background: #2c2c2c; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="margin: 0; font-size: 14px;">
            Need help? Contact us at ${process.env.SUPPORT_EMAIL || 'support@ogunkitchen.com'}
          </p>
        </div>
      </div>
    `,
  }),

  serviceRequestCreated: (data) => ({
    subject: `Service Request Created - ${data.serviceId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #A67C52, #8B5E3C); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">🔧 ${process.env.APP_NAME || 'Ogun Kitchen'}</h1>
          <p style="color: #FBF6F1; margin: 10px 0 0 0;">Service Request Received</p>
        </div>

        <div style="background: white; padding: 30px; border: 1px solid #E8D9CC;">
          <h2 style="color: #2c2c2c; margin-bottom: 20px;">Service Request Created</h2>

          <div style="background: #FBF6F1; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #5C3A21;"><strong>Service ID:</strong> ${data.serviceId}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Customer:</strong> ${data.customerName}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Appliance:</strong> ${data.applianceType}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Issue:</strong> ${data.issueDescription}</p>
          </div>

          <p style="color: #8B7355; line-height: 1.6;">
            We've received your service request and our team will contact you within 24 hours to schedule a visit.
            You can track the status of your service request in your dashboard.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/services"
               style="background: linear-gradient(135deg, #A67C52, #8B5E3C); color: white; padding: 12px 24px;
                      text-decoration: none; border-radius: 6px; font-weight: bold;">
              Track Service Request
            </a>
          </div>
        </div>

        <div style="background: #2c2c2c; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="margin: 0; font-size: 14px;">
            Questions? Contact us at ${process.env.SUPPORT_EMAIL || 'support@ogunkitchen.com'}
          </p>
        </div>
      </div>
    `,
  }),

  dispatchNotification: (data) => ({
    subject: `Order Dispatched - ${data.orderId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #A67C52, #8B5E3C); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">🚚 ${process.env.APP_NAME || 'Ogun Kitchen'}</h1>
          <p style="color: #FBF6F1; margin: 10px 0 0 0;">Your Order is on the Way!</p>
        </div>

        <div style="background: white; padding: 30px; border: 1px solid #E8D9CC;">
          <h2 style="color: #2c2c2c; margin-bottom: 20px;">Order Dispatched</h2>

          <div style="background: #FBF6F1; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #5C3A21;"><strong>Order ID:</strong> ${data.orderId}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Tracking ID:</strong> ${data.trackingId || 'TBD'}</p>
            <p style="margin: 10px 0 0 0; color: #5C3A21;"><strong>Estimated Delivery:</strong> ${data.estimatedDelivery || '2-3 business days'}</p>
          </div>

          <p style="color: #8B7355; line-height: 1.6;">
            Great news! Your order has been dispatched and is on its way to you.
            You'll receive tracking updates as the package moves through our delivery network.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/customer/orders/${data.orderId}"
               style="background: linear-gradient(135deg, #A67C52, #8B5E3C); color: white; padding: 12px 24px;
                      text-decoration: none; border-radius: 6px; font-weight: bold;">
              Track Your Order
            </a>
          </div>
        </div>

        <div style="background: #2c2c2c; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="margin: 0; font-size: 14px;">
            Delivery questions? Call us at ${process.env.SUPPORT_PHONE || '+91-XXXXXXXXXX'}
          </p>
        </div>
      </div>
    `,
  }),

  lowStockAlert: (data) => ({
    subject: `⚠️ Low Stock Alert - ${data.productName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #DC2626, #B91C1C); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">⚠️ ${process.env.APP_NAME || 'Ogun Kitchen'}</h1>
          <p style="color: #FEE2E2; margin: 10px 0 0 0;">Low Stock Alert</p>
        </div>

        <div style="background: white; padding: 30px; border: 1px solid #E8D9CC;">
          <h2 style="color: #DC2626; margin-bottom: 20px;">Low Stock Warning</h2>

          <div style="background: #FEF2F2; border: 1px solid #FECACA; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #991B1B;"><strong>Product:</strong> ${data.productName}</p>
            <p style="margin: 10px 0 0 0; color: #991B1B;"><strong>Current Stock:</strong> ${data.currentStock} units</p>
            <p style="margin: 10px 0 0 0; color: #991B1B;"><strong>Minimum Threshold:</strong> ${data.minThreshold} units</p>
          </div>

          <p style="color: #8B7355; line-height: 1.6;">
            This product is running low on stock. Please consider restocking to avoid service disruptions.
          </p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/admin/inventory"
               style="background: linear-gradient(135deg, #DC2626, #B91C1C); color: white; padding: 12px 24px;
                      text-decoration: none; border-radius: 6px; font-weight: bold;">
              Manage Inventory
            </a>
          </div>
        </div>

        <div style="background: #2c2c2c; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="margin: 0; font-size: 14px;">
            System Alert - ${new Date().toLocaleString()}
          </p>
        </div>
      </div>
    `,
  }),

  otpVerification: (data) => ({
    subject: `Your OTP Code - ${process.env.APP_NAME || 'Ogun Kitchen'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #A67C52, #8B5E3C); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">🔐 ${process.env.APP_NAME || 'Ogun Kitchen'}</h1>
          <p style="color: #FBF6F1; margin: 10px 0 0 0;">OTP Verification</p>
        </div>

        <div style="background: white; padding: 30px; border: 1px solid #E8D9CC;">
          <h2 style="color: #2c2c2c; margin-bottom: 20px; text-align: center;">Your Verification Code</h2>

          <div style="text-align: center; margin: 30px 0;">
            <div style="background: linear-gradient(135deg, #A67C52, #8B5E3C); color: white; font-size: 32px;
                        font-weight: bold; padding: 20px; border-radius: 8px; display: inline-block; letter-spacing: 8px;">
              ${data.otp}
            </div>
          </div>

          <p style="color: #8B7355; line-height: 1.6; text-align: center;">
            This code will expire in 10 minutes. Please do not share this code with anyone.
          </p>

          <div style="background: #FFF8F0; border: 1px solid #E8D9CC; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 0; color: #8B5E3C; font-size: 14px;">
              <strong>Security Note:</strong> If you didn't request this code, please ignore this email.
            </p>
          </div>
        </div>

        <div style="background: #2c2c2c; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="margin: 0; font-size: 14px;">
            Need help? Contact us at ${process.env.SUPPORT_EMAIL || 'support@ogunkitchen.com'}
          </p>
        </div>
      </div>
    `,
  }),
};

// Send email function
const sendEmail = async (to, templateName, templateData) => {
  try {
    const transporter = createTransporter();
    const template = emailTemplates[templateName];

    if (!template) {
      throw new Error(`Email template '${templateName}' not found`);
    }

    const emailContent = template(templateData);

    const mailOptions = {
      from: `"${process.env.APP_NAME || 'Ogun Kitchen'}" <${process.env.SMTP_USER}>`,
      to,
      subject: emailContent.subject,
      html: emailContent.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

module.exports = {
  sendEmail,
  emailTemplates,
};