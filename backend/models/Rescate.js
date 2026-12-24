const mongoose = require("mongoose");

const rescateSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
    },
    correo: {
      type: String,
      required: true,
    },
    tipo: {
      type: String,
      required: true,
    },
    fecha: {
      type: String,
      required: true,
    },
    descripcion: {
      type: String,
      required: true,
    },
    estado: {
      type: String,
      default: "En evaluación",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Rescate", rescateSchema);
