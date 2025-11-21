const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

router.get("/game/:gameId", async (req, res) => {
  try {
    const reviews = await Review.find({ gameId: req.params.gameId });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.post("/", async (req, res) => {
  const { gameId, contenido } = req.body;

  if (!gameId || !contenido) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  try {
    const nueva = new Review({ gameId, contenido });
    await nueva.save();
    res.status(201).json(nueva);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put("/:id", async (req, res) => {
  const { contenido } = req.body;
  if (!contenido) return res.status(400).json({ message: "Faltan datos" });

  try {
    const reseña = await Review.findById(req.params.id);
    if (!reseña) return res.status(404).json({ message: "Reseña no encontrada" });

    reseña.contenido = contenido;
    await reseña.save();

    res.json(reseña);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const eliminada = await Review.findByIdAndDelete(req.params.id);
    if (!eliminada) return res.status(404).json({ message: "No encontrada" });

    res.json({ message: "Reseña eliminada" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
