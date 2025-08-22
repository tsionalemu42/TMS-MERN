// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: true,
//     unique: true,
//   },

//   password: {
//     type: String,
//     required: true,
//   },

//   role: {
//     type: String,
//     enum: ["admin", "trainer", "trainee"],
//     required: true,
//   },

//   trainer_id: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Trainer",
//     default: null,
//   },
// });

// module.exports = mongoose.model("User", userSchema);

// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  trainer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer" },
  full_name: { type: String }, // store concatenated English name
});

module.exports = mongoose.model("User", userSchema);



