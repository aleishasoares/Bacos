document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  alert("Olá, " + nome + "! Seja bem-vindo à Baccos!");
});

document.getElementById("entrar").addEventListener("click",function()
{
  const nome = document.getElementById("nome").value;
  localStorage.setItem("nomeUsuario", nome);
  window.location.href="perfil.html"
})
