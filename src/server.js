const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  // Mensagem simples para facilitar o teste local
  console.log(`API rodando em http://localhost:${PORT}`);
});
