const button = document.getElementById("start");
const canvas = document.getElementById("party");
const greeting = document.getElementById("greeting");
const isPhone = window.matchMedia("(max-width: 600px)").matches;

const DITTO_URL =
  "https://media.tenor.com/UkshIJcvqR0AAAAm/kicau-mania-scuba-kicau.webp";

const HEART_URL = "./pinkheart.png";

//const music = new Audio(
  //"https://basepic.com/YBjxW5Er/happy-burthday.mp3"
//);

const music = new Audio("./happy burthday.mp3");

music.loop = true;
music.preload = "auto";
music.volume = 0.8;

const colors = [
  "#ff69b4",
  "#8a2be2",
  "#00bfff",
  "#ff4500",
  "#32cd32",
  "#ffd700"
];

// BIG DITTO

const ditto = document.createElement("img");

ditto.src = DITTO_URL;
ditto.alt = "Dancing Ditto";

ditto.style.cssText = `
  position: fixed;
  width: 260px;
  max-width: 65vw;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  object-fit: contain;
  z-index: 2;
  animation: dittoDance 0.5s infinite alternate ease-in-out;
  pointer-events: none;
`;

// FLYING DITTOS

const flyingDittos = [];

function createFlyingDitto() {
  const img = document.createElement("img");

  img.src = DITTO_URL;
  img.alt = "Flying Ditto";

  const size = 25 + Math.random() * 75;
  const fromLeft = Math.random() < 0.5;

  const startX = fromLeft
    ? -120
    : window.innerWidth + 120;

  img.style.cssText = `
    position: fixed;
    width: ${size}px;
    height: auto;
    left: ${startX}px;
    top: ${Math.random() * 90}vh;
    opacity: ${0.1 + Math.random() * 0.6};
    z-index: 1;
    pointer-events: none;
  `;

  document.body.appendChild(img);

  flyingDittos.push({
    element: img,
    x: startX,
    speed: (1 + Math.random() * 4) * (fromLeft ? 1 : -1)
  });
}

function animateFlyingDittos() {
  for (let i = flyingDittos.length - 1; i >= 0; i--) {
    const ditto = flyingDittos[i];

    ditto.x += ditto.speed;
    ditto.element.style.left = ditto.x + "px";

    if (
      (ditto.speed > 0 && ditto.x > window.innerWidth + 120) ||
      (ditto.speed < 0 && ditto.x < -120)
    ) {
      ditto.element.remove();
      flyingDittos.splice(i, 1);
    }
  }

  requestAnimationFrame(animateFlyingDittos);
}

// FLOATING PIXEL HEARTS

function createHeart() {
  const heart = document.createElement("img");

  heart.src = HEART_URL;
  heart.alt = "";
  heart.className = "heart";

  heart.style.left = Math.random() * 90 + 5 + "vw";
  heart.style.width = (18 + Math.random() * 14) + "px";
  heart.style.animationDuration = (6 + Math.random() * 3) + "s";

  document.body.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

// BACKGROUND ANIMATION

let lastColor = 0;

function animateBackground(timestamp) {
  if (timestamp - lastColor > 400) {
    canvas.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    lastColor = timestamp;
  }

  requestAnimationFrame(animateBackground);
}

// START EVERYTHING

button.addEventListener("click", () => {

  // Start music
  music.play().catch(error => {
    console.log("Music playback failed:", error);
  });

  button.remove();

  // Show background
  canvas.style.display = "block";

  // Show birthday message
  greeting.style.display = "block";

  // Add big Ditto
  document.body.appendChild(ditto);

  // Start with a few floating Dittos
  for (let i = 0; i < 18; i++) {
    createFlyingDitto();
    createHeart();
    createHeart()
  }

  // Add more Dittos periodically
  setInterval(createFlyingDitto, isPhone ? 200 : 100);

  // Add subtle floating hearts
  setInterval(createHeart, isPhone ? 120 : 40);

  // Start animations
  animateFlyingDittos();
  requestAnimationFrame(animateBackground);

  document.title = "Happy Birthday Sara!";
});
