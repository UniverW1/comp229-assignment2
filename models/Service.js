const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
  },
  { timestamps: false }
);

module.exports = mongoose.model("Service", serviceSchema);