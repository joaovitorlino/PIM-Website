const produtos = [
  {
    id: 1,
    nome: "Ração Premier Formula para Cães Adultos",
    preco: "R$ 89,90",
    imagem: "img/prod_img/id1.png"
  },
  {
    id: 2,
    nome: "Brinquedo Mordedor",
    preco: "R$ 24,90",
    imagem: "img/prod_img/id2.png"
  },
  {
    id: 3,
    nome: "Coleira Ajustável",
    preco: "R$ 39,90",
    imagem: "img/prod_img/id3.png"
  }
];

const lista = document.getElementById("lista-produtos");

produtos.forEach(produto => {
  lista.innerHTML += `
    <a href="produto.html?id=${produto.id}" class="card-produto">
      <div class="area-imagem">
        <img src="${produto.imagem}" alt="${produto.nome}">
      </div>

      <div class="info-produto">
        <p>${produto.nome}</p>
        <p>À vista por:</p>
        <strong>${produto.preco}</strong>
      </div>
    </a>
  `;
});