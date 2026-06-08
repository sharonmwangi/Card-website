const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  nationality: { type: String, required: true },
  role: { type: String, required: true },
  availability: { type: String, required: true },
  experience: { type: String, required: true },
  motivation: { type: String, required: true },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Application', applicationSchema)