// models/Room.js
const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  location_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  room: { type: String, required: true },
  capacity: { type: Number, required: true }
});

const Room = mongoose.model('Room', roomSchema);
module.exports = Room;
