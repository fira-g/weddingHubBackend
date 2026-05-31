const GuestUpload = require('../models/GuestUpload')
const { cloudinary } = require('../config/cloudinary')
const { asyncHandler } = require('../middleware/errorMiddleware')

// POST /api/uploads  — public (multer handles file via route)
const createUpload = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image file is required' })
  }

  const upload = await GuestUpload.create({
    imageUrl:     req.file.path,       // Cloudinary secure URL
    publicId:     req.file.filename,   // Cloudinary public_id
    caption:      req.body.caption?.trim() || '',
    uploaderName: req.body.uploaderName?.trim() || 'Guest',
  })

  res.status(201).json({ success: true, data: upload })
})

// GET /api/uploads/admin  — protected
const getAllUploads = asyncHandler(async (req, res) => {
  const uploads = await GuestUpload.find().sort({ createdAt: -1 })
  res.json({ success: true, count: uploads.length, data: uploads })
})

// PATCH /api/uploads/:id/approve  — protected
const approveUpload = asyncHandler(async (req, res) => {
  const upload = await GuestUpload.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  )
  if (!upload) return res.status(404).json({ success: false, message: 'Upload not found' })
  res.json({ success: true, data: upload })
})

// DELETE /api/uploads/:id  — protected
const deleteUpload = asyncHandler(async (req, res) => {
  const upload = await GuestUpload.findById(req.params.id)
  if (!upload) return res.status(404).json({ success: false, message: 'Upload not found' })

  // Remove from Cloudinary
  await cloudinary.uploader.destroy(upload.publicId)
  await upload.deleteOne()

  res.json({ success: true, message: 'Upload deleted' })
})

module.exports = { createUpload, getAllUploads, approveUpload, deleteUpload }
