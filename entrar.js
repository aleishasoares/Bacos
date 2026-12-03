document.querySelector("form").addEventListener("submit", function (e) {
  const nome = document.getElementById("nome").value;
  alert("Olá, " + nome + "! Seja bem-vindo à Baccos!");
});

document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const destino = this.href;

        document.body.classList.add("saindo");

        setTimeout(() => {
            window.location.href = destino;
        }, 500);
    });
});