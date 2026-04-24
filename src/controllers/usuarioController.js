const usuarioService = require("../services/usuarioService");

function validarUsuario(body) {
  const { nome, email } = body;
  if (!nome || !email) {
    return "Campos obrigatórios: nome, email.";
  }
  return null;
}

async function criar(req, res) {
  try {
    const erro = validarUsuario(req.body);
    if (erro) return res.status(400).json({ erro });

    const usuario = await usuarioService.criarUsuario(req.body);
    return res.status(201).json(usuario);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ erro: "Email já cadastrado." });
    }
    return res.status(500).json({ erro: "Erro ao criar usuário." });
  }
}

async function listar(_req, res) {
  try {
    const usuarios = await usuarioService.listarUsuarios();
    return res.json(usuarios);
  } catch (_error) {
    return res.status(500).json({ erro: "Erro ao listar usuários." });
  }
}

async function atualizar(req, res) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ erro: "ID inválido." });

    const erro = validarUsuario(req.body);
    if (erro) return res.status(400).json({ erro });

    const usuario = await usuarioService.atualizarUsuario(id, req.body);
    return res.json(usuario);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ erro: "Usuário não encontrado." });
    }
    if (error.code === "P2002") {
      return res.status(409).json({ erro: "Email já cadastrado." });
    }
    return res.status(500).json({ erro: "Erro ao atualizar usuário." });
  }
}

async function remover(req, res) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ erro: "ID inválido." });

    await usuarioService.removerUsuario(id);
    return res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ erro: "Usuário não encontrado." });
    }
    return res.status(500).json({ erro: "Erro ao remover usuário." });
  }
}

module.exports = {
  criar,
  listar,
  atualizar,
  remover,
};
