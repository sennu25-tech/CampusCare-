
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const Complaint = require('./models/Complaint')

const app = express()

app.use(cors())
app.use(express.json())

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((error) => console.log('MongoDB Error:', error.message))

// Home route
app.get('/', (req, res) => {
  res.send('CampusCare Backend is Running!')
})

// Submit complaint
app.post('/api/complaints', async (req, res) => {
  try {
    const { name, category, description } = req.body

    if (!name || !category || !description) {
      return res.status(400).json({
        message: 'Please fill all fields.'
      })
    }

    const complaint = new Complaint({
      name,
      category,
      description
    })

    await complaint.save()

    res.status(201).json({
      message: 'Complaint submitted successfully!',
      complaint
    })

  } catch (error) {
    res.status(500).json({
      message: 'Something went wrong.',
      error: error.message
    })
  }
})

// Get all complaints
app.get('/api/complaints', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 })
    res.json(complaints)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

