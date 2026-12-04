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


document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const sobrenome = document.getElementById("sobrenome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const genero = document.querySelector('input[name="grupo"]:checked')?.value || "Não informado";
    const data = document.getElementById("data").value;

    localStorage.setItem("nomeUsuario", nome);
    localStorage.setItem("sobrenomeUsuario", sobrenome);
    localStorage.setItem("emailUsuario", email);
    localStorage.setItem("telefoneUsuario", telefone);
    localStorage.setItem("generoUsuario", genero);
    localStorage.setItem("dataUsuario", data);

    window.location.href = "perfil.html";
});
