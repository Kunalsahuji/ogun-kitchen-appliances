const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const User = require('../models/User');
const OtpToken = require('../models/OtpToken');
const { generateOtp, hashOtp, compareOtp } = require('../utils/otpUtils');
const emailUtils = require('../utils/emailUtils');

const createTokenResponse = (user) => {
  const token = user.getSignedJwtToken();
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    },
  };
};

exports.register = asyncHandler(async (req, res, next) => {
  const { name, email, phone, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('User already exists with this email', 400));
  }

  const user = await User.create({
    name,
    email,
    phone,
    password,
    role: role || 'customer',
  });

  const responsePayload = createTokenResponse(user);

  successResponse(res, responsePayload, 201);
});

exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid credentials', 401));
  }

  const responsePayload = createTokenResponse(user);

  successResponse(res, responsePayload);
});

exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  successResponse(res, { user });
});

exports.requestEmailOtp = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return next(new AppError('Email is required', 400));
  }

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('No account found for this email', 404));
  }

  const otp = generateOtp(6);
  const otpHash = hashOtp(otp);
  const expiresAt = new Date(
    Date.now() + (parseInt(process.env.OTP_EXPIRY_MINUTES, 10) || 15) * 60 * 1000
  );

  await OtpToken.findOneAndUpdate(
    { email, purpose: 'login' },
    { codeHash: otpHash, expiresAt, used: false },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  await emailUtils.sendOtpVerification(email, otp);

  successResponse(res, { message: 'OTP sent to your email address' });
});

exports.verifyEmailOtp = asyncHandler(async (req, res, next) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return next(new AppError('Email and OTP are required', 400));
  }

  const otpToken = await OtpToken.findOne({ email, purpose: 'login', used: false });
  if (
    !otpToken ||
    otpToken.expiresAt < new Date() ||
    !compareOtp(otp, otpToken.codeHash)
  ) {
    return next(new AppError('Invalid or expired OTP', 400));
  }

  otpToken.used = true;
  await otpToken.save();

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('No account found for this email', 404));
  }

  const responsePayload = createTokenResponse(user);

  successResponse(res, responsePayload);
});
