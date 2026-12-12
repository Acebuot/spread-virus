
const button = document.getElementById("start");
const canvas = document.getElementById("party");
const greeting = document.getElementById("greeting");
const ctx = canvas.getContext("2d");

const DITTO_URL =
  "https://media.tenor.com/UkshIJcvqR0AAAAm/kicau-mania-scuba-kicau.webp";

const music = new Audio(
  "https://basepic.com/YBjxW5Er/happy-burthday.mp3"
);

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
`;

const style = document.createElement("style");

style.textContent = `
  @keyframes dittoDance {
    from {
      transform: translate(-50%, -50%) rotate(-12deg) scale(0.95);
    }
    to {
      transform: translate(-50%, -55%) rotate(12deg) scale(1.05);
    }
  }
`;

document.head.appendChild(style);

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
    opacity: ${0.1 + Math.random() * 0.9};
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
  music.play().catch(error => {
  console.log("Music playback failed:", error);
});
  button.remove();

  canvas.style.display = "block";
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.zIndex = "0";

  greeting.style.display = "block";
  greeting.style.visibility = "visible";
  greeting.style.opacity = "1";
  greeting.style.zIndex = "3";

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  document.body.appendChild(ditto);
  
  setInterval(createHeart, 30);

  // Start with 12 flying Dittos
  for (let i = 0; i < 12; i++) {
    createFlyingDitto();
  }

  // Keep the same overall spawn rate
  setInterval(createFlyingDitto, 350);

  animateFlyingDittos();
  requestAnimationFrame(animateBackground);

  document.title = "Happy Birthday Sara!";
});


function createHeart() {
  const heart = document.createElement("img");
  
  heart.src = "https://png.pngtree.com/png-clipart/20210216/ourmid/pngtree-heart-8-bit-pixel-png-image_2896183.jpg";
  heart.className = "heart";

  heart.style.left = Math.random() * 90 + 5 + "vw";
  heart.style.width = (20 + Math.random() * 12) + "px";
  heart.style.height = "auto";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}
