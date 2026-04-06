const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const ServiceRequest = require('../models/ServiceRequest');

exports.createServiceRequest = asyncHandler(async (req, res, next) => {
  const { product, issue, priority, assignedTo } = req.body;

  const serviceRequest = await ServiceRequest.create({
    customer: req.user.id,
    product,
    issue,
    priority,
    assignedTo,
  });

  successResponse(res, { serviceRequest }, 201);
});

exports.getServiceRequests = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.user.role === 'customer') {
    filter.customer = req.user.id;
  }
  if (req.user.role === 'distributor' || req.user.role === 'retailer') {
    filter.assignedTo = req.user.id;
  }

  const serviceRequests = await ServiceRequest.find(filter)
    .populate('customer product assignedTo');

  successResponse(res, { serviceRequests });
});

exports.updateServiceRequest = asyncHandler(async (req, res, next) => {
  const updatePayload = {};
  const allowedFields = ['status', 'priority', 'assignedTo', 'remarks'];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updatePayload[field] = req.body[field];
    }
  });

  const serviceRequest = await ServiceRequest.findByIdAndUpdate(
    req.params.id,
    updatePayload,
    {
      new: true,
      runValidators: true,
    }
  ).populate('customer product assignedTo');

  if (!serviceRequest) {
    return next(new AppError('Service request not found', 404));
  }

  successResponse(res, { serviceRequest });
});
