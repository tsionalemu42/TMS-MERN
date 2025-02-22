// models/Organization.js
const mongoose = require('mongoose');

const organizationSchema = new mongoose.Schema({
  segment: { type: String, required: true, unique: [true, "Segment must be unique"],},
  // segment: { type: String, },
  org_name_eng: { type: String, required: true, unique: [true, "Organization name must be unique"], },
  short_name_en: { type: String, },
  org_name_am: { type: String, required: true, unique: [true, "Organization name must be unique."]},
  short_name_am: { type: String, },
  focal_person: {
    fullname: { type: String,  },
    phone: { type: String,  }
  },
  location: { type: String,  }
});

const Organization = mongoose.model('Organization', organizationSchema);
module.exports = Organization;



