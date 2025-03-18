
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
const { engine } = require("express-handlebars");


const session = require("express-session");
const Log = require("./models/Log");
const path = require("path");

// dotenv configuration
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Set up Handlebars as the template engine
app.engine("hbs", engine({ extname: "hbs" }));

app.set("view engine", "hbs");

// Set the views directory
app.set("views", path.join(__dirname, "templates"));

// Serve static files (for images, CSS, etc.)
app.use(express.static(path.join(__dirname, "public")));

// Middleware
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: "http://localhost:3000", // Adjust this to your frontend URL
  credentials: true, // ✅ Allow credentials (cookies, sessions)
}));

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

// Sample route for logs
app.get("/api/logs", async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 });
    res.status(200).json({ logs });
  } catch (error) {
    console.error("Error fetching logs:", error);
    res
      .status(500)
      .json({ message: "Error retrieving logs", error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);

});

