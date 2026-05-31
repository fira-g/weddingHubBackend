const jwt   = require('jsonwebtoken')
const Admin = require('../models/Admin')
const { asyncHandler } = require('../middleware/errorMiddleware')

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' })
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() })
  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' })
  }

  res.json({
    success: true,
    token:   signToken(admin._id),
    admin:   { id: admin._id, email: admin.email, role: admin.role },
  })
})

// POST /api/auth/seed  — run once to create the first admin (disable in production)
const seed = asyncHandler(async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ success: false, message: 'Seeding disabled in production' })
  }
  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL })
  if (existing) {
    return res.json({ success: true, message: 'Admin already exists' })
  }
  await Admin.create({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD })
  res.status(201).json({ success: true, message: 'Admin created' })
})

// GET /api/auth/me  (protected)
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, admin: req.admin })
})

module.exports = { login, seed, getMe }
