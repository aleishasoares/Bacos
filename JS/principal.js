<<<<<<< HEAD
﻿let slideAtual = 0;
=======
let slideAtual = 0;
>>>>>>> de4d2ad889ed95306c799d77bfb1e5de0910356c

function mudarSlide(direcao) {
  const slides = document.getElementById('slides');
  const totalSlides = slides.children.length;

  slideAtual = (slideAtual + direcao + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${slideAtual * 50}%)`;
}

<<<<<<< HEAD
=======

>>>>>>> de4d2ad889ed95306c799d77bfb1e5de0910356c
