const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  message: String,
  time: Date
});

module.exports = mongoose.model("Alert", schema);
