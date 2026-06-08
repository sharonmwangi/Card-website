const Admin = require('../models/Admin')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
  const { username, password } = req.body
  try {
    const admin = await Admin.findOne({ username })
    if (!admin) return res.status(400).json({ message: 'Wrong username or password' })
    const isMatch = await bcrypt.compare(password, admin.password)
    if (!isMatch) return res.status(400).json({ message: 'Wrong username or password' })
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

const getSecretQuestion = async (req, res) => {
  try {
    const admin = await Admin.findOne({ username: req.body.username })
    if (!admin) return res.status(400).json({ message: 'Username not found' })
    res.json({ question: admin.secretQuestion })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

const verifySecretAnswer = async (req, res) => {
  try {
    const admin = await Admin.findOne({ username: req.body.username })
    if (!admin) return res.status(400).json({ message: 'Username not found' })
    const isMatch = await bcrypt.compare(
      req.body.answer.toLowerCase().trim(),
      admin.secretAnswer
    )
    if (!isMatch) return res.status(400).json({ message: 'Incorrect answer' })
    const resetToken = jwt.sign(
      { id: admin._id, purpose: 'reset' },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    )
    res.json({ resetToken })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

const resetPassword = async (req, res) => {
  try {
    if (req.body.newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }
    const decoded = jwt.verify(req.body.resetToken, process.env.JWT_SECRET)
    if (decoded.purpose !== 'reset') {
      return res.status(401).json({ message: 'Invalid token' })
    }
    const admin = await Admin.findById(decoded.id)
    admin.password = await bcrypt.hash(req.body.newPassword, 10)
    await admin.save()
    res.json({ message: 'Password reset successfully' })
  } catch {
    res.status(500).json({ message: 'Reset link expired. Try again.' })
  }
}

const changePassword = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id)
    const isMatch = await bcrypt.compare(req.body.currentPassword, admin.password)
    if (!isMatch) return res.status(400).json({ message: 'Current password incorrect' })
    if (req.body.newPassword.length < 6) {
      return res.status(400).json({ message: 'Minimum 6 characters' })
    }
    admin.password = await bcrypt.hash(req.body.newPassword, 10)
    await admin.save()
    res.json({ message: 'Password changed' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

module.exports = {
  login,
  getSecretQuestion,
  verifySecretAnswer,
  resetPassword,
  changePassword
}