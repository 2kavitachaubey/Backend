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

  useEffect(() => {
    axios
      .get("http://localhost:3000/anime")
      .then((res) => {
        setAnime(res.data.animes);
      })
      .catch((err) => {
        console.log("it's not here", err.message);
      });
  }, []);
  return (
    <>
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
