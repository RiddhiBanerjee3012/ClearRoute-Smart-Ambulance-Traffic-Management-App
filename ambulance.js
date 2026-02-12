const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  vehicleId: String,
  status: String,
  hospital: String,
  startedAt: Date
});

module.exports = mongoose.model("Ambulance", schema);
