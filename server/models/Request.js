// models/Request.js
const mongoose = require("mongoose");

const requestDetailSchema = new mongoose.Schema({
  trainee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trainee",
    required: true,
  },
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
    required: true,
  },
  training_type: { type: String, enum: ["New", "Refreshment"], required: true },
  enroll_status: {
    type: String,
    enum: ["Pending", "Enrolled", "Rejected"],
    required: true,
  },
});

const requestSchema = new mongoose.Schema({
  org_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  request_date_ec: { type: String, required: true },
  request_date_gc: { type: Date, required: true },
  reference_number: { type: String },
  //request_details: { type: String, required: true },
  details: [requestDetailSchema], // Embedding request details
});

const Request = mongoose.model("Request", requestSchema);
module.exports = Request;
