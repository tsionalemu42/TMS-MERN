// models/Role.js
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  role_name: { 

    en: { type: String, required: true },
    am: { type: String, required: true },
  },
  
  module_ids: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true }] // Array of module IDs
});

const Role = mongoose.model('Role', roleSchema);
module.exports = Role;



