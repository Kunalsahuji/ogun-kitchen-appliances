const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    logger.error('MONGO_URI is not defined in environment variables');
    throw new Error('MONGO_URI is required');
  }

  const connection = await mongoose.connect(mongoUri);

  logger.info(`MongoDB connected: ${connection.connection.host}`);
};

module.exports = connectDB;
