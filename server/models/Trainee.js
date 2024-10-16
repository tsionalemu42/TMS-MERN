// models/Trainee.js
const mongoose = require('mongoose');

const traineeSchema = new mongoose.Schema({
  first_name: {
    en: { type: String, required: true },
    am: { type: String, required: true }
  },
  middle_name: {
    en: { type: String, required: true },
    am: { type: String, required: true }
  },
  last_name: {
    en: { type: String, required: true },
    am: { type: String, required: true }
  },
  gender: {
    en: { type: String, required: true },
    am: { type: String, required: true }
  },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  national_id: { type: String, required: true }
});

const Trainee = mongoose.model('Trainee', traineeSchema);
module.exports = Trainee;
