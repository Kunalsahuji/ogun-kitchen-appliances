const express = require('express');
const upload = require('../middlewares/uploadMiddleware');
const { protect } = require('../middlewares/authMiddleware');
const { uploadImage } = require('../controllers/upload.controller');

const router = express.Router();

router.post('/', protect, upload.single('image'), uploadImage);

module.exports = router;
