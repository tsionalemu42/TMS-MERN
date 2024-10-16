// models/Schedule.js
const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  schedule_name: { type: String, required: true },
  start_date: { type: Date, required: true },
  end_date: { type: Date, required: true },
  role_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
  location_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  room_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  trainer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', required: true },
  training_type: { type: String, enum: ['New', 'Refreshment'], required: true },
  schedule_status: { type: String, enum: ['Upcoming', 'In Progress', 'Completed'], required: true }
});

const Schedule = mongoose.model('Schedule', scheduleSchema);
module.exports = Schedule;
