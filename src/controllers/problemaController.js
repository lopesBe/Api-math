const problemaService = require("../services/problemaService");
const { TIPOS_VALIDOS } = require("../services/mathService");

function validarProblema(body) {
  const { titulo, tipo, expressao, usuarioId } = body;
  if (!titulo || !tipo || !expressao || !usuarioId) {
    return "Campos obrigatórios: titulo, tipo, expressao, usuarioId.";
  }
  if (!TIPOS_VALIDOS.includes(tipo)) {
    return `Tipo inválido. Use: ${TIPOS_VALIDOS.join(", ")}`;
  }
  return null;
}

async function criar(req, res) {
  try {
    const erro = validarProblema(req.body);
    if (erro) return res.status(400).json({ erro });

    const problema = await problemaService.criarProblema({
      ...req.body,
      usuarioId: Number(req.body.usuarioId),
    });
    return res.status(201).json(problema);
  } catch (error) {
    if (error.code === "P2003") {
      return res.status(400).json({ erro: "usuarioId inválido." });
    }
    return res.status(400).json({ erro: error.message || "Erro ao criar problema." });
  }
}

async function listar(_req, res) {
  try {
    const problemas = await problemaService.listarProblemas();
    return res.json(problemas);
  } catch (_error) {
    return res.status(500).json({ erro: "Erro ao listar problemas." });
  }
}

async function buscarPorId(req, res) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ erro: "ID inválido." });

    const problema = await problemaService.buscarProblemaPorId(id);
    if (!problema) return res.status(404).json({ erro: "Problema não encontrado." });

    return res.json(problema);
  } catch (_error) {
    return res.status(500).json({ erro: "Erro ao buscar problema." });
  }
}

async function atualizar(req, res) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ erro: "ID inválido." });

    const erro = validarProblema(req.body);
    if (erro) return res.status(400).json({ erro });

    const problema = await problemaService.atualizarProblema(id, {
      ...req.body,
      usuarioId: Number(req.body.usuarioId),
    });
    return res.json(problema);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ erro: "Problema não encontrado." });
    }
    if (error.code === "P2003") {
      return res.status(400).json({ erro: "usuarioId inválido." });
    }
    return res.status(400).json({ erro: error.message || "Erro ao atualizar problema." });
  }
}

async function remover(req, res) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ erro: "ID inválido." });

    await problemaService.removerProblema(id);
    return res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ erro: "Problema não encontrado." });
    }
    return res.status(500).json({ erro: "Erro ao remover problema." });
  }
}

module.exports = {
  criar,
  listar,
  buscarPorId,
  atualizar,
  remover,
};
