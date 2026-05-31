const GalleryPhoto = require('../models/GalleryPhoto')
const { cloudinary } = require('../config/cloudinary')
const { asyncHandler } = require('../middleware/errorMiddleware')

// GET /api/gallery  — public
const getGallery = asyncHandler(async (req, res) => {
  const { category } = req.query
  const filter = category && category !== 'All' ? { category } : {}
  const photos = await GalleryPhoto.find(filter).sort({ order: 1, createdAt: -1 })
  res.json({ success: true, data: photos })
})

// GET /api/gallery/:id  — public
const getPhoto = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findById(req.params.id)
  if (!photo) return res.status(404).json({ success: false, message: 'Photo not found' })
  res.json({ success: true, data: photo })
})

// POST /api/gallery  — protected (admin uploads curated photo)
const addPhoto = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'Image required' })

  const photo = await GalleryPhoto.create({
    imageUrl: req.file.path,
    publicId: req.file.filename,
    caption:  req.body.caption?.trim() || '',
    category: req.body.category || 'Ceremony',
    order:    Number(req.body.order) || 0,
  })

  res.status(201).json({ success: true, data: photo })
})

// DELETE /api/gallery/:id  — protected
const deletePhoto = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findById(req.params.id)
  if (!photo) return res.status(404).json({ success: false, message: 'Photo not found' })

  await cloudinary.uploader.destroy(photo.publicId)
  await photo.deleteOne()

  res.json({ success: true, message: 'Photo deleted' })
})

// PATCH /api/gallery/:id  — protected (update caption/category)
const updatePhoto = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!photo) return res.status(404).json({ success: false, message: 'Photo not found' })
  res.json({ success: true, data: photo })
})

module.exports = { getGallery, getPhoto, addPhoto, deletePhoto, updatePhoto }
