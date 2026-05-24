const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("senha");
const btnLogin = document.getElementById("btn-login");
const btnCadastro = document.getElementById("btn-cadastro");
const mensagem = document.getElementById("mensagem-login");

btnLogin.addEventListener("click", () => {
  const email = emailInput.value.trim();
  const senha = senhaInput.value.trim();

  if (email === "" || senha === "") {
    mensagem.textContent = "Preencha email e senha.";
    return;
  }

  fetch("../data/usuarios.json")
    .then(resposta => resposta.json())
    .then(usuarios => {
      const usuarioEncontrado = usuarios.find(usuario =>
        usuario.email === email && usuario.senha === senha
      );

      if (usuarioEncontrado) {
        sessionStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
        window.location.href = "../index.html";
      } else {
        mensagem.textContent = "Email ou senha incorretos.";
      }
    })
    .catch(() => {
      mensagem.textContent = "Erro ao carregar usuários de teste.";
    });
});

btnCadastro.addEventListener("click", () => {
  mensagem.textContent = "Cadastro indisponível na versão de testes.";
});