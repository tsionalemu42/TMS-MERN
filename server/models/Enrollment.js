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
  trainees: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trainee", // Reference to the Trainee model
      required: true, // Ensure that the trainees are associated with the enrollment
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

// Optional: Add indexes for better performance (e.g., on schedule_id or request_id)
//enrollmentSchema.index({ schedule_id: 1, status: 1 });

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
module.exports = Enrollment;
