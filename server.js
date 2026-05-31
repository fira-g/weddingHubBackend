require('dotenv').config()
const express  = require('express')
const cors     = require('cors')
const path     = require('path')
const connectDB = require('./config/db')

// ─── Routes ───────────────────────────────────────────────────────────────────
const authRoutes    = require('./routes/authRoutes')
const wishRoutes    = require('./routes/wishRoutes')
const uploadRoutes  = require('./routes/uploadRoutes')
const audioRoutes   = require('./routes/audioRoutes')
const galleryRoutes = require('./routes/galleryRoutes')
const reactionRoutes = require('./routes/reactionRoutes')

const app = express()

// ─── Connect DB ───────────────────────────────────────────────────────────────
connectDB()

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',      authRoutes)
app.use('/api/wishes',    wishRoutes)
app.use('/api/uploads',   uploadRoutes)
app.use('/api/audio',     audioRoutes)
app.use('/api/gallery',   galleryRoutes)
app.use('/api/reactions', reactionRoutes)

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV }))

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack)
  const status = err.statusCode || 500
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀  Server running on port ${PORT}`))
