const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const Game = require("./models/Game");


const app = express();
app.use(express.json());


app.use(express.json());
app.use(cors());


const MONGO_URI = "mongodb+srv://jacobogarcesoquendo:aFJzVMGN3o7fA38A@cluster0.mqwbn.mongodb.net/Jair";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error al conectar a MongoDB:", err));


const gamesRoutes = require("./routes/games");
const reviewsRoutes = require("./routes/reviews");


app.use("/api/games", gamesRoutes);
app.use("/api/reviews", reviewsRoutes);


app.get("/", (req, res) => {
  res.send("🚀 Servidor funcionando correctamente - Proyecto Videojuegos");
});



const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🌐 Servidor corriendo en http://localhost:${PORT}`));
