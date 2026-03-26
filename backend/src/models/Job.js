// backend/src/models/Job.js
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Please add a job title'] },
  company: { type: String, required: [true, 'Please add a company name'] },
  location: { type: String, required: [true, 'Please add a location'] },
  type: { 
    type: String, 
    enum: ['Full-Time', 'Part-Time', 'Casual', 'Contract'], 
    required: true 
  },
  category: { type: String, required: true }, // NEW
  salaryType: { type: String, enum: ['Fixed', 'Range'] }, // NEW
  salaryMin: { type: String }, // NEW
  salaryMax: { type: String }, // NEW
  description: { type: String, required: [true, 'Please add a description'] },
  responsibilities: { type: String }, // NEW
  qualifications: { type: String }, // NEW
  recruiterEmail: { type: String, required: true }, // NEW
  applicationUrl: { type: String } // NEW
}, {
  timestamps: true 
});

module.exports = mongoose.model('Job', jobSchema);