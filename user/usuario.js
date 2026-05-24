const usuario = JSON.parse(sessionStorage.getItem("usuarioLogado"));
const dadosUsuario = document.getElementById("dados-usuario");
const listaCompras = document.getElementById("lista-compras");

if (!usuario) {
  window.location.href = "login.html";
} else {
  dadosUsuario.innerHTML = `
    <strong>Nome:</strong> ${usuario.nome}<br>
    <strong>Email:</strong> ${usuario.email}
  `;
}

const compras = [
  {
    nome: "Ração Premier Formula de Cordeiro para Cães Adultos",
    preco: "R$ 89,90",
    imagem: "../img/prod_img/id1.png",
    status: "Entregue"
  },
  {
    nome: "Ração Seca Gran Plus Salmão para Gatos Adultos",
    preco: "R$ 39,90",
    imagem: "../img/prod_img/id3.png",
    status: "Em transporte"
  }
];

listaCompras.innerHTML = "";

compras.forEach(produto => {
  listaCompras.innerHTML += `
    <div class="compra-item">
      <img src="${produto.imagem}" alt="${produto.nome}">

      <div class="compra-info">
        <h3>${produto.nome}</h3>
        <p>${produto.preco}</p>
        <span>${produto.status}</span>
      </div>
    </div>
  `;
});

function sair() {
  sessionStorage.removeItem("usuarioLogado");
  window.location.href = "login.html";
}