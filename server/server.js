// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const routes = require('./routes/index');
const cors = require('cors');
const mongoose = require('mongoose');
const Counter = require('./models/Counter');
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // Parse JSON requests
app.use(cors());

// Routes
app.use('/api', routes);


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


// const initializeCounter = async () => {
//   try {
//     const counter = await Counter.findById("scheduleCounter");
//     if (!counter) {
//       // Create the counter if it doesn't exist
//       await Counter.create({ _id: "scheduleCounter", value: 0 });
//       console.log("Initialized scheduleCounter");
//     }
//   } catch (error) {
//     console.error("Error initializing counter:", error);
//   }
// };


