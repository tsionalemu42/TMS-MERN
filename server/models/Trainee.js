// models/Trainee.js
const mongoose = require("mongoose");

// Schema for trainee job details (organization and responsibility)
const traineeJobDetailSchema = new mongoose.Schema(
  {
    organization_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization", // Reference to Organization model
      required: true,
    },
    responsibility: { type: String, required: false }, // E.g., "Technical Trainer"
    description: { type: String, required: false }, // Optional description for responsibility
  },
  { timestamps: true } // Adds createdAt and updatedAt to job detail schema
);

// Main Trainee schema
const traineeSchema = new mongoose.Schema(
  {
    first_name: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    middle_name: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    last_name: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    gender: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    phone: { type: String, required: true, unique: true },
    emp_id: { type: String, required: false },
    email: { type: String, required: false },
    national_id: { type: String, required: false },

    // Embed job detail schema containing organization and responsibility
    job_detail: [traineeJobDetailSchema],
  },
  { timestamps: true } // Adds createdAt and updatedAt to the main trainee schema
);
traineeSchema.index({ phone: 1 }); // Add this in your Trainee model

// Compile model
const Trainee = mongoose.model("Trainee", traineeSchema);

module.exports = Trainee;
