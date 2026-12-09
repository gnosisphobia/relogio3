function identificar_horas() {
  const mensagem = document.getElementById("mensagem");
  const imagem = document.getElementById("img");
  const corpo = document.body;

  const data = new Date();
  //const hora = data.getHours();
  hora = 18
  mensagem.innerHTML = `Agora são <strong>${hora}</strong> horas`;

  if (hora >= 0 && hora < 12) {
    imagem.src = "imagens/manha.jpg";
    corpo.style.background = "#e2cd9f";
  } else if (hora >= 12 && hora < 19) {
    imagem.src = "imagens/tarde.jpg";
    corpo.style.background = "#b9846f";
  } else {
    imagem.src = "imagens/noite.jpg";
    corpo.style.background = "#515154";
  }
} 