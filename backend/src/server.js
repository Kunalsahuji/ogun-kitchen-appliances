const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const logger = require('./utils/logger');
const app = require('./app');

const envPath = path.join(__dirname, '../.env');
dotenv.config({ path: envPath });

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Server running in ${NODE_ENV} mode on port ${PORT}`);
    });
  })
  .catch((error) => {
    logger.error('Unable to connect to MongoDB', error);
    process.exit(1);
  });
 