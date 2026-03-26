const express = require('express');
const router = express.Router();
const { getJobs, getJob, createJob } = require('../controllers/jobController');

// Map the routes to the controller functions
router.route('/')
  .get(getJobs)
  .post(createJob);

router.route('/:id')
  .get(getJob);

module.exports = router;