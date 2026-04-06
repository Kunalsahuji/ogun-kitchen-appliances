const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/user.controller');
const validateRequest = require('../middlewares/validateRequest');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/me', userController.getCurrentProfile);
router.put(
  '/me',
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
  ],
  validateRequest,
  userController.updateCurrentProfile
);

router.get('/', authorize('admin', 'subadmin'), userController.getAllUsers);

module.exports = router;
