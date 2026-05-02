// Add your sticker image paths here
const stickers = ["s1.jpg","s2.jpg","s3.jpg","s4.jpg","s5.jpg"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function spawnSticker() {
  const el = document.createElement('img');
  el.classList.add('sticker');
  el.src = stickers[Math.floor(Math.random() * stickers.length)];

  const side = Math.random();
  let x, y;

  if (side < 0.25) {
    x = randomBetween(0, 18);
    y = randomBetween(5, 95);
  } else if (side < 0.5) {
    x = randomBetween(82, 100);
    y = randomBetween(5, 95);
  } else if (side < 0.75) {
    x = randomBetween(5, 95);
    y = randomBetween(0, 15);
  } else {
    x = randomBetween(5, 95);
    y = randomBetween(82, 100);
  }

  const rise = -randomBetween(80, 200);
  const rot  = randomBetween(-60, 60);
  const dur  = randomBetween(2.2, 4.0);

  el.style.left = x + 'vw';
  el.style.top  = y + 'vh';
  el.style.width  = randomBetween(100, 160) + 'px';
  el.style.height = randomBetween(100, 160) + 'px';
  el.style.setProperty('--rise', rise + 'px');
  el.style.setProperty('--rot',  rot  + 'deg');
  el.style.setProperty('--dur',  dur  + 's');

  document.body.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}

// Burst on load
for (let i = 0; i < 18; i++) {
  setTimeout(spawnSticker, i * 120);
}

// Keep popping continuously
setInterval(spawnSticker, 320);