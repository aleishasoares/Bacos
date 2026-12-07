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


const quantidade = document.getElementById("quantidade");
const aumentar = document.getElementById("aumentar");
const diminuir = document.getElementById("diminuir");

let unidades = 1;

if (quantidade && aumentar && diminuir) {
    aumentar.addEventListener("click", function() {
        unidades++;
        quantidade.textContent = unidades;
    });

    diminuir.addEventListener("click", function() {
        if (unidades > 1) {
            unidades--;
            quantidade.textContent = unidades;
        }
    });
}

const comprar = document.getElementById("comprar");

if (comprar) {
    comprar.addEventListener("click", function() {
        const nomeProduto = document.querySelector(".informacoes h2").textContent;
        const precoTexto = document.querySelector(".preco strong").textContent;

        const preco = Number(
            precoTexto.replace(/[^\d,]/g, "").replace(",", ".")
        );

        const dadosCompra = {
            nome: nomeProduto,
            preco: preco,
            quantidade: unidades,
            imagem: new URL(
                imagemGrande.getAttribute("src"),
                window.location.href
            ).href
        };

        sessionStorage.setItem(
            "dadosCompra",
            JSON.stringify(dadosCompra)
        );

        window.location.href = "../finalizarcompra.html";
    });
}
