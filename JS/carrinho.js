
const contadores = document.querySelectorAll(".contador");
function converterPreco(texto) {
    return Number(texto.replace("R$", "").replace(/\./g, "").replace(",", ".").trim());
}
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
function atualizarCarrinho() {
    const produtos = document.querySelectorAll("#tabela tr:not(#cabecalho)");
    let subtotal = 0;
    produtos.forEach(function(produto) {
        const precoTexto = produto.querySelector(".valor h4").textContent;
        const preco = converterPreco(precoTexto);
        const quantidade = Number(produto.querySelector(".numero").textContent);
        const totalProduto = preco * quantidade;
        produto.querySelector(".total h4").textContent = formatarPreco(totalProduto);
        subtotal += totalProduto;
    });
    const frete = 0;
    const total = subtotal + frete;
    const resumo = document.querySelectorAll("#form p");
    resumo[0].textContent = "Subtotal: " + formatarPreco(subtotal);
    resumo[1].textContent = "Frete: " + formatarPreco(frete);
    resumo[2].textContent = "Total: " + formatarPreco(total);
}
contadores.forEach(function(contador) {
    const quantidade = contador.querySelector(".numero");
    const aumentar = contador.querySelector(".aumentar");
    const diminuir = contador.querySelector(".diminuir");
    let unidades = Number(quantidade.textContent);
    aumentar.addEventListener("click", function() {
        unidades++;
        quantidade.textContent = unidades;
        atualizarCarrinho();
    });
    diminuir.addEventListener("click", function() {
        if (unidades > 1) {
            unidades--;
            quantidade.textContent = unidades;
            atualizarCarrinho();
        }
    });
});
atualizarCarrinho();

