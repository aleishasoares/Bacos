const nome = localStorage.getItem("nomeUsuario");

if (nome) {
    document.querySelectorAll(".nome").forEach(elemento => {
        elemento.textContent = nome;
    });
}
