const AudioMessage = require('../models/AudioMessage')
const { cloudinary } = require('../config/cloudinary')
const { asyncHandler } = require('../middleware/errorMiddleware')

// POST /api/audio  — public
const createAudio = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Audio file is required' })
  }

  const audio = await AudioMessage.create({
    audioUrl:   req.file.path,
    publicId:   req.file.filename,
    senderName: req.body.senderName?.trim() || 'Guest',
    duration:   req.body.duration ? Number(req.body.duration) : 0,
  })

  res.status(201).json({ success: true, data: audio })
})

// GET /api/audio/admin  — protected
const getAllAudio = asyncHandler(async (req, res) => {
  const messages = await AudioMessage.find().sort({ createdAt: -1 })
  res.json({ success: true, count: messages.length, data: messages })
})

// DELETE /api/audio/:id  — protected
const deleteAudio = asyncHandler(async (req, res) => {
  const msg = await AudioMessage.findById(req.params.id)
  if (!msg) return res.status(404).json({ success: false, message: 'Audio message not found' })

  await cloudinary.uploader.destroy(msg.publicId, { resource_type: 'video' })
  await msg.deleteOne()

  res.json({ success: true, message: 'Audio message deleted' })
})

module.exports = { createAudio, getAllAudio, deleteAudio }
