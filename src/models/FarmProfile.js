const mongoose = require('mongoose');

const FarmProfileSchema = new mongoose.Schema({
  name: String, // Added name field
  location: String,
  size: Number,
  crops: [String],
  inputs: {
    fertilizer: Number,
    fuel: Number
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FarmProfile', FarmProfileSchema);