const reasons = [
  { numero: 1, texto: "Porque tu presencia vuelve suave hasta el día más ruidoso." },
  { numero: 2, texto: "Porque cuando sonríes, todo parece encontrar su lugar." },
  { numero: 3, texto: "Porque me miras como si el mundo pudiera descansar un momento." },
  { numero: 4, texto: "Porque haces que lo cotidiano se sienta como un secreto bonito." },
  { numero: 5, texto: "Porque tu forma de cuidar dice amor sin tener que explicarlo." },
  { numero: 6, texto: "Porque contigo el silencio no pesa; acompaña." },
  { numero: 7, texto: "Porque me inspiras a ser más paciente, más tierno y más valiente." },
  { numero: 8, texto: "Porque tu risa cambia la luz de cualquier habitación." },
  { numero: 9, texto: "Porque sabes quedarte cerca incluso en los días difíciles." },
  { numero: 10, texto: "Porque tienes una belleza tranquila, de esas que se recuerdan." },
  { numero: 11, texto: "Porque haces hogar en detalles pequeños." },
  { numero: 12, texto: "Porque contigo no necesito fingir nada." },
  { numero: 13, texto: "Porque escucharte hablar de lo que amas me encanta." },
  { numero: 14, texto: "Porque tu ternura aparece justo cuando más la necesito." },
  { numero: 15, texto: "Porque me haces sentir elegido de una manera muy bonita." },
  { numero: 16, texto: "Porque hasta tus gestos más simples se me quedan guardados." },
  { numero: 17, texto: "Porque tienes la rara magia de hacer que todo sea más humano." },
  { numero: 18, texto: "Porque contigo aprendí que el amor también puede ser calma." },
  { numero: 19, texto: "Porque tus abrazos arreglan cosas que las palabras no alcanzan." },
  { numero: 20, texto: "Porque me gusta la vida cuando la imagino contigo." },
  { numero: 21, texto: "Porque tu manera de existir hace más amable este mundo." },
  { numero: 22, texto: "Porque te emocionas con cosas que merecen ser miradas despacio." },
  { numero: 23, texto: "Porque haces que quiera cuidar mejor de todo lo que somos." },
  { numero: 24, texto: "Porque cada conversación contigo deja algo encendido en mí." },
  { numero: 25, texto: "Porque amas con una delicadeza que no se aprende en cualquier parte." },
  { numero: 26, texto: "Porque incluso cuando te extraño, me alegra tener a quien extrañar." },
  { numero: 27, texto: "Porque hay paz en tu voz y primavera en tu forma de llegar." },
  { numero: 28, texto: "Porque contigo las promesas se sienten posibles." },
  { numero: 29, texto: "Porque eres mi pensamiento favorito cuando el día empieza y cuando termina." },
  { numero: 30, texto: "Porque amarte se siente como encontrar un jardín donde antes había prisa." }
];

const garden = document.querySelector("#garden");
const discoveredCount = document.querySelector("#discoveredCount");
const totalCount = document.querySelector("#totalCount");
const reasonCard = document.querySelector("#reasonCard");
const reasonNumber = document.querySelector("#reasonNumber");
const reasonText = document.querySelector("#reasonText");
const closeCard = document.querySelector("#closeCard");
const petalLayer = document.querySelector("#petalLayer");
const finalMessage = document.querySelector("#finalMessage");

const discovered = new Set();
let activeFlower = null;
let petalsStarted = false;

const palette = [
  ["#cf768d", "#efadb9", "#d9a85d"],
  ["#d99482", "#f2c1ae", "#c89c58"],
  ["#b86f91", "#e5a9c7", "#d2a05d"],
  ["#e4a1a8", "#f6c8ca", "#c58c55"],
  ["#c886b3", "#e8b9d6", "#d7a964"],
  ["#de8f75", "#f2bca6", "#bd8c4a"],
  ["#d17c7f", "#f0b5b8", "#d6ad6a"]
];

totalCount.textContent = reasons.length;

// Mantiene las flores en los mismos lugares cada vez, con una distribución orgánica.
function seededRandom(seed) {
  const value = Math.sin(seed * 999.917) * 10000;
  return value - Math.floor(value);
}

function randomBetween(seed, min, max) {
  return min + seededRandom(seed) * (max - min);
}

// Construye todo el jardín desde el arreglo de razones.
function buildGarden() {
  reasons.forEach((reason, index) => {
    const flower = createFlower(reason, index);
    garden.appendChild(flower);
  });
}

function createFlower(reason, index) {
  const flower = document.createElement("button");
  const petalCount = Math.round(randomBetween(index + 13, 6, 11));
  const colorSet = palette[index % palette.length];
  const size = randomBetween(index + 29, 0.74, 1.28).toFixed(2);
  const position = getOrganicPosition(index);

  flower.className = "flower";
  flower.type = "button";
  flower.setAttribute("aria-label", `Abrir razón ${reason.numero}`);
  flower.style.setProperty("--x", `${position.x}%`);
  flower.style.setProperty("--y", `${position.y}%`);
  flower.style.setProperty("--z", String(Math.round(position.y * 10)));
  flower.style.setProperty("--flower-size", size);
  flower.style.setProperty("--stem-height", `${Math.round(randomBetween(index + 41, 58, 105))}px`);
  flower.style.setProperty("--tilt", `${randomBetween(index + 53, -10, 10).toFixed(1)}deg`);
  flower.style.setProperty("--wind-duration", `${randomBetween(index + 67, 5.8, 9.5).toFixed(2)}s`);
  flower.style.setProperty("--wind-delay", `${randomBetween(index + 71, -8, 0).toFixed(2)}s`);
  flower.style.setProperty("--petal-count", petalCount);
  flower.style.setProperty("--flower-color", colorSet[0]);
  flower.style.setProperty("--flower-color-soft", colorSet[1]);
  flower.style.setProperty("--center-color", colorSet[2]);

  flower.appendChild(createFlowerShape(petalCount));
  flower.addEventListener("click", () => openReason(flower, reason));
  return flower;
}

