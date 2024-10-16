// models/Role.js
const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  role_name: { type: String, required: true },
  module_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true }
});

const Role = mongoose.model('Role', roleSchema);
module.exports = Role;
