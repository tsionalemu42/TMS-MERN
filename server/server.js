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

//const authRoutes = require("./routes/authRoutes"); //tsion added
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// app.get('/generate-pdf', async (req, res) => {
//   const browser = await chromium.launch();
//   const page = await browser.newPage();
// })

// // Load the React app's HTML file
// const filePath = path.join(__dirname, 'client/build', 'index.html');
// const htmlContent = fs.readFileSync(filePath, 'utf8');

// // Set the content of the page to the React app's HTML
// await page.setContent(htmlContent, { waitUntil: 'networkidle' });

// // Generate the PDF
// const pdfBuffer = await page.pdf({
//   format: 'A4',
//   printBackground: true,
//   margin: { top: '20mm', right: '10mm', bottom: '20mm', left: '10mm' }

// });

// await browser.close();

// // Set the response headers and send the PDF
// res.set({
//   'Content-Type': 'application/pdf',
//   'Content-Disposition': 'attachment; filename=report.pdf',
//   'Content-Length': pdfBuffer.length
// });

// res.send(pdfBuffer);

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

// Mount API routes
app.use('/api', routes);
//app.use('/api/auth',authRoutes)     //tsion added

// Optionally serve static report templates (if you need to reference them directly)
app.use('/reports', express.static(path.join(__dirname, "reports", "templates")));

// Serve static files from the directory where your images are located
// app.use(express.static(path.join(__dirname, 'public')));


app.use(session({
  secret: 'your_secret_key', 
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
}));

app.set('view engine', 'ejs');

app.get('/report', (req, res) => {
    res.render('report-template');
});

// Fallback route: Serve the React app's index.html for any unknown routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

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



