
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Trainer = require("../models/Trainer");

const JWT_SECRET = "your_jwt_secret";

// Register a user
exports.register = async (req, res) => {
  const { username, password, role, trainer_id } = req.body;

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // Retrieve trainer's full name in ENGLISH
    let trainerFullName = null;
    if (trainer_id) {
      const trainer = await Trainer.findById(trainer_id);
      if (!trainer) return res.status(404).json({ message: "Trainer not found" });

      trainerFullName = `${trainer.first_name.en} ${trainer.middle_name.en} ${trainer.last_name.en}`;
    }

    const newUser = new User({
      username,
      password: hashedPassword,
      role,
      trainer_id,
      full_name: trainerFullName, // store ENGLISH full name
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};


// Login user
exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username }).populate("trainer_id");

    if (!user) return res.status(404).json({ message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong", error: err.message });
  }
};

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().populate({
      path: "trainer_id",
      select: "first_name middle_name last_name",
    });

    // Ensure every user has full_name for frontend display
    const usersWithFullName = users.map((u) => ({
      ...u._doc,
      full_name:
        u.full_name ||
        (u.trainer_id
          ? {
              first_name: u.trainer_id.first_name.en,
              middle_name: u.trainer_id.middle_name.en,
              last_name: u.trainer_id.last_name.en,
            }
          : null),
    }));

    res.json(usersWithFullName);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};


// Update user
exports.updateUser = async (req, res) => {
  try {
    const { username, role, trainer_id } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, role, trainer_id },
      { new: true }
    ).populate("trainer_id");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
};

// Change Password
exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const { id } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error changing password" });
  }
};


// Logout user
exports.logoutUser = (req, res) => {
  res.json({ message: "Logged out successfully" });
};
