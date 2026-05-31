const mongoose = require('mongoose')

const wishSchema = new mongoose.Schema({
  message:    { type: String, required: true, maxlength: 1000 },
  senderName: { type: String, default: 'Anonymous', maxlength: 80 },
  anonymous:  { type: Boolean, default: false },
  approved:   { type: Boolean, default: true },   // text wishes auto-approved
}, { timestamps: true })

module.exports = mongoose.model('Wish', wishSchema)
