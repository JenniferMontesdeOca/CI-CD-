const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("🚀 App Node.js optimizada corriendo en Docker");
});

// Ruta de prueba
app.get("/api/saludo", (req, res) => {
  res.json({
    mensaje: "Hola desde la API",
    status: "ok"
  });
});

// Ruta POST de ejemplo
app.post("/api/data", (req, res) => {
  const data = req.body;

  res.json({
    recibido: data,
    mensaje: "Datos recibidos correctamente"
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});