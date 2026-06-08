const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const dotenv = require('dotenv')
const Admin = require('./models/Admin')

dotenv.config()

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI)
  await Admin.deleteOne({ username: 'cardadmin' })
  await new Admin({
    username: 'cardadmin',
    password: await bcrypt.hash('card2025', 10),
    secretQuestion: 'What is the name of the organization you work for?',
    secretAnswer: await bcrypt.hash('card kenya', 10),
  }).save()
  console.log('Admin created successfully')
  console.log('Username: cardadmin')
  console.log('Password: card2025')
  console.log('Secret answer: card kenya')
  process.exit()
}

createAdmin()