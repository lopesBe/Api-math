const prisma = require("../prisma/client");

async function criarUsuario(data) {
  return prisma.usuario.create({ data });
}

async function listarUsuarios() {
  return prisma.usuario.findMany({
    orderBy: { id: "asc" },
  });
}

async function atualizarUsuario(id, data) {
  return prisma.usuario.update({
    where: { id },
    data,
  });
}

async function removerUsuario(id) {
  return prisma.usuario.delete({
    where: { id },
  });
}

module.exports = {
  criarUsuario,
  listarUsuarios,
  atualizarUsuario,
  removerUsuario,
};
