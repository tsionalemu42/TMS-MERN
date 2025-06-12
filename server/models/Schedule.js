// models/Schedule.js
const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  schedule_name: { type: String, required: true },
  start_date_ec: { type: String, required: true },
  end_date_ec: { type: String, required: true },
  start_date_gc: { type: Date, required: true },
  end_date_gc: { type: Date, required: true },
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
    required: true,
  },
  trainer_id: [ 
    { type: mongoose.Schema.Types.ObjectId, ref: "Trainer", required: true },
  ],
  room_id: [{
    type: mongoose.Schema.Types.ObjectId, // Reference by ObjectId
    required: true,
  }],

  training_type: { type: String, enum: ["New", "Refreshment"], required: true },
  schedule_status: {
    type: String,
    enum: ["Unassigned","Upcoming", "In Progress", "Completed"],
    required: true,
    default: "Unassigned",

  },
});

const Schedule = mongoose.model("Schedule", scheduleSchema);
module.exports = Schedule;

