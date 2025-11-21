const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  gameId: { type: String, required: true },
  contenido: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Review", ReviewSchema);
