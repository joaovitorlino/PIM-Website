const usuarioAtual = JSON.parse(sessionStorage.getItem("usuarioLogado"));

const linksUsuario = document.querySelectorAll(".link-usuario");
const nomeUsuario = document.getElementById("nome-usuario");

if (usuarioAtual) {
  linksUsuario.forEach(link => {
    link.href = link.dataset.usuario;
  });

  if (nomeUsuario) {
    nomeUsuario.textContent = usuarioAtual.nome;
  }
} else {
  linksUsuario.forEach(link => {
    link.href = link.dataset.login;
  });

  if (nomeUsuario) {
    nomeUsuario.textContent = "";
  }
}