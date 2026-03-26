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
  category: { type: String, required: true }, 
  salaryType: { type: String, enum: ['Fixed', 'Range'] }, 
  salaryMin: { type: String }, 
  salaryMax: { type: String }, 
  description: { type: String, required: [true, 'Please add a description'] },
  responsibilities: { type: String },
  qualifications: { type: String }, 
  recruiterEmail: { type: String, required: true }, 
  applicationUrl: { type: String }
}, {
  timestamps: true 
});

module.exports = mongoose.model('Job', jobSchema);