const API = "http://localhost:3000";

const formUsuario = document.getElementById("form-usuario");
const formProblema = document.getElementById("form-problema");
const botaoListar = document.getElementById("btn-listar");
const listaProblemas = document.getElementById("lista-problemas");

async function criarUsuario(event) {
  event.preventDefault();

  const payload = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
  };

  const resp = await fetch(`${API}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await resp.json().catch(() => ({}));
  alert(resp.ok ? `Usuário criado com ID ${data.id}` : data.erro || "Erro ao criar usuário.");
  if (resp.ok) formUsuario.reset();
}

async function criarProblema(event) {
  event.preventDefault();

  const payload = {
    titulo: document.getElementById("titulo").value,
    tipo: document.getElementById("tipo").value,
    expressao: document.getElementById("expressao").value,
    usuarioId: Number(document.getElementById("usuarioId").value),
  };

  const resp = await fetch(`${API}/problemas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await resp.json().catch(() => ({}));
  alert(resp.ok ? `Problema criado: resultado ${data.resultado}` : data.erro || "Erro ao criar problema.");
  if (resp.ok) {
    formProblema.reset();
    listarProblemas();
  }
}

async function listarProblemas() {
  const resp = await fetch(`${API}/problemas`);
  const data = await resp.json();

  listaProblemas.innerHTML = "";
  data.forEach((problema) => {
    const li = document.createElement("li");
    li.textContent = `${problema.id} | ${problema.titulo} | ${problema.tipo} | ${problema.expressao} = ${problema.resultado} (Usuário: ${problema.usuario?.nome || problema.usuarioId})`;
    listaProblemas.appendChild(li);
  });
}

formUsuario.addEventListener("submit", criarUsuario);
formProblema.addEventListener("submit", criarProblema);
botaoListar.addEventListener("click", listarProblemas);
