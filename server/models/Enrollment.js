const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  schedule_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Schedule",
    required: true,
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
            enum: ["Enrolled", "Replaced", "Completed", "Incomplete"],
            required: true,
            default: "Enrolled",
          },
          certificate_status: {
            type: String,
            enum: ["Issued", "Not Issued"],
            required: true,
            default: "Not Issued",
          },
        },
      ],
    },
  ],
});

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

module.exports = Enrollment;
