let slideAtual = 0;

// ========================= TÍTULOS =========================
const titulos = [
  "EVOLUÇÃO E ORIGEM",
  "IMPORTÂNCIA ECOLÓGICA",
  "CLASSIFICAÇÃO"
];

// ========================= TEXTOS =========================
const textos = [
  // Slide 1
  `Os animais surgiram nos oceanos há mais de 600 milhões de anos, 
a partir de organismos simples que foram evoluindo para formas mais complexas. 
Com o tempo, desenvolveram tecidos, órgãos, capacidade de locomoção e diferentes estratégias de sobrevivência. 
A evolução deu origem a todos os grupos atuais: invertebrados, peixes, anfíbios, répteis, aves e mamíferos.`,

  // Slide 2
  `Os animais desempenham funções essenciais para manter o equilíbrio dos ecossistemas. 
Cada grupo contribui de uma maneira diferente, e sem eles a natureza não funcionaria corretamente. 
Entre as principais importâncias ecológicas estão:`,

  // Slide 3
  `Os animais são classificados de acordo com características comuns, como presença de coluna vertebral, tipo de reprodução e estrutura corporal. 
Essa organização ajuda a entender melhor como cada espécie vive, se alimenta e se adapta ao ambiente. 
Entre as principais classificações estão vertebrados e invertebrados, além de grupos como mamíferos, aves, répteis, anfíbios e peixes.`
];

// ========================= IMAGENS =========================
const imagens = [
  "img/evolução.png",
  null, // Slide 2 usa cards, não imagem
  "img/classificação.png"
];

// ========================= CARDS DO SLIDE 2 =========================
// ➤ AQUI você coloca os textos de cada card (no <p> que eu deixei)
const cardsHTML = `
  <div class="col-md-4">
    <div class="card text-center shadow-sm p-2">
      <h5 class="fw-bold" style="color:#5A932A">Dispersão de sementes</h5>
      <p>Aves, mamíferos e insetos carregam sementes para outros locais, ajudando a espalhar espécies vegetais e manter a diversidade da vegetação.</p>
      <img src="img/passarinho.png" class="img-fluid mt-2">
    </div>
  </div>

  <div class="col-md-4">
    <div class="card text-center shadow-sm p-2">
      <h5 class="fw-bold" style="color:#5A932A">Polinização</h5>
      <p>Abelhas, borboletas, pássaros e alguns morcegos transferem pólen entre as flores, permitindo a reprodução de muitas plantas, incluindo alimentos importantes para os seres humanos.</p>
      <img src="img/abelha.png" class="img-fluid mt-2">
    </div>
  </div>

  <div class="col-md-4">
    <div class="card text-center shadow-sm p-2">
      <h5 class="fw-bold" style="color:#5A932A">Decomposição</h5>
      <p>Minhocas, besouros, larvas e crustáceos quebram restos orgânicos e transformam nutrientes no solo, permitindo que as plantas cresçam de forma saudável e contribuindo para o ecossistema.</p>
      <img src="img/minhoca.png" class="img-fluid mt-2">
    </div>
  </div>
`;

// ========================= FUNÇÕES =========================
function atualizarSlide() {
  const titulo = document.getElementById("titulo-carrossel");
  const texto = document.getElementById("texto-carrossel");
  const imagem = document.getElementById("imagem-carrossel");
  const cards = document.getElementById("cards-container");

  titulo.textContent = titulos[slideAtual];
  texto.innerHTML = textos[slideAtual];

  // Quando há imagem
  if (imagens[slideAtual] !== null) {
    imagem.style.display = "block";
    imagem.src = imagens[slideAtual];
    cards.classList.add("d-none");
  } 
  // Quando é slide de cards
  else {
    imagem.style.display = "none";
    cards.classList.remove("d-none");
    cards.innerHTML = cardsHTML;
  }
}

function avancarSlide() {
  slideAtual = (slideAtual + 1) % titulos.length;
  atualizarSlide();
}

function voltarSlide() {
  slideAtual = (slideAtual - 1 + titulos.length) % titulos.length;
  atualizarSlide();
}

// Inicializar
atualizarSlide();
