const dadosSalvos = sessionStorage.getItem("dadosCompra");

const nomeProduto = document.getElementById("nomeProduto");
const quantidadeProduto = document.getElementById("quantidadeProduto");
const precoUnitario = document.getElementById("precoUnitario");
const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");
const imagemProduto = document.getElementById("imagemProduto");

const finalizar = document.getElementById("finalizar");
const mensagem = document.getElementById("mensagem");

let dadosCompra = null;

if (dadosSalvos) {
    dadosCompra = JSON.parse(dadosSalvos);

    const valorTotal = dadosCompra.preco * dadosCompra.quantidade;

    nomeProduto.textContent = dadosCompra.nome;
    quantidadeProduto.textContent = dadosCompra.quantidade;

    precoUnitario.textContent = dadosCompra.preco.toLocaleString(
        "pt-BR",
        { style: "currency", currency: "BRL" }
    );

    subtotal.textContent = valorTotal.toLocaleString(
        "pt-BR",
        { style: "currency", currency: "BRL" }
    );

    total.textContent = subtotal.textContent;

    if (dadosCompra.imagem) {
        imagemProduto.src = dadosCompra.imagem;
    } else {
        imagemProduto.style.display = "none";
    }

} else {
    nomeProduto.textContent = "Nenhum produto selecionado";
    quantidadeProduto.textContent = "0";
    finalizar.disabled = true;
    finalizar.textContent = "Pedido indisponível";

    mensagem.textContent =
        "Volte à página de um produto e selecione Comprar.";
}

finalizar.addEventListener("click", function() {

    if (!dadosCompra) {
        return;
    }

    const formaPagamento = document.querySelector(
        'input[name="pagamento"]:checked'
    ).value;

    mensagem.textContent =
        "Compra concluída! Forma de pagamento selecionada: " +
        formaPagamento + ". O pagamento foi realizado.";
});