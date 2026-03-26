const jobService = require('../services/jobService');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
  try {
    const jobs = await jobService.getAllJobs(req.query);
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJob = async (req, res) => {
  try {
    const job = await jobService.getJobById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Invalid ID or fetch failed', error: error.message });
  }
};

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Public 
const createJob = async (req, res) => {
  try {
    if (!req.body.title || !req.body.company) {
      return res.status(400).json({ message: 'Please provide at least a title and company' });
    }
    const newJob = await jobService.createJob(req.body);
    res.status(201).json(newJob); 
  } catch (error) {
    res.status(400).json({ message: 'Invalid job data', error: error.message });
  }
};

module.exports = {
  getJobs,
  getJob,
  createJob
};