const usuario = JSON.parse(sessionStorage.getItem("usuarioLogado"));

if (!usuario) {
  alert("Você precisa estar logado para acessar o carrinho.");
  window.location.href = "login.html";
}

const listaCarrinho = document.getElementById("lista-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");

let carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];

function converterPreco(preco) {
  return Number(
    preco.replace("R$", "").replace(".", "").replace(",", ".").trim()
  );
}

function mostrarCarrinho() {
  listaCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    totalCarrinho.textContent = "Total: R$ 0,00";
    return;
  }

  let total = 0;

  carrinho.forEach((produto, index) => {
    total += converterPreco(produto.preco);

    listaCarrinho.innerHTML += `
      <div class="item-carrinho">
        <img src="../${produto.imagem}" alt="${produto.nome}">

        <div class="item-info">
          <h3>${produto.nome}</h3>
          <strong>${produto.preco}</strong>
        </div>

        <button onclick="removerItem(${index})">Remover</button>
      </div>
    `;
  });

  totalCarrinho.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
}

function removerItem(index) {
  carrinho.splice(index, 1);
  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));
  mostrarCarrinho();
}

mostrarCarrinho();