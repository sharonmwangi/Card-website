const mongoose = require('mongoose')

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  secretQuestion: { type: String, default: 'What is the name of the organization you work for?' },
  secretAnswer: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Admin', adminSchema)