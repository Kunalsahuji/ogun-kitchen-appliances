const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const User = require('../models/User');

exports.getCurrentProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  successResponse(res, { user });
});

exports.updateCurrentProfile = asyncHandler(async (req, res, next) => {
  const updates = { name: req.body.name, phone: req.body.phone };

  if (req.body.email) {
    const existing = await User.findOne({ email: req.body.email });
    if (existing && existing._id.toString() !== req.user.id) {
      return next(new AppError('Email already in use', 400));
    }
    updates.email = req.body.email;
  }

  const updatedUser = await User.findByIdAndUpdate(req.user.id, updates, {
    new: true,
    runValidators: true,
  }).select('-password');

  successResponse(res, { user: updatedUser });
});

exports.getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  successResponse(res, { users });
});
