document.addEventListener("DOMContentLoaded", () => {
  const campoBusca = document.querySelector(".search-bar");
  if (!campoBusca) return;

  // Função para remover acentos e facilitar a busca
  const limparTexto = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  campoBusca.addEventListener("input", () => {
    const termo = limparTexto(campoBusca.value);

    // 1. Filtra cartões (Início, Serviços, Veículos, Fila de Execução, Faturamento)
    document.querySelectorAll(".card, .vehicle-card").forEach((card) => {
      const texto = limparTexto(card.innerText);
      card.style.display = texto.includes(termo) ? "" : "none";
    });

    // 2. Filtra linhas de tabelas (Agendamentos, Clientes, Controle Geral)
    document.querySelectorAll("tbody tr").forEach((linha) => {
      const texto = limparTexto(linha.innerText);
      linha.style.display = texto.includes(termo) ? "" : "none";
    });

    // 3. Filtra itens de lista (Faturamento & Caixa, Orçamentos)
    document.querySelectorAll(".summary-item").forEach((item) => {
      const texto = limparTexto(item.innerText);
      item.style.display = texto.includes(termo) ? "" : "none";
    });
  });
});
