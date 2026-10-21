/* ===== PARTICLES ===== */
const container = document.getElementById("particles");

for (let i = 0; i < 90; i++) {
  let d = document.createElement("div");
  d.className = "particle";

  d.style.left = Math.random() * 100 + "vw";
  d.style.animationDuration = (Math.random() * 6 + 4) + "s";
  d.style.animationDelay = Math.random() * 5 + "s";

  container.appendChild(d);
}

/* ===== CURSOR ===== */
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;

  dot.style.left = mx + "px";
  dot.style.top = my + "px";
});

function cursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;

  ring.style.left = rx + "px";
  ring.style.top = ry + "px";

  requestAnimationFrame(cursor);
}

cursor();

/* ===== 3D TILT ===== */
const card = document.getElementById("card");

let x = 0, y = 0, cx = 0, cy = 0;

document.addEventListener("mousemove", (e) => {
  x = (e.clientX / window.innerWidth) * 2 - 1;
  y = (e.clientY / window.innerHeight) * 2 - 1;
});

function tilt() {
  cx += (x - cx) * 0.08;
  cy += (y - cy) * 0.08;

  card.style.transform = `perspective(1000px) rotateY(${cx * 20}deg) rotateX(${-cy * 20}deg)`;

  requestAnimationFrame(tilt);
}

tilt();

/* ===== ROTATING TEXT ===== */
const texts = [
  "Verified Deals & Vouches",
  "Music Head // Deep 808s",
  "Discreet, Swift, Reliable",
  "1k+ Closed Smooth"
];

let i = 0;
let j = 0;
let del = false;

function type() {
  let el = document.getElementById("type");
  let word = texts[i];

  el.textContent = word.substring(0, j);

  if (!del && j < word.length) {
    j++;
    setTimeout(type, 75);
  } else if (del && j > 0) {
    j--;
    setTimeout(type, 35);
  } else {
    del = !del;

    if (!del) {
      i = (i + 1) % texts.length;
    }

    setTimeout(type, 900);
  }
}

type();

/* ===== COUNTERS ===== */
function count(id, end, speed, prefix = "", suffix = "") {
  let el = document.getElementById(id);
  if (!el) return;
  let c = 0;
  let step = Math.max(1, Math.ceil(end / 80));

  let t = setInterval(() => {
    c += step;
    if (c >= end) {
      c = end;
      clearInterval(t);
    }
    el.textContent = prefix + c + suffix;
  }, speed);
}

count("deals", 1000, 20, "", "+");
count("vouches", 160, 20, "", "+");
count("earnings", 1500, 20, "$", "+");
