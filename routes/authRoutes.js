const express = require('express')
const { login, seed, getMe } = require('../controllers/authController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/login', login)
router.post('/seed',  seed)          // run once, disabled in production
router.get('/me',     protect, getMe)

module.exports = router
