const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const uploadImage = async (buffer, options = {}) => {
  if (!buffer) {
    throw new Error('No file buffer provided for Cloudinary upload');
  }

  const dataUri = `data:${options.mimeType || 'application/octet-stream'};base64,${buffer.toString('base64')}`;

  return cloudinary.uploader.upload(dataUri, {
    folder: options.folder || 'ogun-kitchen/uploads',
    resource_type: 'image',
    public_id: options.publicId,
    overwrite: false,
    transformation: options.transformation || [{ quality: 'auto' }, { fetch_format: 'auto' }],
  });
};

module.exports = {
  uploadImage,
};
