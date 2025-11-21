const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: String,
  platform: String,
  hoursPlayed: Number,
  completed: { type: Boolean, default: false },
  rating: { type: Number, min: 0, max: 5 },
  coverUrl: String,

  
  isPreloaded: { type: Boolean, default: false },
});


module.exports = mongoose.models.Game || mongoose.model("Game", gameSchema);
