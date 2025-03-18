// models/Role.js
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  role_name: { 

    en: { type: String, required: true },
    am: { type: String, required: true },
  },
  short_name: { type: String, required: true },
  module_ids: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true }] // Changed to an array
});

const Role = mongoose.model('Role', roleSchema);
module.exports = Role;



