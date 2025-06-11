// models/user.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Schema definition
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  role: { type: String, enum: [ "trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"],
     default: "admin", required: true },

});

// Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Create model
const User = mongoose.models.User || mongoose.model("User", userSchema);

// Function to create default admin
async function createDefaultAdmin() {
  try {
    console.log("⚙️ Checking for default admin..."); // Add this line

    const existingAdmin = await User.findOne({ username: "admin" });
    if (!existingAdmin) {
      const defaultAdmin = new User({
        username: "admin",
        email: "admin@example.com",
        password: "Pass@TMS",
        role: "admin",
      });
      await defaultAdmin.save();
      //console.log("✅ Default admin created.");
    } else {
      //console.log("ℹ️ Admin already exists.");
    }
  } catch (err) {
    console.error("❌ Error creating admin:", err);
  }
}


module.exports = { User, createDefaultAdmin };
