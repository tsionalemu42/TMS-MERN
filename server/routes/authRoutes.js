const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleCheck")
// // Authentication Routes
router.post("/register", AuthController.registerUser); // Register a new user
router.get("/register", AuthController.getAllUsers);   // Get all users (this is for testing purposes)
router.post("/login", AuthController.loginUser);       // User login
router.get("/users", AuthController.getAllUsers);      // Get all users
router.get("/users/:id", AuthController.getUserById);  // Get user by ID
router.put("/users/:id", AuthController.updateUser);   // Update user details
router.delete("/users/:id", AuthController.deleteUser); // Delete user
router.post("/logout", AuthController.logoutUser); // Define logout route



router.get("/admin-dashboard", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "Welcome to the Admin Dashboard" });
});

router.get("/trainer-page", authMiddleware, authorizeRoles("trainer", "admin"), (req, res) => {
  res.json({ message: "Trainer-only content" });
});

module.exports = router;

