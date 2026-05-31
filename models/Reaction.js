const mongoose = require('mongoose')

// Tracks individual reactions so we can prevent double-reacting
// by the same browser session (via fingerprint/sessionId)
const reactionSchema = new mongoose.Schema({
  photoId:   { type: mongoose.Schema.Types.ObjectId, ref: 'GalleryPhoto', required: true },
  emoji:     { type: String, required: true },      // e.g. "❤️"
  sessionId: { type: String, required: true },      // browser-generated UUID stored in localStorage
}, { timestamps: true })

reactionSchema.index({ photoId: 1, sessionId: 1, emoji: 1 }, { unique: true })

module.exports = mongoose.model('Reaction', reactionSchema)
