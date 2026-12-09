function identificar_horas() {
  const mensagem = document.getElementById("mensagem");
  const imagem = document.getElementById("img");

  const data = new Date();
  const hora = data.getHours();

  mensagem.innerHTML = `Agora são <strong>${hora}</strong> horas`;

  if (hora >= 0 && hora < 12) {
    imagem.src = "imagens/manha.jpg";
  } else if (hora >= 12 && hora < 19) {
    imagem.src = "imagens/tarde.jpg";
  } else {
    imagem.src = "imagens/noite.jpg";
  }
} ksdaskd

identificar_horas();
