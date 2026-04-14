/*let ii = 0;

function typeWriter() {
  if (ii < text.length) {

    document.getElementById("poem").innerHTML +=
      text.charAt(ii) === "\n" ? "<br>" : text.charAt(ii);

    ii++;

    // slower at emotional points
    let delay = (text[ii] === "." || text[ii] === "\n") ? 120 : 40;

    setTimeout(typeWriter, delay);
  }
}

const blossomContainer = document.getElementById("blossoms");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 3 + Math.random() * 5 + "s";
  petal.style.opacity = Math.random();

  blossomContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 8000);
}

setInterval(createPetal, 300);*/

// ─── POEM TEXT ───────────────────────────────────────────
const text = `Thou residest in mine inner sphere,
A hush that steadies all I am;
Within thine eyes, I find time clear—
The verses none but thee may frame.

The fragile light of restless nights
Doth bend toward thy absent side;
Yet still I question, by what rights
I dare to hold thee close in mind.`;

// ─── STATE ───────────────────────────────────────────────
let i = 0;
let started = false;

// ─── AUDIO ───────────────────────────────────────────────
function startRain() {
  const rain = document.getElementById("rainAudio");
  if (!rain) return;

  rain.volume = 0;
  rain.play().catch(() => console.log("Audio blocked — waiting for interaction"));

  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 0.4) {
      vol += 0.02;
      rain.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 100);
}

// ─── TYPEWRITER ───────────────────────────────────────────
function typeWriter() {
  if (i < text.length) {
    document.getElementById("poem").innerHTML +=
      text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
    i++;
    let delay = (text[i] === "." || text[i] === "\n") ? 120 : 40;
    setTimeout(typeWriter, delay);
  }
}

// ─── PETALS ───────────────────────────────────────────────
function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 3 + Math.random() * 5 + "s";
  petal.style.opacity = Math.random();
  document.getElementById("blossoms").appendChild(petal);
  setTimeout(() => petal.remove(), 8000);
}
setInterval(createPetal, 300);

// ─── START EVERYTHING ─────────────────────────────────────
function startExperience() {
  if (started) return;
  started = true;

  const intro = document.getElementById("intro");
  intro.style.opacity = "0";
  intro.style.pointerEvents = "none"; // disable clicks during fade

  setTimeout(() => intro.remove(), 1800);

  startRain();
  typeWriter();
}

document.getElementById("intro").addEventListener("click", startExperience);

function playMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0;
  music.play();

  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 0.9) {
      vol += 0.04;
      music.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 200);
}