const produtos = [
  {
    id: 1,
    nome: "Ração Premier Formula de Cordeiro para Cães Adultos",
    preco: "R$ 89,90",
    categoria: "cães",
    imagem: "img/prod_img/id1.png"
  },
  {
    id: 2,
    nome: "Ração Seca Gran Plus Frango para Cães Adultos",
    preco: "R$ 24,90",
    categoria: "cães",
    imagem: "img/prod_img/id2.png"
  },
  {
    id: 3,
    nome: "Ração Seca Gran Plus Salmão para Gatos Adultos",
    preco: "R$ 39,90",
    categoria: "gatos",
    imagem: "img/prod_img/id3.png"
  },
  {
    id: 4,
    nome: "Casinha para cachorro",
    preco: "R$ 39,90",
    categoria: "acessórios",
    imagem: "img/prod_img/id4.png"
  },
  {
    id: 5,
    nome: "Brinquedo Mordedor",
    preco: "R$ 29,90",
    categoria: "brinquedos",
    imagem: "img/prod_img/id5.png"
  }
];

const lista = document.getElementById("lista-produtos");
const campoPesquisa = document.getElementById("campo-pesquisa");

function mostrarProdutos(listaProdutos) {
  if (!lista) return;

  lista.innerHTML = "";

  listaProdutos.forEach(produto => {
    lista.innerHTML += `
      <div class="card-produto">

        <a href="produto.html?id=${produto.id}">
          <div class="area-imagem">
            <img src="${produto.imagem}" alt="${produto.nome}">
          </div>

          <div class="info-produto">
            <p>${produto.nome}</p>
            <p>À vista por:</p>
            <strong>${produto.preco}</strong>
          </div>
        </a>

        <button class="btn-carrinho" onclick="adicionarCarrinho(${produto.id})">
          Adicionar ao carrinho
        </button>

      </div>
    `;
  });
}

function filtrarProdutos(texto) {
  const busca = texto.toLowerCase();

  const resultado = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(busca) ||
    produto.categoria.toLowerCase().includes(busca)
  );

  mostrarProdutos(resultado);
}

const parametros = new URLSearchParams(window.location.search);
const buscaURL = parametros.get("busca");

if (buscaURL) {
  campoPesquisa.value = buscaURL;
  filtrarProdutos(buscaURL);
} else {
  mostrarProdutos(produtos);
}

campoPesquisa.addEventListener("input", () => {
  filtrarProdutos(campoPesquisa.value);
});

function adicionarCarrinho(id) {
  const usuario = JSON.parse(sessionStorage.getItem("usuarioLogado"));

  if (!usuario) {
    alert("Faça login para adicionar produtos ao carrinho.");
    window.location.href = "user/login.html";
    return;
  }

  let carrinho = JSON.parse(sessionStorage.getItem("carrinho")) || [];

  const produto = produtos.find(item => item.id === id);

  carrinho.push(produto);

  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));

  alert("Produto adicionado ao carrinho!");
}