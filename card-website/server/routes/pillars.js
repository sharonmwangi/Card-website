const express = require('express')
const router = express.Router()
const protect = require('../middleware/protect')
const Pillar = require('../models/Pillar')

router.get('/', async (req, res) => {
  try {
    const pillars = await Pillar.find().sort({ number: 1 })
    res.json(pillars)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const pillar = await Pillar.findById(req.params.id)
    if (!pillar) return res.status(404).json({ message: 'Not found' })
    res.json(pillar)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/', protect, async (req, res) => {
  try {
    const pillar = await new Pillar(req.body).save()
    res.status(201).json(pillar)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id', protect, async (req, res) => {
  try {
    const pillar = await Pillar.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(pillar)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    await Pillar.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router