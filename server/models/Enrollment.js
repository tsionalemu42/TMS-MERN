const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  schedule_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Schedule",
    required: true,
  },
  approved: {
    type: Boolean,
    default: false, // Approval at the enrollment level
  },
  requests: [
    {
      request_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Request",
        required: true,
      },
      trainees: [
        {
          trainee_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Trainee",
            required: true,
          },
          status: {
            type: String,
            enum: ["Enrolled", "Completed", "Incomplete", "Canceled"],  // Added "Canceled"
            required: true,
            default: "Enrolled",
          },
          certificate_status: {
            type: String,
            enum: ["Issued", "Not Issued", "Rejected"],
            default: "Not Issued",
          },
          approved_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
          },
          approved_date: {
            type: Date,
          },
        },
      ],
    },
  ],
}, { timestamps: true });

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
module.exports = Enrollment;
