const mongoose = require("mongoose");

const TemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  isPremium: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Template", TemplateSchema);