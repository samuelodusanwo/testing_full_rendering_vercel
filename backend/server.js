const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

// Load environment variable from .env file
dotenv.config();

// Create Express application
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Enable CORS for all routes
app.use(cors());

// Connect to mongoDB database
mongoose.connect(process.env.MONGODB_URL)
.then (() => console.log('MongoDB connected'))
.catch(err => console.log('error connecting to db: ', err.message));

// API end-points
app.use('/api/users', userRoutes);

// Start a server on specific port (default: 5000)
app.listen(process.env.PORT || 5000, () => console.log('Server running on port 5000'));