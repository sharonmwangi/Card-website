const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/card-website'

    await mongoose.connect(mongoUri)

    console.log('MongoDB connected')
  } catch (error) {
    console.error('Database connection failed:')
    console.error(error)
    console.error('Make sure MongoDB is running and MONGO_URI is correct.')
    process.exit(1)
  }
}

module.exports = connectDB