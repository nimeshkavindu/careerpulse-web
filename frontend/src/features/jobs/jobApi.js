// frontend/src/features/jobs/jobApi.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/jobs';

export const getJobs = async (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });

  const response = await axios.get(`${API_URL}?${params.toString()}`);
  return response.data;
};

// ADD THIS NEW FUNCTION: Fetch a single job by ID
export const getJob = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createJob = async (jobData) => {
  const response = await axios.post(API_URL, jobData);
  return response.data;
};