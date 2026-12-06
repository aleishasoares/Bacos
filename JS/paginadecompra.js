// Zoom nas miniaturas
const imagemGrande = document.querySelector(".imagem-principal img");
const imagemPequena = document.querySelector(".miniatura img");

if (imagemGrande && imagemPequena) {

    const zoom = 2;

    imagemGrande.addEventListener("mouseenter", function() {
        imagemPequena.style.transform = `scale(${zoom})`;
    });

    imagemGrande.addEventListener("mousemove", function(event) {

        const retangulo = imagemGrande.getBoundingClientRect();

        const x = event.clientX - retangulo.left;
        const y = event.clientY - retangulo.top;

        const posicaoX = (x / retangulo.width) * 100;
        const posicaoY = (y / retangulo.height) * 100;

        imagemPequena.style.transformOrigin =
            `${posicaoX}% ${posicaoY}%`;
    });

    imagemGrande.addEventListener("mouseleave", function() {
        imagemPequena.style.transform = "scale(1)";
        imagemPequena.style.transformOrigin = "center";
    });

}

// Contador de unidades

const quantidade = document.getElementById("quantidade");
const aumentar = document.getElementById("aumentar");
const diminuir = document.getElementById("diminuir");

if (quantidade && aumentar && diminuir) {

    let unidades = 1;

    // Aumenta a quantidade
    aumentar.addEventListener("click", function() {
        unidades++;
        quantidade.textContent = unidades;
    });

    // Diminui a quantidade
    diminuir.addEventListener("click", function() {

        if (unidades > 1) {
            unidades--;
            quantidade.textContent = unidades;
        }

    });

}