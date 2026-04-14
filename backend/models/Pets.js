const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: String,
  age: String,
  gender: String,
  status: { type: String, default: "available" },
  url: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model("Pets", petSchema);