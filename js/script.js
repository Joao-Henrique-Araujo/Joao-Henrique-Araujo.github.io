// Script do portfólio

// 1) Menu responsivo (celular)
var botao = document.querySelector(".menu-btn");
var menu = document.getElementById("menu");

if (botao && menu) {
  botao.addEventListener("click", function () {
    // abre ou fecha o menu
    var aberto = menu.classList.toggle("open");
    botao.setAttribute("aria-expanded", aberto);
  });
}

// 2) Ano atual no rodapé
var ano = document.getElementById("ano");

if (ano) {
  ano.textContent = new Date().getFullYear();
}

// 3) Filtro de projetos por categoria
var filtros = document.querySelectorAll("[data-filter]");
var projetos = document.querySelectorAll("[data-tech]");

filtros.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var tipo = btn.getAttribute("data-filter");

    // marca só o botão que foi clicado
    filtros.forEach(function (b) {
      b.setAttribute("aria-pressed", b === btn);
    });

    // mostra ou esconde cada projeto
    projetos.forEach(function (item) {
      item.hidden = tipo !== "todos" && item.getAttribute("data-tech") !== tipo;
    });
  });
});
