
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;

    alert("Olá, " + nome + "! Seja bem-vindo à Baccos!");

    localStorage.setItem("nomeUsuario", nome);

    window.location.href = "perfil.html";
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

const radios = document.querySelectorAll('#marcadores input');
const marcador = document.querySelector('.indicador');

let primeiroClique = true;

radios.forEach(radio => {
    radio.addEventListener('change', () => {
        const label = document.querySelector(`label[for="${radio.id}"]`);

        if (!label || !marcador) return;

        if (primeiroClique) {
            marcador.classList.remove('animar');
            primeiroClique = false;
        } else {
            marcador.classList.add('animar');
        }

        marcador.style.width = label.offsetWidth + 'px';
        marcador.style.transform = `translateX(${label.offsetLeft}px)`;
    });
});


