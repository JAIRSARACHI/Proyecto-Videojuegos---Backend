console.log("➡️ SEED INICIANDO...");
const mongoose = require("mongoose");
const Game = require("./models/Game"); 

const MONGO_URI = "mongodb+srv://jacobogarcesoquendo:aFJzVMGN3o7fA38A@cluster0.mqwbn.mongodb.net/Jair";

const games = [
  {
    title: "The Legend of Zelda: Breath of the Wild",
    genre: "Aventura",
    platform: "Nintendo Switch",
    coverUrl: "legend.jpg",
  },
  {
    title: "God of War: Ragnarok",
    genre: "Acción",
    platform: "PlayStation 5",
    coverUrl: "godofwar.jpg",
  },
  {
    title: "Red Dead Redemption 2",
    genre: "Acción",
    platform: "PC / Consolas",
    coverUrl: "reddean.jpg",
  },
  {
    title: "Elden Ring",
    genre: "RPG",
    platform: "PC / Consolas",
    coverUrl: "elden.jpg",
  },
  {
    title: "Super Mario Odyssey",
    genre: "Plataformas",
    platform: "Nintendo Switch",
    coverUrl: "mario.jpg",
  },
  {
    title: "Cyberpunk 2077",
    genre: "RPG",
    platform: "PC / Consolas",
    coverUrl: "cyberpunk2077.jpg",
  },
  {
    title: "Minecraft",
    genre: "Creativo",
    platform: "Multiplataforma",
    coverUrl: "minecraft.jpg",
  },
  {
    title: "FIFA 24",
    genre: "Deportes",
    platform: "Multiplataforma",
    coverUrl: "fifa24.jpg",
  },
  {
    title: "GTA V",
    genre: "Acción",
    platform: "Multiplataforma",
    coverUrl: "gta5.jpg",
  },
  {
    title: "The Witcher 3: Wild Hunt",
    genre: "RPG",
    platform: "PC / Consolas",
    coverUrl: "witcher.jpg",
  },
  {
    title: "Call of Duty: Ghosts",
    genre: "Battle Royale",
    platform: "Multiplataforma",
    coverUrl: "callofduty.jpg",
  },
  {
    title: "Fortnite",
    genre: "Battle Royale",
    platform: "Multiplataforma",
    coverUrl: "fortnite.jpg",
  },
  {
    title: "Assassin's Creed Valhalla",
    genre: "RPG / Acción",
    platform: "PC / Consolas",
    coverUrl: "creed.jpg",
  },
  {
    title: "Pes 6",
    genre: "Deportes",
    platform: "PC / PlayStation 2",
    coverUrl: "pes.jpg",
  },
  {
    title: "The Last of Us Part II",
    genre: "Acción",
    platform: "PlayStation 5",
    coverUrl: "thelast.jpg",
  },
  {
    title: "Sonic The Hedgehog 2",
    genre: "Plataformas",
    platform: "PC / Consolas",
    coverUrl: "sonic.jpg",
  },
  {
    title: "Hitman Contracts",
    genre: "Acción",
    platform: "Multiplataforma",
    coverUrl: "hitman.jpg",
  },
  {
    title: "Uncharted 4: A Thief's End",
    genre: "Acción",
    platform: "PC / Consolas",
    coverUrl: "uncharted.jpg",
  },
  {
    title: "GTA: Vice City",
    genre: "Acción",
    platform: "PC",
    coverUrl: "gtacity.jpg",
  },
  {
    title: "FIFA 26",
    genre: "Deportes",
    platform: "Multiplataforma",
    coverUrl: "fifa26.jpg",
  },
];

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ Conectado a MongoDB");
    await Game.deleteMany(); 
    await Game.insertMany(games);
    console.log("🎮 20 juegos insertados correctamente");
    mongoose.connection.close();
  })
  .catch((err) => console.error("❌ Error:", err));
