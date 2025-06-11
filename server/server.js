// server.js
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const routes = require("./routes/index");
const cors = require("cors");
const session = require("express-session");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const { engine } = require("express-handlebars");
const Log = require("./models/Log");
const { createDefaultAdmin } = require("./models/user"); // ✅ Import directly from user model

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Connect to MongoDB
connectDB().then(async () => {
  console.log("✅ MongoDB connected.");
  await createDefaultAdmin(); // ✅ Create admin after DB connection
}).catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});

// ✅ Template engine setup (handlebars)
app.engine("hbs", engine({ extname: "hbs" }));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "templates"));

// ✅ Static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "client/build")));
app.use(express.static(path.join(__dirname, "client/public")));
app.use("/reports/css", express.static(path.join(__dirname, "reports/css")));

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(session({
  secret: "your_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, httpOnly: true }
}));

// ✅ Layouts (EJS, if needed elsewhere)
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "reports/views/layouts/main");

// ✅ Routes
app.use("/api", routes);

// ✅ Example report route
app.get("/report", (req, res) => {
  res.render("reports/templates/training-report", { header: {}, data: [] }); // Adjust as needed
});

// ✅ Logs endpoint
app.get("/api/logs", async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 });
    res.status(200).json({ logs });
  } catch (error) {
    console.error("Error fetching logs:", error);
    res.status(500).json({ message: "Error retrieving logs", error: error.message });
  }
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
