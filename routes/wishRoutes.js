const express = require('express')
const { createWish, getWishes, getAllWishesAdmin, deleteWish, approveWish } = require('../controllers/wishController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/',             createWish)           // public — submit a wish
router.get('/',              getWishes)            // public — approved wishes
router.get('/admin',         protect, getAllWishesAdmin)   // admin — all wishes
router.delete('/:id',        protect, deleteWish)
router.patch('/:id/approve', protect, approveWish)

module.exports = router
