const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const CustomerProduct = require('../models/CustomerProduct');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

// Register a new customer product (with warranty)
exports.registerProduct = asyncHandler(async (req, res, next) => {
  const { productName, brand, modelNumber, purchaseDate, warrantyMonths } = req.body;
 
  // Validate required fields
  if (!productName || !brand || !purchaseDate || !warrantyMonths) {
    return next(
      new AppError(
        'Please provide productName, brand, purchaseDate, and warrantyMonths',
        400
      )
    );
  }

  let invoiceUrl = null;
  let invoicePublicId = null;

  // Handle invoice upload if provided
  if (req.file) {
    try {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'ogun-kitchen/customer-products/invoices',
        resource_type: 'auto',
        public_id: `${req.user.id}-invoice-${Date.now()}`,
      });

      invoiceUrl = result.secure_url;
      invoicePublicId = result.public_id;

      // Delete local file after upload
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    } catch (error) {
      // Delete local file on error
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return next(new AppError('Error uploading invoice', 500));
    }
  }

  // Create customer product
  const customerProduct = await CustomerProduct.create({
    customerId: req.user.id,
    productName,
    brand,
    modelNumber: modelNumber || '',
    purchaseDate: new Date(purchaseDate),
    warrantyMonths: Number(warrantyMonths),
    invoiceUrl,
    invoicePublicId,
  });

  successResponse(res, { customerProduct }, 201);
});

// Get all customer products
exports.getCustomerProducts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, sort = '-createdAt', status } = req.query;

  const query = { customerId: req.user.id };

  if (status) {
    query.status = status;
  }

  const skip = (page - 1) * limit;

  const customerProducts = await CustomerProduct.find(query)
    .sort(sort)
    .skip(skip)
    .limit(Number(limit));

  const total = await CustomerProduct.countDocuments(query);

  successResponse(res, {
    customerProducts,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// Get single customer product
exports.getCustomerProductById = asyncHandler(async (req, res, next) => {
  const customerProduct = await CustomerProduct.findById(req.params.id);

  if (!customerProduct) {
    return next(new AppError('Product registration not found', 404));
  }

  // Verify ownership
  if (customerProduct.customerId.toString() !== req.user.id) {
    return next(new AppError('Not authorized to view this product registration', 403));
  }

  successResponse(res, { customerProduct });
});

// Update customer product
exports.updateCustomerProduct = asyncHandler(async (req, res, next) => {
  const { productName, brand, modelNumber, purchaseDate, warrantyMonths } = req.body;

  let customerProduct = await CustomerProduct.findById(req.params.id);

  if (!customerProduct) {
    return next(new AppError('Product registration not found', 404));
  }

  // Verify ownership
  if (customerProduct.customerId.toString() !== req.user.id) {
    return next(new AppError('Not authorized to update this product registration', 403));
  }

  // Update basic fields
  if (productName) customerProduct.productName = productName;
  if (brand) customerProduct.brand = brand;
  if (modelNumber) customerProduct.modelNumber = modelNumber;
  if (purchaseDate) customerProduct.purchaseDate = new Date(purchaseDate);
  if (warrantyMonths) customerProduct.warrantyMonths = Number(warrantyMonths);

  // Handle invoice update if new file provided
  if (req.file) {
    try {
      // Delete old invoice from Cloudinary if exists
      if (customerProduct.invoicePublicId) {
        await cloudinary.uploader.destroy(customerProduct.invoicePublicId);
      }

      // Upload new invoice
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'ogun-kitchen/customer-products/invoices',
        resource_type: 'auto',
        public_id: `${req.user.id}-invoice-${Date.now()}`,
      });

      customerProduct.invoiceUrl = result.secure_url;
      customerProduct.invoicePublicId = result.public_id;

      // Delete local file after upload
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    } catch (error) {
      // Delete local file on error
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return next(new AppError('Error uploading invoice', 500));
    }
  }

  customerProduct = await customerProduct.save();

  successResponse(res, { customerProduct });
});

// Delete customer product
exports.deleteCustomerProduct = asyncHandler(async (req, res, next) => {
  const customerProduct = await CustomerProduct.findById(req.params.id);

  if (!customerProduct) {
    return next(new AppError('Product registration not found', 404));
  }

  // Verify ownership
  if (customerProduct.customerId.toString() !== req.user.id) {
    return next(new AppError('Not authorized to delete this product registration', 403));
  }

  // Delete invoice from Cloudinary if exists
  if (customerProduct.invoicePublicId) {
    try {
      await cloudinary.uploader.destroy(customerProduct.invoicePublicId);
    } catch (error) {
      console.error('Error deleting invoice from Cloudinary:', error);
    }
  }

  await CustomerProduct.findByIdAndDelete(req.params.id);

  successResponse(res, { message: 'Product registration deleted successfully' });
});