// Cada flor comparte estructura, pero recibe pétalos, color, tamaño y movimiento propios.
function createFlowerShape(petalCount) {
  const inner = document.createElement("span");
  const blossom = document.createElement("span");
  const stem = document.createElement("span");
  const heart = document.createElement("span");

  inner.className = "flower-inner";
  blossom.className = "blossom";
  stem.className = "stem";
  heart.className = "heart";

  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--i", index);
    blossom.appendChild(petal);
  }

  blossom.appendChild(heart);
  inner.append(stem, blossom);
  return inner;
}

function getOrganicPosition(index) {
  const rows = Math.max(4, Math.round(Math.sqrt(reasons.length)));
  const columns = Math.ceil(reasons.length / rows);
  const row = index % rows;
  const column = Math.floor(index / rows);
  const rowGap = 68 / Math.max(rows - 1, 1);
  const columnGap = 88 / columns;
  const rowOffset = row % 2 === 0 ? -2.4 : 2.4;
  const slowWave = Math.sin(index * 1.41) * 2.2;

  return {
    x: clamp(6 + columnGap * column + columnGap / 2 + rowOffset + slowWave + randomBetween(index + 5, -3.1, 3.1), 5, 95),
    y: clamp(7 + rowGap * row + randomBetween(index + 9, -3.6, 3.6) + Math.sin(column * 1.13) * 2.8, 7, 76)
  };
}

// Abre la tarjeta, marca la flor como descubierta y actualiza el progreso.
function openReason(flower, reason) {
  activeFlower = flower;
  flower.classList.add("is-blooming", "is-discovered");
  window.setTimeout(() => flower.classList.remove("is-blooming"), 650);

  if (!discovered.has(reason.numero)) {
    discovered.add(reason.numero);
    updateProgress();
  }

  reasonNumber.textContent = `🌸 Razón #${reason.numero}`;
  reasonText.textContent = reason.texto;
  positionCardAbove(flower);
  reasonCard.classList.add("is-visible");
  reasonCard.setAttribute("aria-hidden", "false");
}

function positionCardAbove(flower) {
  const flowerBox = flower.getBoundingClientRect();
  const cardWidth = Math.min(320, window.innerWidth - 32);
  const cardHeight = 172;
  const centerX = flowerBox.left + flowerBox.width / 2;
  const topY = flowerBox.top - cardHeight / 2 - 14;

  const x = clamp(centerX, cardWidth / 2 + 12, window.innerWidth - cardWidth / 2 - 12);
  const y = clamp(topY, cardHeight / 2 + 14, window.innerHeight - cardHeight / 2 - 18);

  reasonCard.style.left = `${x}px`;
  reasonCard.style.top = `${y}px`;
}

function closeReasonCard() {
  reasonCard.classList.remove("is-visible");
  reasonCard.setAttribute("aria-hidden", "true");
}

function updateProgress() {
  discoveredCount.textContent = discovered.size;

  if (discovered.size === reasons.length) {
    celebrateCompleteGarden();
  }
}

// Al completar el jardín, activa el mensaje central y una lluvia suave de pétalos.
function celebrateCompleteGarden() {
  garden.classList.add("all-discovered");
  finalMessage.classList.add("is-visible");
  finalMessage.setAttribute("aria-hidden", "false");

  if (!petalsStarted) {
    petalsStarted = true;
    createFallingPetals();
  }
}

function createFallingPetals() {
  const amount = 42;

  for (let index = 0; index < amount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.setProperty("--fall-x", `${randomBetween(index + 101, 0, 100).toFixed(2)}vw`);
    petal.style.setProperty("--fall-size", `${randomBetween(index + 113, 0.42, 0.86).toFixed(2)}rem`);
    petal.style.setProperty("--fall-drift", `${randomBetween(index + 127, -18, 18).toFixed(2)}vw`);
    petal.style.setProperty("--fall-rotate", `${Math.round(randomBetween(index + 131, 140, 620))}deg`);
    petal.style.setProperty("--fall-duration", `${randomBetween(index + 139, 14, 28).toFixed(2)}s`);
    petal.style.setProperty("--fall-delay", `${randomBetween(index + 149, -25, 8).toFixed(2)}s`);
    petalLayer.appendChild(petal);
  }
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

closeCard.addEventListener("click", closeReasonCard);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeReasonCard();
  }
});

window.addEventListener("resize", () => {
  if (activeFlower && reasonCard.classList.contains("is-visible")) {
    positionCardAbove(activeFlower);
  }
});

buildGarden();
