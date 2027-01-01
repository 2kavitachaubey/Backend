import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const App = () => {
  const [anime, setAnime] = useState([
    {
      anime_title: "Naruto",
      anime_description: "A young ninja who dreams of becoming Hokage",
      anime_episodes: 220,
    },
    {
      anime_title: "Demon Slayer",
      anime_description: "A boy hunts demons to save his sister",
      anime_episodes: 26,
    },
    {
      anime_title: "Attack on Titan",
      anime_description: "Humanity fights giant titans to survive",
      anime_episodes: 25,
    },
    {
      anime_title: "One Punch Man",
      anime_description: "A hero who defeats every enemy with one punch",
      anime_episodes: 12,
    },
  ]);

  let fetchData = () => {
    axios
      .get("http://localhost:3000/anime")
      .then((res) => {
        setAnime(res.data.animes);
      })
      .catch((err) => {
        console.log("it's not here", err.message);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { anime_name, anime_description, anime_episodes } = e.target.elements;
    console.log(
      anime_name.value,
      anime_description.value,
      anime_episodes.value,
    );

    axios
      .post("http://localhost:3000/anime", {
        anime_name: anime_name.value,
        anime_description: anime_description.value,
        anime_episodes: anime_episodes.value,
      })
      .then((res) => {
        console.log(res.data);
        e.target.reset();
        fetchData();
      })
      .catch((err) => {
        alert(err.response?.data?.message || err.message);
      });
  };

  return (
    <>
      <form className="anime-add-from" onSubmit={handleSubmit}>
        <input name="anime_name" type="text" placeholder="Enter title" />
        <input
          name="anime_description"
          type="text"
          placeholder="Enter Description"
        />
        <input
          name="anime_episodes"
          type="number"
          placeholder="Enter episodes"
        />
        <button type="submit">Add Anime</button>
      </form>
      <div className="animes">
        {anime.map((a, idx) => (
          <div className="anime" key={idx}>
            <h1>{a.anime_name}</h1>
            <p>{a.anime_description}</p>
            <h3>{a.anime_episodes}</h3>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
