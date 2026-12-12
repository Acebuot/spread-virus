
const button = document.getElementById("start");
const downloadBox = document.getElementById("downloadBox");
const canvas = document.getElementById("party");
const greeting = document.getElementById("greeting");

const ctx = canvas.getContext("2d");

const isPhone = window.matchMedia(
  "(max-width: 600px)"
).matches;

const DITTO_URL =
  "https://media.tenor.com/UkshIJcvqR0AAAAm/kicau-mania-scuba-kicau.webp";

const HEART_URL = "./pinkheart.png";

// MUSIC

const music = new Audio("./happy burthday.mp3");

music.loop = true;
music.preload = "auto";
music.volume = 0.8;

// BACKGROUND COLORS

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
    left: 0px;
    top: ${Math.random() * 90}vh;
    transform: translate3d(${startX}px, 0, 0);
    opacity: ${0.1 + Math.random() * 0.6};
    z-index: 1;
    pointer-events: none;
  `;

  document.body.appendChild(img);

  flyingDittos.push({
    element: img,
    x: startX,
    speed: (1 + Math.random() * 4) *
      (fromLeft ? 1 : -1)
  });
}

// MOVE FLYING DITTOS

function animateFlyingDittos() {

  for (let i = flyingDittos.length - 1; i >= 0; i--) {

    const ditto = flyingDittos[i];

    ditto.x += ditto.speed;

    ditto.element.style.transform = `translate3d(${ditto.x}px, 0, 0)`;

    if (
      (ditto.speed > 0 &&
        ditto.x > window.innerWidth + 120) ||

      (ditto.speed < 0 &&
        ditto.x < -120)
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

  heart.style.left =
    Math.random() * 90 + 5 + "vw";

  heart.style.width =
    (18 + Math.random() * 14) + "px";

  heart.style.animationDuration =
    (6 + Math.random() * 3) + "s";

  document.body.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

// BACKGROUND ANIMATION

let lastColor = 0;
let currentColor = -1;

function animateBackground(timestamp) {

  if (timestamp - lastColor > 400) {

    let nextColor;

    do {
      nextColor = Math.floor(
        Math.random() * colors.length
      );
    } while (nextColor === currentColor);

    currentColor = nextColor;

    canvas.style.background = colors[currentColor];

    lastColor = timestamp;
  }

  requestAnimationFrame(animateBackground);
}


// FULL SCREEN TEST
async function enterFullscreen() {
  console.log("Attempting fullscreen...");

  try {
    if (!document.fullscreenEnabled) {
      console.error("Fullscreen is not enabled in this browser.");
      return;
    }

    await document.documentElement.requestFullscreen();

    console.log("SUCCESS: Website is now fullscreen!");

  } catch (error) {
    console.error("FULLSCREEN FAILED:", error.name, error.message);
  }
}

// START EVERYTHING

button.addEventListener("click", () => {

  // ENTER FULLSCREEN
  enterFullscreen();
  
  // START MUSIC

  music.play().catch(error => {
    console.log("Music playback failed:", error);
  });

  // REMOVE ENTIRE DOWNLOAD BOX

  try {
  downloadBox.remove();

  if (!document.body.contains(downloadBox)) {
    console.log("SUCCESS: Download box was successfully removed from the DOM.");
  } else {
    console.error("FAILED: Download box still exists in the DOM.");
  }

} catch (error) {
  console.error("ERROR: Failed to remove download box:", error);
}

  // SHOW BACKGROUND

  canvas.style.display = "block";

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // SHOW GREETING

  greeting.style.display = "block";

  // ADD MAIN DITTO

  document.body.appendChild(ditto);

  // INITIAL DITTOS AND HEARTS

  for (let i = 0; i < 18; i++) {
    createFlyingDitto();
  }

  for (let i = 0; i < 36; i++) {
    createHeart();
  }

  // SPAWN INTERVALS

  setInterval(
    createFlyingDitto,
    isPhone ? 200 : 100
  );

  setInterval(
    createHeart,
    isPhone ? 120 : 40
  );

  // START ANIMATIONS

  animateFlyingDittos();

  requestAnimationFrame(animateBackground);

  document.title = "Happy Birthday Sara!";

});
