const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  purchaseDate: {
    type: Date,
    default: Date.now
  },

  template: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Template"
  }
});

module.exports = mongoose.model("Customer", CustomerSchema);