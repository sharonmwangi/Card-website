const express = require('express')
const router = express.Router()
const protect = require('../middleware/protect')
const Application = require('../models/Application')

router.post('/', async (req, res) => {
  try {
    await new Application(req.body).save()
    res.status(201).json({ message: 'Application submitted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/', protect, async (req, res) => {
  try {
    const apps = await Application.find().sort({ createdAt: -1 })
    res.json(apps)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id', protect, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    res.json(app)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router