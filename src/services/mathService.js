const TIPOS_VALIDOS = ["equacao", "derivada", "integral", "regra_de_tres"];

function normalizarExpressao(valor) {
  return String(valor || "").trim().toLowerCase();
}

function resolverEquacaoSegundoGrau(expressao) {
  const limpa = normalizarExpressao(expressao).replace(/\s+/g, "");
  const partes = limpa.split(",");

  if (partes.length !== 3) {
    throw new Error('Para "equacao", use o formato: a,b,c');
  }

  const [a, b, c] = partes.map(Number);
  if ([a, b, c].some(Number.isNaN)) {
    throw new Error('Coeficientes inválidos em "equacao".');
  }
  if (a === 0) {
    throw new Error('Em "equacao", o coeficiente "a" não pode ser 0.');
  }

  const delta = b ** 2 - 4 * a * c;
  if (delta < 0) {
    return "Sem raízes reais";
  }

  const x1 = (-b + Math.sqrt(delta)) / (2 * a);
  const x2 = (-b - Math.sqrt(delta)) / (2 * a);
  return `x1=${x1}; x2=${x2}`;
}

function derivarTermo(expressao) {
  const limpa = normalizarExpressao(expressao).replace(/\s+/g, "");
  const match = limpa.match(/^([+-]?\d*)x(?:\^([+-]?\d+))?$/);

  if (!match) {
    throw new Error('Para "derivada", use algo como: 3x^2, x^3, -2x');
  }

  let coef = match[1];
  const expoenteTexto = match[2];

  if (coef === "" || coef === "+") coef = "1";
  if (coef === "-") coef = "-1";

  const c = Number(coef);
  const n = expoenteTexto ? Number(expoenteTexto) : 1;

  if (Number.isNaN(c) || Number.isNaN(n)) {
    throw new Error("Expressão inválida para derivada.");
  }

  const novoCoef = c * n;
  const novoExp = n - 1;

  if (novoExp < 0) return "0";
  if (novoExp === 0) return String(novoCoef);
  if (novoExp === 1) return `${novoCoef}x`;
  return `${novoCoef}x^${novoExp}`;
}

function calcularRegraDeTres(expressao) {
  const limpa = normalizarExpressao(expressao).replace(/\s+/g, "");
  const partes = limpa.split(",");

  if (partes.length !== 3) {
    throw new Error('Para "regra_de_tres", use o formato: a,b,c');
  }

  const [a, b, c] = partes.map(Number);
  if ([a, b, c].some(Number.isNaN)) {
    throw new Error('Valores inválidos em "regra_de_tres".');
  }
  if (a === 0) {
    throw new Error('Em "regra_de_tres", "a" não pode ser 0.');
  }

  const x = (b * c) / a;
  return String(x);
}

function calcularResultado(tipo, expressao) {
  if (!TIPOS_VALIDOS.includes(tipo)) {
    throw new Error(`Tipo inválido. Use: ${TIPOS_VALIDOS.join(", ")}`);
  }

  switch (tipo) {
    case "equacao":
      return resolverEquacaoSegundoGrau(expressao);
    case "derivada":
      return derivarTermo(expressao);
    case "regra_de_tres":
      return calcularRegraDeTres(expressao);
    case "integral":
      return "Não implementado automaticamente";
    default:
      throw new Error("Tipo não suportado.");
  }
}

module.exports = {
  TIPOS_VALIDOS,
  calcularResultado,
};
