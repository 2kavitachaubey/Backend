const mongoose = require("mongoose");

const connectDB = () => {
  return mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("Connected to database");
    })
    .catch((err) => {
      console.log("database connection failed:", err.message);
    });
};

module.exports = connectDB;

// app.post("/anime", async (req, res) => {
//   // get the anime details sent by the client in the request body
//   const { anime_name, anime_description, anime_episodes } = req.body;

//   // saving to the database takes time, so we use await
//   // the saved document is then stored in the anime variable
//   const anime = await animeModel.create({
//     anime_name,
//     anime_description,
//     anime_episodes,
//   });

//   res.status(201).json({
//     message: "Anime Created",
//     anime,
//   });
// });

// app.get("/anime", async (req, res) => {
//   const animes = await animeModel.find();
//   res.status(200).json({
//     message: "Fetched Anime Data",
//     animes,
//   });
// });

// // delete a particular anime: DELETE /anime/:id
// // the id comes from the URL through req.params
// app.delete("/anime/:id", async (req, res) => {
//   await animeModel.findByIdAndDelete(req.params.id);
//   res.status(200).json({
//     message: "anime is deleted",
//   });
// });
