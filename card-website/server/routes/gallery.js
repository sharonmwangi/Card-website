const express = require('express')
const router = express.Router()
const protect = require('../middleware/protect')
const Gallery = require('../models/Gallery')
const cloudinary = require('../config/cloudinary')
const multer = require('multer')
const { CloudinaryStorage } = require('multer-storage-cloudinary')

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'card-gallery',
    allowed_formats: ['jpg', 'jpeg', 'png']
  }
})

const upload = multer({ storage })

router.get('/', async (req, res) => {
  try {
    const photos = await Gallery.find().sort({ createdAt: -1 })
    res.json(photos)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', protect, (req, res) => {
  upload.single('image')(req, res, async err => {
    if (err) {
      console.error('Gallery upload middleware error:', err)
      return res.status(500).json({ message: err.message || 'Upload failed' })
    }

    try {
      const photo = await new Gallery({
        title: req.body.title,
        county: req.body.county,
        year: req.body.year,
        imageUrl: req.file.path
      }).save()
      res.status(201).json(photo)
    } catch (err) {
      console.error('Gallery upload error:', err)
      res.status(500).json({ message: err.message || 'Server error' })
    }
  })
})

router.delete('/:id', protect, async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router