import cloudinary from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Upload image to Cloudinary
export const uploadImage = async (file) => {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    // Convert buffer to data URI
    const dataURI = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

    console.log('Uploading to Cloudinary:', file.originalname);

    const result = await cloudinary.v2.uploader.upload(dataURI, {
      resource_type: 'auto',
      public_id: `products/${Date.now()}_${file.originalname}`,
      overwrite: false,
    });

    console.log('Upload successful:', result.secure_url);

    return result.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }
};

// Delete image from Cloudinary
export const deleteImage = async (publicId) => {
  try {
    if (!publicId) {
      console.warn('No public ID provided for deletion');
      return;
    }

    await cloudinary.v2.uploader.destroy(publicId);
    console.log('Image deleted from Cloudinary:', publicId);
  } catch (error) {
    console.error('Cloudinary deletion error:', error);
    // Don't throw error for deletion failures
  }
};

export default { uploadImage, deleteImage };
