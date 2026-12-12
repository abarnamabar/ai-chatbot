const mongoose = require("mongoose");

const sharedSchema = new mongoose.Schema({
  shareId: { type: String, required: true, unique: true },
  messages: [{ role: String, text: String }],
  createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 30 },
});

module.exports = mongoose.model("SharedChat", sharedSchema);