const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Rescate = require("./models/Rescate");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB correctamente"))
  .catch((err) => console.error("Error al conectar a MongoDB:", err));

// --- RUTAS DE LA API ---

// 1. Obtener todos los rescates (GET)
app.get("/api/rescates", async (req, res) => {
  try {
    const rescates = await Rescate.find().sort({ fecha: -1 });
    res.json(rescates);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener rescates", error });
  }
});

// 2. Registrar un nuevo rescate (POST)
app.post("/api/rescates", async (req, res) => {
  try {
    const nuevoRescate = new Rescate(req.body);
    const rescateGuardado = await nuevoRescate.save();
    res.status(201).json(rescateGuardado);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al guardar el rescate", error });
  }
});

// 3. Actualizar un rescate o su estado (PUT)
app.put("/api/rescates/:id", async (req, res) => {
  try {
    const rescateActualizado = await Rescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    res.json(rescateActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar el rescate", error });
  }
});

// 4. Eliminar un rescate (DELETE)
app.delete("/api/rescates/:id", async (req, res) => {
  try {
    await Rescate.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Rescate eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el rescate", error });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
