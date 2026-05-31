const Wish = require('../models/Wish')
const { asyncHandler } = require('../middleware/errorMiddleware')

// POST /api/wishes  — public
const createWish = asyncHandler(async (req, res) => {
  const { message, senderName, anonymous } = req.body
  if (!message?.trim()) {
    return res.status(400).json({ success: false, message: 'Message is required' })
  }

  const wish = await Wish.create({
    message:    message.trim(),
    senderName: anonymous ? 'Anonymous' : (senderName?.trim() || 'Guest'),
    anonymous:  !!anonymous,
  })

  res.status(201).json({ success: true, data: wish })
})

// GET /api/wishes  — public (approved only)
const getWishes = asyncHandler(async (req, res) => {
  const wishes = await Wish.find({ approved: true }).sort({ createdAt: -1 }).limit(50)
  res.json({ success: true, data: wishes })
})

// GET /api/wishes/admin  — protected (all wishes)
const getAllWishesAdmin = asyncHandler(async (req, res) => {
  const wishes = await Wish.find().sort({ createdAt: -1 })
  res.json({ success: true, count: wishes.length, data: wishes })
})

// DELETE /api/wishes/:id  — protected
const deleteWish = asyncHandler(async (req, res) => {
  const wish = await Wish.findByIdAndDelete(req.params.id)
  if (!wish) return res.status(404).json({ success: false, message: 'Wish not found' })
  res.json({ success: true, message: 'Wish deleted' })
})

// PATCH /api/wishes/:id/approve  — protected
const approveWish = asyncHandler(async (req, res) => {
  const wish = await Wish.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  )
  if (!wish) return res.status(404).json({ success: false, message: 'Wish not found' })
  res.json({ success: true, data: wish })
})

module.exports = { createWish, getWishes, getAllWishesAdmin, deleteWish, approveWish }
