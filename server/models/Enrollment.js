// models/Enrollment.js
const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  schedule_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Schedule",
    required: true,
  },
  request_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Request",
      required: true,
    },
  ],
  status: {
    type: String,
    enum: ["Enrolled", "Replaced", "Completed", "Incomplete"],
    required: true,
  },
  certificate_status: {
    type: String,
    enum: ["Issued", "Not Issued"],
    required: true,
  },
});

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
module.exports = Enrollment;
