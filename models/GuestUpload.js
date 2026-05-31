const mongoose = require('mongoose')

const guestUploadSchema = new mongoose.Schema({
  imageUrl:     { type: String, required: true },   // Cloudinary secure URL
  publicId:     { type: String, required: true },   // Cloudinary public_id (for deletion)
  caption:      { type: String, maxlength: 300, default: '' },
  uploaderName: { type: String, maxlength: 80,  default: 'Guest' },
  approved:     { type: Boolean, default: false },  // Admin must approve
}, { timestamps: true })

module.exports = mongoose.model('GuestUpload', guestUploadSchema)
