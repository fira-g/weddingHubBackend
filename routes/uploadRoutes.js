const express = require('express')
const { createUpload, getAllUploads, approveUpload, deleteUpload } = require('../controllers/uploadController')
const { uploadImage } = require('../config/cloudinary')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/',              uploadImage.single('image'), createUpload)   // public
router.get('/admin',          protect, getAllUploads)
router.patch('/:id/approve',  protect, approveUpload)
router.delete('/:id',         protect, deleteUpload)

module.exports = router
