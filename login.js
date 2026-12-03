document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  alert("Olá, " + nome + "! Seja bem-vindo à Baccos!");
});

