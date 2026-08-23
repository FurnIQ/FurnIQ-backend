const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (base64Image) => {
  const dataUri = `data:image/png;base64,${base64Image}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: 'furniq-designs',
  });

  return result.secure_url;
};

module.exports = { uploadToCloudinary };