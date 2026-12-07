const contadores = document.querySelectorAll(".contador");

contadores.forEach(function(contador) {
    const quantidade = contador.querySelector(".numero");
    const aumentar = contador.querySelector(".aumentar");
    const diminuir = contador.querySelector(".diminuir");

    let unidades = 1;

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

});