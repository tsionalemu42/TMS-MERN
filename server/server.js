// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const routes = require('./routes/index');
const cors = require('cors');
const mongoose = require('mongoose');
const Counter = require('./models/Counter');
const session = require("express-session"); // ✅ Add session
//const MongoStore = require("connect-mongo"); // ✅ Store sessions in MongoDB

//const authRoutes = require("./routes/authRoutes"); //tsion added
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // Parse JSON requests
app.use(cors({
  origin: "http://localhost:3000", // Adjust this to your frontend URL
  credentials: true, // ✅ Allow credentials (cookies, sessions)
}));

// ✅ Add session middleware (Added for Logout)
// app.use(
//   session({
//     secret: "your_secret_key", // Change this to a secure key
//     resave: false,
//     saveUninitialized: false,
//     store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }), // Store sessions in MongoDB
//     cookie: {
//       httpOnly: true, // Prevent XSS attacks
//       secure: false, // Set to true if using HTTPS
//       maxAge: 24 * 60 * 60 * 1000, // 1 day
//     },
//   })
// );

app.use(session({
  secret: 'your_secret_key', 
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
}));

// Routes
app.use('/api', routes);
//app.use('/api/auth',authRoutes)     //tsion added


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


