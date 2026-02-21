const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: String,
    completion: Date,
    description: String,
  },
  { timestamps: false }
);

module.exports = mongoose.model("Project", projectSchema);