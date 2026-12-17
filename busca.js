document.addEventListener("DOMContentLoaded", () => {
  // 1. FILTRO DE BUSCA EM TEMPO REAL
  const campoBusca = document.querySelector(".search-bar");
  const limparTexto = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  if (campoBusca) {
    campoBusca.addEventListener("input", () => {
      const termo = limparTexto(campoBusca.value);

      document.querySelectorAll(".card, .vehicle-card").forEach((card) => {
        card.style.display = limparTexto(card.innerText).includes(termo) ? "" : "none";
      });

      document.querySelectorAll("tbody tr").forEach((linha) => {
        linha.style.display = limparTexto(linha.innerText).includes(termo) ? "" : "none";
      });

      document.querySelectorAll(".summary-item").forEach((item) => {
        item.style.display = limparTexto(item.innerText).includes(termo) ? "" : "none";
      });
    });
  }

  // 2. ATUALIZA O NOME DA PESSOA LOGADA NO TOPO DE TODAS AS TELAS DO CLIENTE
  const dadosSalvos = localStorage.getItem("upmec_usuario_logado");
  if (dadosSalvos && !window.location.pathname.includes("admin")) {
    const usuario = JSON.parse(dadosSalvos);
    const primeiroNome = usuario.nome.split(" ")[0];

    const topoUsuario = document.querySelector(".topbar div strong");
    if (topoUsuario) {
      topoUsuario.innerText = usuario.nome;
    }

    const saudacao = document.querySelector("h1");
    if (saudacao && saudacao.innerText.startsWith("Olá,")) {
      saudacao.innerText = `Olá, ${primeiroNome}!`;
    }
  }
});
