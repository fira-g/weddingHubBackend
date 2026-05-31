const mongoose = require('mongoose')

const audioMessageSchema = new mongoose.Schema({
  audioUrl:    { type: String, required: true },   // Cloudinary secure URL
  publicId:    { type: String, required: true },   // Cloudinary public_id
  senderName:  { type: String, maxlength: 80, default: 'Guest' },
  duration:    { type: Number, default: 0 },       // seconds, optional
}, { timestamps: true })

module.exports = mongoose.model('AudioMessage', audioMessageSchema)
