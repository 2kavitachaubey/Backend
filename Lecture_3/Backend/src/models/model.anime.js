const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema({
  anime_name: String,
  anime_description: String,
  anime_episodes: Number,
});

// model for performing operation in db
const animeModel = mongoose.model("anime", animeSchema);

module.exports = animeModel;
