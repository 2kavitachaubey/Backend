const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema({
  anime_name: { type: String, required: true },
  anime_description: String,
  anime_episodes: { type: Number, min: 1 },
});

// model for performing operation in db
const animeModel = mongoose.model("anime", animeSchema);

module.exports = animeModel;
