// models/Module.js
const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  module_name: {
    en: { type: String, required: true },
    am: { type: String, required: true },
     
    }
});

const Module = mongoose.model('Module', moduleSchema);
module.exports = Module;


