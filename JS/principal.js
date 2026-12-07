let slideAtual = 0;

function mudarSlide(direcao) {
  const slides = document.getElementById('slides');
  const totalSlides = slides.children.length;

  slideAtual = (slideAtual + direcao + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${slideAtual * 50}%)`;
}

let resposta = confirm("Nossa pagina é destinada para maiores de 18 anos. Você possui a idade necessária?");

if (resposta) {
    alert("Ótimo! Aproveite nossa página!");
} else {
   window.location.href = "https://soperj.com.br/alerta-ao-consumo-de-alcool-por-criancas-e-adolescentes/";
}

