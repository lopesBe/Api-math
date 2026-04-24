const prisma = require("../prisma/client");
const { calcularResultado } = require("./mathService");

async function criarProblema(data) {
  const resultado = calcularResultado(data.tipo, data.expressao);

  return prisma.problema.create({
    data: {
      ...data,
      resultado,
    },
  });
}

async function listarProblemas() {
  return prisma.problema.findMany({
    include: {
      usuario: true,
    },
    orderBy: { id: "asc" },
  });
}

async function buscarProblemaPorId(id) {
  return prisma.problema.findUnique({
    where: { id },
    include: {
      usuario: true,
    },
  });
}

async function atualizarProblema(id, data) {
  const resultado = calcularResultado(data.tipo, data.expressao);

  return prisma.problema.update({
    where: { id },
    data: {
      ...data,
      resultado,
    },
  });
}

async function removerProblema(id) {
  return prisma.problema.delete({
    where: { id },
  });
}

module.exports = {
  criarProblema,
  listarProblemas,
  buscarProblemaPorId,
  atualizarProblema,
  removerProblema,
};
