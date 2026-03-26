const Job = require('../models/Job');

const getAllJobs = async (query = {}) => {
  const dbQuery = {};

  // 1. Keyword Search (Matches Title, Company, or Description)
  if (query.keyword) {
    dbQuery.$or = [
      { title: { $regex: query.keyword, $options: 'i' } }, // 'i' makes it case-insensitive
      { company: { $regex: query.keyword, $options: 'i' } },
      { description: { $regex: query.keyword, $options: 'i' } }
    ];
  }

  // 2. Location Search
  if (query.location) {
    dbQuery.location = { $regex: query.location, $options: 'i' };
  }

  // 3. Job Type Filter (Can accept multiple comma-separated values)
  if (query.type) {
    const typesArray = query.type.split(',');
    dbQuery.type = { $in: typesArray };
  }

  // 4. Category Filter
  if (query.category) {
    const categoriesArray = query.category.split(',');
    dbQuery.category = { $in: categoriesArray };
  }

  // Execute the query
  const jobs = await Job.find(dbQuery).sort({ createdAt: -1 });
  return jobs;
};

const getJobById = async (id) => {
  const job = await Job.findById(id);
  return job;
};

const createJob = async (jobData) => {
  // Saves a new job document to the database
  const job = await Job.create(jobData);
  return job;
};

module.exports = { getAllJobs, getJobById, createJob };