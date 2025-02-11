const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/authController");

// Authentication Routes
router.post("/register", AuthController.registerUser); // Register a new user
router.get("/register", AuthController.getAllUsers);   // Get all users (this is for testing purposes)
router.post("/login", AuthController.loginUser);       // User login
router.get("/users", AuthController.getAllUsers);      // Get all users
router.get("/users/:id", AuthController.getUserById);  // Get user by ID
router.put("/users/:id", AuthController.updateUser);   // Update user details
router.delete("/users/:id", AuthController.deleteUser); // Delete user
router.post("/logout", AuthController.logoutUser); // Define logout route

// router.post("/register", (req, res, next) => {
//     console.log("POST /api/auth/register hit"); // Debug log
//     next();
//   }, AuthController.registerUser);
  

module.exports = router;
