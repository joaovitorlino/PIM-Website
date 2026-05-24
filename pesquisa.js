const campoPesquisa = document.getElementById("campo-pesquisa");
const btnPesquisa = document.getElementById("btn-pesquisa");

function irParaPesquisa() {
  const texto = campoPesquisa.value.trim();

  if (texto !== "") {
    window.location.href = `compre.html?busca=${encodeURIComponent(texto)}`;
  } else {
    window.location.href = "compre.html";
  }
}

btnPesquisa.addEventListener("click", irParaPesquisa);

campoPesquisa.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    irParaPesquisa();
  }
});