const parametrosProduto = new URLSearchParams(window.location.search);
const idProduto = Number(parametrosProduto.get("id"));

const produto = produtos.find(item => item.id === idProduto);

if (!produto) {
  document.querySelector(".produto-detalhe").innerHTML = `
    <h1>Produto não encontrado.</h1>
  `;
} else {
  document.getElementById("produto-imagem-1").src = produto.imagem;
  document.getElementById("produto-imagem-1").alt = produto.nome;

  document.getElementById("produto-nome").textContent = produto.nome;
  document.getElementById("produto-preco").textContent = produto.preco;

  document.getElementById("btn-add-carrinho").addEventListener("click", () => {
    adicionarCarrinho(produto.id);
  });
}