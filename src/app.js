const express = require("express");
const path = require("path");
const usuarioRoutes = require("./routes/usuarioRoutes");
const problemaRoutes = require("./routes/problemaRoutes");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/usuarios", usuarioRoutes);
app.use("/problemas", problemaRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: `Rota ${req.method} ${req.originalUrl} não encontrada.` });
});

module.exports = app;
