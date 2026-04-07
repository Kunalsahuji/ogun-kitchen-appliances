const mongoose = require('mongoose');

const customerProductSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Customer ID is required'],
    },
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    modelNumber: {
      type: String,
      trim: true,
    },
    purchaseDate: {
      type: Date,
      required: [true, 'Purchase date is required'],
    },
    warrantyMonths: {
      type: Number,
      required: [true, 'Warranty period is required'],
      min: 1,
    },
    warrantyExpireDate: {
      type: Date,
    },
    invoiceUrl: {
      type: String,
      trim: true,
    },
    invoicePublicId: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'claimed'],
      default: 'active',
    },
  },
  { timestamps: true }
);

// Calculate warranty expiry date before saving
customerProductSchema.pre('save', function (next) {
  if (this.purchaseDate && this.warrantyMonths) {
    const expireDate = new Date(this.purchaseDate);
    expireDate.setMonth(expireDate.getMonth() + this.warrantyMonths);
    this.warrantyExpireDate = expireDate;
  }

  // Update status based on expiry date
  if (this.warrantyExpireDate) {
    this.status = new Date() > this.warrantyExpireDate ? 'expired' : 'active';
  }

  next();
});

module.exports = mongoose.model('CustomerProduct', customerProductSchema);
