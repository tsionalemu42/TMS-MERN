const mongoose = require("mongoose");

// Room Schema
const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true },
  capacity: { type: Number, required: true },
  available: { type: Boolean, default: true }, // Room availability
});

// Floor Schema
const floorSchema = new mongoose.Schema({
  floorNumber: { type: String, required: true },
  rooms: [roomSchema], // Array of rooms
});

// Building Schema
const buildingSchema = new mongoose.Schema({
  buildingName: { type: String, required: true },
  floors: [floorSchema], // Array of floors
});

// Training Center Schema
const trainingCenterSchema = new mongoose.Schema({
  locationName: { type: String, required: true },
  buildings: [buildingSchema], // Array of buildings
});

// Create the Training Center model
const TrainingCenter = mongoose.model("TrainingCenter", trainingCenterSchema);

module.exports = TrainingCenter;



