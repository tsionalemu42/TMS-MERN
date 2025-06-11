require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {User} = require("../models/User"); // Assuming you have a User model

// User Registration

// exports.registerUser = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     // Check if user already exists
//     let user = await User.findOne({ email });
//     if (user) return res.status(400).json({ message: "User already exists" });

//     // Hash password
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // Create new user
//     user = new User({ username, email, password: hashedPassword });
//     await user.save();

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

//option2

// exports.registerUser = async (req, res) => {
//   try {
//     const { username, email, password, role } = req.body;

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Create new user
//     const newUser = new User({ username, email, password, role });

//     // Save to database
//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully", user: newUser });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

const validRoles = ["trainee", "trainer", "admin", "user"];

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // Check if the role is valid
    if (!validRoles.includes(role.toLowerCase())) {
      return res.status(400).json({ message: "Invalid role provided" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const newUser = new User({ username, email, password, role });

    // Save to database
    await newUser.save();

    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// User Login

// exports.loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Check if user exists
//     //const user = await User.findOne({ email });
//     const user = await User.findOne({ username });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     // Compare password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     // Generate token
//     const token = jwt.sign({ id: user._id }, "secretKey", { expiresIn: "1h" });

//     res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("Login request received:", req.body); // Debugging
    //const user = await User.findOne({ username });
    const user = await User.findOne({ username: username.trim() });

    if (!user) {
      console.log("User not found in database.");
      return res.status(400).json({ message: "User not found" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Password does not match.");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate token
    // const token = jwt.sign({ id: user._id, role: user.role }, "your_secret_key", { expiresIn: "1h" });
    const jwtSecretKey = process.env.JWT_SECRET_KEY; // Assuming you've set this in your .env file
    const token = jwt.sign({ id: user._id, role: user.role }, jwtSecretKey, {
      expiresIn: "4h",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, username: user.username, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update user

// exports.updateUser = async (req, res) => {
//   try {
//     const { username, email } = req.body;
//     const user = await User.findByIdAndUpdate(
//       req.params.id,
//       { username, email },
//       { new: true }
//     ).select("-password");

//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

//

exports.updateUser = async (req, res) => {
  try {
    console.log("Received update request:", req.body); // Debugging log

    const { username, email, role } = req.body;

    // Ensure role is valid (case insensitive)
    const allowedRoles = ["admin", "trainer", "trainee", "user"];
    if (role && !allowedRoles.includes(role.toLowerCase())) {
      return res.status(400).json({ message: "Invalid role provided." });
    }

    // Find and update user
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// server/controllers/authController.js

// exports.logoutUser = (req, res) => {
//   res.clearCookie("token"); // If using cookies
//   req.session = null; // If using sessions
//   return res.status(200).json({ message: "Logged out successfully" });
// };

exports.logoutUser = (req, res) => {
  res.clearCookie("token"); // Clear JWT or session cookie

  if (req.session) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      return res.status(200).json({ message: "Logged out successfully" });
    });
  } else {
    return res.status(200).json({ message: "Logged out successfully" });
  }
};
