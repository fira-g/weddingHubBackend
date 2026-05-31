const mongoose = require('mongoose')

const galleryPhotoSchema = new mongoose.Schema({
  imageUrl:  { type: String, required: true },
  publicId:  { type: String, required: true },
  caption:   { type: String, maxlength: 200, default: '' },
  category:  {
    type: String,
    enum: ['Ceremony', 'Engagement', 'Family', 'Special'],
    default: 'Ceremony',
  },
  // Reactions stored as a map: { "❤️": 12, "😍": 5, ... }
  reactions: {
    type: Map,
    of: Number,
    default: {},
  },
  order: { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('GalleryPhoto', galleryPhotoSchema)
