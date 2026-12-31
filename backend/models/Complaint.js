
const mongoose = require('mongoose')

const complaintSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: 'Pending'
  }

}, {
  timestamps: true
})

const Complaint = mongoose.model('Complaint', complaintSchema)

module.exports = Complaint
