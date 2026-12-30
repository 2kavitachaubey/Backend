const express = require("express");
const app = express();
const animeModel = require("./models/model.anime");
const cors = require("cors");
app.use(cors());

app.use(express.json());

app.post("/anime", async (req, res) => {
  try {
    const { anime_name, anime_description, anime_episodes } = req.body;

    const anime = await animeModel.create({
      anime_name,
      anime_description,
      anime_episodes,
    });

    res.status(201).json({ message: "Anime is created", anime });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/anime", async (req, res) => {
  const animes = await animeModel.find();
  res.status(200).json({ message: "There are your anime list", animes });
});

app.delete("/anime/:id", async (req, res) => {
  const id = req.params.id;

  await animeModel.findByIdAndDelete(id);

  res.status(200).json({ message: "deleted the anime from list" });
});

app.patch("/anime/:id", async (req, res) => {
  const id = req.params.id;

  const { anime_description } = req.body;

  await animeModel.findByIdAndUpdate(id, { anime_description });

  res.status(200).json({
    message: "Anime is Updated",
  });
});

module.exports = app;
