const cloudinary = require('cloudinary').v2
const { CloudinaryStorage } = require('multer-storage-cloudinary')
const multer = require('multer')

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

// ─── Image storage (guest uploads) ────────────────────────────────────────────
const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         'wedding-memories/uploads',
    allowed_formats: ['jpg', 'jpeg', 'png', 'heic', 'webp'],
    transformation: [{ width: 1200, crop: 'limit', quality: 'auto' }],
  },
})

// ─── Audio storage (wishes) ───────────────────────────────────────────────────
const audioStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         'wedding-memories/audio',
    resource_type:  'video',   // Cloudinary uses 'video' for audio files
    allowed_formats: ['webm', 'mp3', 'wav', 'm4a', 'ogg'],
  },
})

// ─── Gallery storage (admin-curated) ─────────────────────────────────────────
const galleryStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         'wedding-memories/gallery',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1600, crop: 'limit', quality: 'auto' }],
  },
})

const uploadImage   = multer({ storage: imageStorage })
const uploadAudio   = multer({ storage: audioStorage })
const uploadGallery = multer({ storage: galleryStorage })

module.exports = { cloudinary, uploadImage, uploadAudio, uploadGallery }
