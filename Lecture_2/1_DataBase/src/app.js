// server create
// server config

const express = require("express");
const noteModel = require("./models/notes.model");

const app = express();

// middleware
app.use(express.json());

// we are creating an API name "/notes"
app.post("/notes", async (req, res) => {
  const { title, description } = req.body; //1. receive the note

  const note = await noteModel.create({
    // save it in MongoDb
    title,
    description,
  });

  res.status(201).json({
    // tell the user "saved"
    message: "Note created successfully",
    note,
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Note is fetched successfully",
    notes,
  });
});

module.exports = app;

// ctrl+R for reloading mongo compass
