//JavaScript for Muse's Birthday Page *final*
// ── Visit Counter with Timestamp ──────────────────────
const visitKey = "muse_visits";
const visitLog = "muse_visit_log";

const isPoet = new URLSearchParams(window.location.search).get("poet");

if (!isPoet) {
  const count = parseInt(localStorage.getItem(visitKey) || "0") + 1;
  localStorage.setItem(visitKey, count);

  // Store date and time of each visit
  const log = JSON.parse(localStorage.getItem(visitLog) || "[]");
  log.push(new Date().toLocaleString());
  localStorage.setItem(visitLog, JSON.stringify(log));

  console.log(`She has opened this page ${count} time(s).`);
  console.log(`Visit log:`, log);
}

// ── Music starts on final page ────────────────────
  const music = document.getElementById("bgMusic");
  if (music) {
    music.volume = 0;
    music.play().catch(() => {
      document.addEventListener("touchstart", () => {
        music.play();
      }, { once: true });
    });

    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.9) { vol += 0.05; music.volume = vol; }
      else clearInterval(fade);
    }, 200);
  }

  // ── Crown fades in after 1s ───────────────────────
  setTimeout(() => {
    document.getElementById("crown").classList.add("visible");
  }, 1000);

  // ── Wish starts typing after 3s ───────────────────
  setTimeout(() => {
    typeWish();
  }, 3000);


// ── Your wish ──────────────────────────────────────────
// Write your birthday message here between the backticks
const wishText = `The world celebrates your birth today—
with noise, with light, with voices that reach you easily.

And I… stand somewhere quieter.

Close enough to know the way your presence lingers,
yet distant enough to never quite belong to it.

Strange, isn’t it?
How someone can feel like home,
and still remain a place one never truly lives in.

You already know what you are to me—
so I won’t try to reshape it into prettier words.
Some feelings are better left untouched,
just as they are.

But today, I will allow myself this much—
I am grateful that you exist
in the same lifetime as mine.

That somehow, amidst all the distances that remain,
there is still this… quiet thread between us.

I hope this year is gentle with you.
And even if I remain where I am—
somewhere between near and far—
my wishes will always find their way to you.

Happy Birthday.`;

// ── Stars ──────────────────────────────────────────────
function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 100 + "vw";
  star.style.bottom = Math.random() * 20 + "vh";
  star.style.animationDuration = 6 + Math.random() * 8 + "s";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.width = star.style.height = (2 + Math.random() * 3) + "px";
  document.getElementById("stars").appendChild(star);
  setTimeout(() => star.remove(), 14000);
}
setInterval(createStar, 400);

// ── Typewriter ─────────────────────────────────────────
let w = 0;

function typeWish() {
  const el = document.getElementById("wish");
  if (w < wishText.length) {
    const char = wishText.charAt(w);

    // Double newline = stanza break → two <br> for visible gap
    if (char === "\n" && wishText.charAt(w + 1) === "\n") {
      el.innerHTML += "<br><br>";
      w += 2; // skip both newlines
    } else if (char === "\n") {
      el.innerHTML += "<br>";
      w++;
    } else {
      el.innerHTML += char;
      w++;
    }

    // Emotional pauses
    let delay = 45;
    if (wishText[w] === ".")  delay = 200;
    if (wishText[w] === ",")  delay = 120;
    if (wishText[w] === "—")  delay = 180;
    if (wishText[w] === "…")  delay = 250;

    setTimeout(typeWish, delay);
  } else {
    setTimeout(() => {
      document.getElementById("signature").classList.add("visible");
    }, 1000);
  }
}

// ── Sequence on load ───────────────────────────────────
window.addEventListener("load", () => {

  // 1. Crown fades in after 1s
  setTimeout(() => {
    document.getElementById("crown").classList.add("visible");
  }, 1000);

  // 2. Wish starts typing after 3s
  setTimeout(() => {
    typeWish();
  }, 3000);

});

// See count anywhere, anytime — open browser console and type:
localStorage.getItem("muse_visits");
