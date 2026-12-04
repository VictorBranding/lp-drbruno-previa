(function () {

  var WHATSAPP_URL = "";
  var NUMERO = "5569999902142";
  var MENSAGEM = "Olá! Vim pela página do Método Longevida e gostaria de agendar uma consulta com o Dr. Bruno.";
  var link = WHATSAPP_URL || "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(MENSAGEM);

  window.dataLayer = window.dataLayer || [];
  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () {
      window.dataLayer.push({ event: "whatsapp_click", local: a.dataset.local || "" });
    });
  });

  var ano = document.querySelector(".js-ano");
  if (ano) ano.textContent = new Date().getFullYear();

  var secao = new URLSearchParams(location.search).get("secao");
  if (secao) {
    var alvo = document.getElementById(secao);
    if (alvo) alvo.scrollIntoView();
  }
})();
