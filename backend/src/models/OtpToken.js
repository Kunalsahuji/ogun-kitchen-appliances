const mongoose = require('mongoose');

const otpTokenSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required for OTP token'],
      trim: true,
      lowercase: true,
    },
    codeHash: {
      type: String,
      required: [true, 'OTP code hash is required'],
    },
    purpose: {
      type: String,
      enum: ['login', 'verify-email', 'reset-password'],
      default: 'login',
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    used: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

otpTokenSchema.index({ email: 1, purpose: 1 });

module.exports = mongoose.model('OtpToken', otpTokenSchema);
