// models/Trainer.js
const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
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
  // module_id: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true }] // Array to hold multiple module IDs
  module_id: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module', }] // Array to hold multiple module IDs
});

const Trainer = mongoose.model('Trainer', trainerSchema);
module.exports = Trainer;
