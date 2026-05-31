const express = require('express')
const { createAudio, getAllAudio, deleteAudio } = require('../controllers/audioController')
const { uploadAudio } = require('../config/cloudinary')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/',      uploadAudio.single('audio'), createAudio)   // public
router.get('/admin',  protect, getAllAudio)
router.delete('/:id', protect, deleteAudio)

module.exports = router
