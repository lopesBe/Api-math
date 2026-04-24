const express = require("express");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function calcularEquacao2(expressao) {
  const partes = String(expressao)
    .split(",")
    .map((item) => Number(item.trim()));

  if (partes.length !== 3 || partes.some((n) => Number.isNaN(n))) {
    throw new Error('Expressão inválida para "equacao2". Use: "a,b,c".');
  }

  const [a, b, c] = partes;
  if (a === 0) {
    throw new Error('Para "equacao2", o valor de "a" não pode ser 0.');
  }

  const delta = b * b - 4 * a * c;
  if (delta < 0) {
    return "Sem raízes reais";
  }

  const x1 = (-b + Math.sqrt(delta)) / (2 * a);
  const x2 = (-b - Math.sqrt(delta)) / (2 * a);
  return `x1 = ${x1}, x2 = ${x2}`;
}

function calcularDerivada(expressao) {
  const limpa = String(expressao).replace(/\s+/g, "");
  const match = limpa.match(/^([+-]?\d*)x\^([+-]?\d+)$/);

  if (!match) {
    throw new Error('Expressão inválida para "derivada". Ex: "3x^2".');
  }

  let coefTexto = match[1];
  const expoente = Number(match[2]);

  if (coefTexto === "" || coefTexto === "+") coefTexto = "1";
  if (coefTexto === "-") coefTexto = "-1";

  const coef = Number(coefTexto);
  if (Number.isNaN(coef) || Number.isNaN(expoente)) {
    throw new Error('Expressão inválida para "derivada".');
  }

  const novoCoef = coef * expoente;
  const novoExp = expoente - 1;

  if (novoExp === 0) return String(novoCoef);
  if (novoExp === 1) return `${novoCoef}x`;
  return `${novoCoef}x^${novoExp}`;
}

function calcularRegra3(expressao) {
  const partes = String(expressao)
    .split(",")
    .map((item) => Number(item.trim()));

  if (partes.length !== 3 || partes.some((n) => Number.isNaN(n))) {
    throw new Error('Expressão inválida para "regra3". Use: "a,b,c".');
  }

  const [a, b, c] = partes;
  if (a === 0) {
    throw new Error('Para "regra3", o primeiro valor não pode ser 0.');
  }

  return String((b * c) / a);
}

function calcularResultado(tipo, expressao) {
  if (tipo === "equacao2") return calcularEquacao2(expressao);
  if (tipo === "derivada") return calcularDerivada(expressao);
  if (tipo === "regra3") return calcularRegra3(expressao);
  throw new Error('Tipo inválido. Use: "equacao2", "derivada" ou "regra3".');
}

app.get("/", (_req, res) => {
  return res.json({ mensagem: "API rodando 🚀" });
});

app.post("/usuarios", async (req, res) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ erro: "Campos obrigatórios: nome e email." });
    }

    const usuario = await prisma.usuario.create({
      data: { nome, email },
    });

    return res.status(201).json(usuario);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao criar usuário.",
      detalhe: error.message,
    });
  }
});

app.get("/usuarios", async (_req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      orderBy: { id: "asc" },
    });

    return res.json(usuarios);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar usuários.",
      detalhe: error.message,
    });
  }
});

app.put("/usuarios/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nome, email } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    if (!nome || !email) {
      return res.status(400).json({ erro: "Campos obrigatórios: nome e email." });
    }

    const usuarioAtualizado = await prisma.usuario.update({
      where: { id },
      data: { nome, email },
    });

    return res.json(usuarioAtualizado);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao atualizar usuário.",
      detalhe: error.message,
    });
  }
});

app.delete("/usuarios/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const usuarioRemovido = await prisma.usuario.delete({
      where: { id },
    });

    return res.json({
      mensagem: "Usuário deletado com sucesso.",
      usuario: usuarioRemovido,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao deletar usuário.",
      detalhe: error.message,
    });
  }
});

app.post("/problemas", async (req, res) => {
  try {
    const { titulo, tipo, expressao, usuarioId } = req.body;

    if (!titulo || !tipo || !expressao || usuarioId === undefined || usuarioId === null) {
      return res.status(400).json({
        erro: "Campos obrigatórios: titulo, tipo, expressao e usuarioId.",
      });
    }

    const usuarioIdNumero = Number(usuarioId);
    if (Number.isNaN(usuarioIdNumero)) {
      return res.status(400).json({ erro: "usuarioId inválido." });
    }

    const resultado = calcularResultado(tipo, expressao);

    const problema = await prisma.problema.create({
      data: {
        titulo,
        tipo,
        expressao,
        resultado,
        usuarioId: usuarioIdNumero,
      },
    });

    return res.status(201).json(problema);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao criar problema.",
      detalhe: error.message,
    });
  }
});

app.get("/problemas", async (_req, res) => {
  try {
    const problemas = await prisma.problema.findMany({
      orderBy: { id: "asc" },
    });

    return res.json(problemas);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao listar problemas.",
      detalhe: error.message,
    });
  }
});

app.get("/problemas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const problema = await prisma.problema.findUnique({
      where: { id },
    });

    if (!problema) {
      return res.status(404).json({ erro: "Problema não encontrado." });
    }

    return res.json(problema);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao buscar problema.",
      detalhe: error.message,
    });
  }
});

app.put("/problemas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { titulo, tipo, expressao, usuarioId } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    if (!titulo || !tipo || !expressao || usuarioId === undefined || usuarioId === null) {
      return res.status(400).json({
        erro: "Campos obrigatórios: titulo, tipo, expressao e usuarioId.",
      });
    }

    const usuarioIdNumero = Number(usuarioId);
    if (Number.isNaN(usuarioIdNumero)) {
      return res.status(400).json({ erro: "usuarioId inválido." });
    }

    const resultado = calcularResultado(tipo, expressao);

    const problemaAtualizado = await prisma.problema.update({
      where: { id },
      data: {
        titulo,
        tipo,
        expressao,
        resultado,
        usuarioId: usuarioIdNumero,
      },
    });

    return res.json(problemaAtualizado);
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao atualizar problema.",
      detalhe: error.message,
    });
  }
});

app.delete("/problemas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ erro: "ID inválido." });
    }

    const problemaRemovido = await prisma.problema.delete({
      where: { id },
    });

    return res.json({
      mensagem: "Problema deletado com sucesso.",
      problema: problemaRemovido,
    });
  } catch (error) {
    return res.status(500).json({
      erro: "Erro ao deletar problema.",
      detalhe: error.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
