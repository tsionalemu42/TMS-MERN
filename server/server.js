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
// const { chromium } = require('playwright');
const path = require('path');
// const fs = require('fs');
const expressLayouts = require('express-ejs-layouts');

//const authRoutes = require("./routes/authRoutes"); //tsion added
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true }));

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

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'client/build')));
app.use(express.static(path.join(__dirname, 'client', 'public')));
app.use('/reports/css', express.static(path.join(__dirname, 'reports', 'css')));

// Set EJS as view engine and configure layouts
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'reports/views/layouts/main'); // The default layout located in views/layouts/main.ejs

// Mount API routes
app.use('/api', routes);
//app.use('/api/auth',authRoutes)     //tsion added

app.use(session({
  secret: 'your_secret_key', 
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
}));

app.get('/report', (req, res) => {
    // res.render('report-template');
    res.render('reports/templates/training-report', { header, data });
});

// Fallback route: Serve the React app's index.html for any unknown routes
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "client/build", "index.html"));
// });

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});