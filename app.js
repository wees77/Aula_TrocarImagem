const quadro = document.querySelector(".quadro");
const input = document.querySelector("#img");
const btnTrocar = document.querySelector("#trocar-img");
const btnAuto = document.querySelector("#auto");

const imagens = ["Juventus.jpg", "Al Nassr.webp", "Real Madrid.jpg", "Manchester Utd.webp", "Portugal.jpg"];
let index = 0;
let intervalo = null;

// Função para mostrar imagem no quadro
function mostrarImagem(imagem) {
  quadro.style.backgroundImage = `url('imgs/${imagem}')`;
  quadro.innerHTML = ''; // Limpa mensagem de erro se houver
}

// Trocar imagem manualmente pelo nome digitado (sem extensão)
btnTrocar.addEventListener("click", () => {
  clearInterval(intervalo); // Para troca automática se estiver ligada
  const nomeDigitado = input.value.trim().toLowerCase();

  if (!nomeDigitado) {
    alert("Digite o nome da imagem");
    return;
  }

  const imagemEncontrada = imagens.find(img => img.toLowerCase().startsWith(nomeDigitado));

  if (imagemEncontrada) {
    mostrarImagem(imagemEncontrada);
  } else {
    quadro.innerHTML = '<p style="color:red; display:flex; justify-content: center; align-items: center; width: 100%; height: 90%; ">Imagem não encontrada</p>';
    quadro.style.backgroundImage = '';
  }

  input.value = '';
});

// Botão para iniciar/parar troca automática
btnAuto.addEventListener("click", () => {
  if (intervalo) {
    clearInterval(intervalo);
    intervalo = null;
    btnAuto.textContent = "Auto";
  } else {
    mostrarImagem(imagens[index]);
    intervalo = setInterval(() => {
      index = (index + 1) % imagens.length;
      mostrarImagem(imagens[index]);
    }, 2000);
    btnAuto.textContent = "Parar";
  }
});

// Mostrar a primeira imagem ao carregar a página
mostrarImagem(imagens[index]);