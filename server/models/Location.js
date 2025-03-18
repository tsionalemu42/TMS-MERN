const mongoose = require('mongoose');

// Room Schema
const RoomSchema = new mongoose.Schema({
  roomName: { type: String, required: true },
  capacity: { type: Number, required: true },
  availabilityStatus: { type: Boolean, required: true }
});

// Floor Schema
const FloorSchema = new mongoose.Schema({
  floorNumber: { type: Number, required: true },
  rooms: [RoomSchema] // Array of rooms
});

// Block Schema
const BlockSchema = new mongoose.Schema({
  blockNumber: { type: Number, required: true },
  floors: [FloorSchema] // Array of floors
});

// Location Schema
const LocationSchema = new mongoose.Schema({
  locationName: { type: String, required: true },
  blocks: [BlockSchema] // Array of blocks
});

const Location = mongoose.model('Location', LocationSchema);

module.exports = Location;
