const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const routes = require("./routes/index");
const cors = require("cors");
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
app.use(
  cors({
    origin: "http://localhost:3000", // Adjust this to your frontend URL
    credentials: true, // Allow credentials (cookies, sessions)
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
