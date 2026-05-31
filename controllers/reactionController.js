const Reaction     = require('../models/Reaction')
const GalleryPhoto = require('../models/GalleryPhoto')
const { asyncHandler } = require('../middleware/errorMiddleware')

const ALLOWED_EMOJIS = ['❤️', '😍', '😭', '🔥', '👏']

// POST /api/reactions  — public
// Body: { photoId, emoji, sessionId }
const addReaction = asyncHandler(async (req, res) => {
  const { photoId, emoji, sessionId } = req.body

  if (!photoId || !emoji || !sessionId) {
    return res.status(400).json({ success: false, message: 'photoId, emoji, sessionId required' })
  }
  if (!ALLOWED_EMOJIS.includes(emoji)) {
    return res.status(400).json({ success: false, message: 'Emoji not allowed' })
  }

  // Check if already reacted
  const existing = await Reaction.findOne({ photoId, sessionId, emoji })
  if (existing) {
    // Toggle off
    await existing.deleteOne()
    await GalleryPhoto.findByIdAndUpdate(photoId, {
      $inc: { [`reactions.${emoji}`]: -1 },
    })
    return res.json({ success: true, action: 'removed', emoji })
  }

  // Add reaction
  await Reaction.create({ photoId, emoji, sessionId })
  const photo = await GalleryPhoto.findByIdAndUpdate(
    photoId,
    { $inc: { [`reactions.${emoji}`]: 1 } },
    { new: true }
  )

  res.status(201).json({
    success: true,
    action: 'added',
    emoji,
    reactions: Object.fromEntries(photo.reactions),
  })
})

// GET /api/reactions/:photoId  — public
const getReactions = asyncHandler(async (req, res) => {
  const photo = await GalleryPhoto.findById(req.params.photoId).select('reactions')
  if (!photo) return res.status(404).json({ success: false, message: 'Photo not found' })

  // Return userReacted flags for the given sessionId
  const { sessionId } = req.query
  let userReacted = {}
  if (sessionId) {
    const userRxns = await Reaction.find({ photoId: req.params.photoId, sessionId })
    userRxns.forEach((r) => { userReacted[r.emoji] = true })
  }

  res.json({
    success: true,
    reactions: Object.fromEntries(photo.reactions),
    userReacted,
  })
})

module.exports = { addReaction, getReactions }
