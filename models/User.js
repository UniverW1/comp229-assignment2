const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstname: String,
    lastname: String,
    email: String,
    password: String,
    created: Date,
    updated: Date,
  },
  { timestamps: false }
);

module.exports = mongoose.model("User", userSchema);