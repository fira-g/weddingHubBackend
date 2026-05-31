const express = require('express')
const { getGallery, getPhoto, addPhoto, deletePhoto, updatePhoto } = require('../controllers/galleryController')
const { uploadGallery } = require('../config/cloudinary')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/',       getGallery)                                     // public
router.get('/:id',    getPhoto)                                       // public
router.post('/',      protect, uploadGallery.single('image'), addPhoto)
router.patch('/:id',  protect, updatePhoto)
router.delete('/:id', protect, deletePhoto)

module.exports = router
