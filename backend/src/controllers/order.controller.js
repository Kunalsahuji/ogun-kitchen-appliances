const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const { successResponse } = require('../utils/response');
const Order = require('../models/Order');
const Product = require('../models/Product');
const emailUtils = require('../utils/emailUtils');
const { parsePagination, parseSort, parseSearchFilter } = require('../utils/queryHelper');

exports.createOrder = asyncHandler(async (req, res, next) => {
  const { retailer, customer, items, notes } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return next(new AppError('Order must include at least one item', 400));
  }

  const processedItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) {
      return next(new AppError(`Product not found: ${item.product}`, 404));
    }
    if (product.stock < item.quantity) {
      return next(new AppError(`Insufficient stock for product ${product.name}`, 400));
    }

    product.stock -= item.quantity;
    await product.save();

    processedItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    });
    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({
    retailer,
    customer,
    items: processedItems,
    totalAmount,
    notes,
  });

  await order.populate('customer retailer distributor items.product');
  await emailUtils.sendOrderConfirmation(order);

  successResponse(res, { order }, 201);
});

exports.getOrders = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.user.role === 'retailer') {
    filter.retailer = req.user.id;
  }
  if (req.user.role === 'customer') {
    filter.customer = req.user.id;
  }
  if (req.user.role === 'distributor') {
    filter.distributor = req.user.id;
  }

  if (req.query.status) {
    filter.status = req.query.status;
  }
  if (req.query.customer) {
    filter.customer = req.query.customer;
  }
  if (req.query.retailer) {
    filter.retailer = req.query.retailer;
  }

  const searchFilter = parseSearchFilter(req.query, ['notes', 'status']);
  const queryFilter = { ...filter, ...searchFilter };
  const { page, limit, skip } = parsePagination(req.query);
  const sortBy = parseSort(req.query, '-createdAt');

  const [orders, totalOrders] = await Promise.all([
    Order.find(queryFilter)
      .sort(sortBy)
      .skip(skip)
      .limit(limit)
      .populate('retailer customer distributor')
      .populate('items.product'),
    Order.countDocuments(queryFilter),
  ]);

  successResponse(res, {
    orders,
    pagination: {
      page,
      limit,
      total: totalOrders,
      pages: Math.ceil(totalOrders / limit),
    },
  });
});

exports.getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('retailer customer distributor')
    .populate('items.product');

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  successResponse(res, { order });
});

exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const allowedStates = ['pending', 'approved', 'dispatched', 'delivered', 'cancelled'];

  if (!allowedStates.includes(status)) {
    return next(new AppError('Invalid order status', 400));
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  successResponse(res, { order });
});
