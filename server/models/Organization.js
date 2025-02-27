// models/Organization.js
const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema({
  segment: {
    type: String,
    required: true,
    unique: [true, "Segment must be unique"],
  },
  org_name_eng: {
    type: String,
    required: true,
    unique: [true, "Organization name must be unique"],
  },
  org_name_am: { type: String, required: true },
  focal_person: {
    fullname: { type: String, required: true },
    phone: { type: String, required: true },
  },
  location: { type: String, required: true },
});

const Organization = mongoose.model("Organization", organizationSchema);
module.exports = Organization;
