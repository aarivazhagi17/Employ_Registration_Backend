const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  address: String,
  course: String
}, { timestamps: true });

module.exports = mongoose.model("Form", formSchema);