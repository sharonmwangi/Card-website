const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth', require('./routes/auth'))
app.use('/api/applications', require('./routes/applications'))
app.use('/api/pillars', require('./routes/pillars'))
app.use('/api/gallery', require('./routes/gallery'))

app.get('/', (req, res) => {
  res.json({ message: 'CARD API running' })
})

app.listen(process.env.PORT || 5000, () => {
  console.log('Server running on port 5000')
})