const mongoose = require("mongoose");

const CounterSchema = new mongoose.Schema({
  _id: {
    type: String, // Explicitly set as String
    required: true,
  },
  value: {
    type: Number,
    required: true,
    default: 0,
  },
});

module.exports = mongoose.model("Counter", CounterSchema);
