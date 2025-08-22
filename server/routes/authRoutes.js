// const express = require("express");
// const router = express.Router();
// const AuthController = require("../controllers/authController");
// const { authMiddleware } = require("../middleware/authMiddleware");
// const authorizeRoles = require("../middleware/roleCheck")
// // // Authentication Routes
// router.post("/register", AuthController.registerUser); // Register a new user
// router.get("/register", AuthController.getAllUsers);   // Get all users (this is for testing purposes)
// router.post("/login", AuthController.loginUser);       // User login
// router.get("/users", AuthController.getAllUsers);      // Get all users
// router.get("/users/:id", AuthController.getUserById);  // Get user by ID
// router.put("/users/:id", AuthController.updateUser);   // Update user details
// router.delete("/users/:id", AuthController.deleteUser); // Delete user
// router.post("/logout", AuthController.logoutUser); // Define logout route



// router.get("/admin-dashboard", authMiddleware, authorizeRoles("admin"), (req, res) => {
//   res.json({ message: "Welcome to the Admin Dashboard" });
// });

// router.get("/trainer-page", authMiddleware, authorizeRoles("trainer", "admin"), (req, res) => {
//   res.json({ message: "Trainer-only content" });
// });

// module.exports = router;

// Inside routes/authRoutes.js
const express = require("express");
const {
  register,
  login,
  getUsers,
  updateUser,
  deleteUser,
  logoutUser,
  changePassword,
} = require("../controllers/authController");
const Trainer = require("../models/Trainer");

const router = express.Router();

// User authentication
router.post("/register", register);
router.post("/login", login);
router.get("/users", getUsers);
// Change password
router.patch("/change-password/:id", changePassword);

// Update user (PATCH for partial update, password included if needed)
router.patch("/users/:id", updateUser);

// Delete user
router.delete("/users/:id", deleteUser);

// Logout
router.post("/logout", logoutUser);

// Trainers list
router.get("/trainers", async (req, res) => {
  try {
    const trainers = await Trainer.find();
    res.json(trainers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching trainers" });
  }
});

module.exports = router;



