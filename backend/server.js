require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const jobRoutes = require('./src/routes/jobRoutes'); 
const authRoutes = require('./src/routes/authRoutes');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 

// Mount the Routes
app.use('/api/jobs', jobRoutes); 
app.use('/api/auth', authRoutes);

// Basic Route for testing the root
app.get('/', (req, res) => {
  res.send('CareerPulse API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));