// // server.js
// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');
// const routes = require('./routes/index');
// const cors = require('cors');
// const mongoose = require('mongoose');
// const Counter = require('./models/Counter');
// const session = require("express-session"); // ✅ Add session

// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// // Connect to MongoDB
// connectDB();

// // Middleware
// app.use(express.json()); // Parse JSON requests
// app.use(cors({
//   origin: "http://localhost:3000", // Adjust this to your frontend URL
//   credentials: true, // ✅ Allow credentials (cookies, sessions)
// }));

// app.use(session({
//   secret: 'your_secret_key', 
//   resave: false,
//   saveUninitialized: false,
//   cookie: { secure: false, httpOnly: true }
// }));

// // Routes
// app.use('/api', routes);


// // Start the server
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const routes = require("./routes/index");
const authRoutes = require("./routes/authRoutes"); // ✅ Add this
const cors = require("cors");
const mongoose = require("mongoose");
const Counter = require("./models/Counter");
const session = require("express-session");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000", // Adjust to your frontend
    credentials: true,
  })
);

app.use(
  session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, httpOnly: true },
  })
);

// Routes
app.use("/api", routes);
app.use("/api/auth", authRoutes); // ✅ Now auth routes work

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});




