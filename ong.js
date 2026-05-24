const ongs = [
  {
    nome: "Ramos",
    idade: "2 anos",
    contato: "(16) 99999-9999",
    imagem: "img/ong/id1.png"
  },
  {
    nome: "Mel",
    idade: "1 ano",
    contato: "(16) 98888-8888",
    imagem: "img/ong/id2.png"
  },
  {
    nome: "Bob",
    idade: "3 anos",
    contato: "(16) 97777-7777",
    imagem: "img/ong/id3.png"
  }
];

const listaOngs = document.getElementById("lista-ongs");

ongs.forEach(ong => {
  listaOngs.innerHTML += `
    <div class="card-ong">
      <div class="area-imagem-ong">
        <img src="${ong.imagem}" alt="${ong.nome}">
      </div>

      <div class="info-ong">
        <p>${ong.nome}</p>
        <span>${ong.idade}</span>
        <strong>${ong.contato}</strong>
      </div>
    </div>
  `;
});