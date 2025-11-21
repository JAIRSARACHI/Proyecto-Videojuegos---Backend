const express = require("express");
const router = express.Router();
const Game = require("../models/Game");


router.get("/", async (req, res) => {
  try {
    const games = await Game.find();
    res.json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: "Juego no encontrado" });
    res.json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  const { title, genre, platform, hoursPlayed, completed, rating, coverUrl } = req.body;

  try {
    const game = new Game({
      title,
      genre,
      platform,
      hoursPlayed,
      completed,
      rating,
      coverUrl
    });

    await game.save();
    res.status(201).json(game);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedGame) return res.status(404).json({ message: "Juego no encontrado" });

    res.json(updatedGame);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Game.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ message: "Juego no encontrado" });

    res.json({ message: "Juego eliminado correctamente" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
