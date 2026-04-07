const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const cloudinaryService = require('../services/cloudinaryService');
const Image = require('../models/Image');

exports.uploadImage = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('No image file provided for upload', 400));
  }

  const { associatedId, ownerType, description } = req.body;

  const uploadResult = await cloudinaryService.uploadImage(req.file.buffer, {
    mimeType: req.file.mimetype,
    folder: `ogun-kitchen/${ownerType || 'uploads'}`,
    publicId: `${ownerType || 'upload'}_${Date.now()}`,
  });

  const image = await Image.create({
    url: uploadResult.secure_url,
    publicId: uploadResult.public_id,
    filename: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    uploadedBy: req.user ? req.user._id : undefined,
    ownerType: ownerType || 'other',
    associatedId: associatedId || undefined,
    description,
  });

  successResponse(res, { image }, 201);
});
