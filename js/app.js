import { STOPS, LETTER, ALL_PHOTOS } from './data.js';
import { indexFromOffset } from './dial.js';

const $ = (id) => document.getElementById(id);
const dial = $('dial');
const exhibit = $('exhibit');
const finale = $('finale');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let current = -1;
let typingTimer = null;
let typingDelay = null;

/* ---------- helpers ---------- */
function frame(src, alt, cls = '') {
  const fig = document.createElement('figure');
  fig.className = `frame ${cls}`.trim();
  const mat = document.createElement('div');
  mat.className = 'mat';
  const img = new Image();
  img.src = src;
  img.alt = alt;
  img.decoding = 'async';
  img.addEventListener('error', () => fig.classList.add('missing'));
  mat.append(img);
  fig.append(mat);
  return fig;
}

function setBackdrop(src) {
  const bd = $('backdrop');
  bd.classList.add('swap');
  setTimeout(() => {
    bd.onerror = () => bd.removeAttribute('src');
    bd.src = src;
    bd.classList.remove('swap');
  }, reduceMotion ? 0 : 400);
}

/* ---------- dial ---------- */
function buildDial() {
  STOPS.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dial-item' + (s.finale ? ' finale' : '');
    b.setAttribute('role', 'option');
    b.setAttribute('aria-label', `${s.date}: ${s.title}`);
    b.innerHTML = `<span class="d">${s.dial}</span><span class="s">${s.sub ?? ''}</span>`;
    b.addEventListener('click', () => { if (!dragMoved) goTo(i); });
    dial.append(b);
  });
}

function itemWidth() {
  return dial.querySelector('.dial-item').getBoundingClientRect().width;
}

function goTo(i, smooth = true) {
  dial.scrollTo({ left: i * itemWidth(), behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
  show(i);
}

let settleTimer = null;
dial.addEventListener('scroll', () => {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    show(indexFromOffset(dial.scrollLeft, itemWidth(), STOPS.length));
  }, 120);
}, { passive: true });

// Mouse drag (touch already scrolls natively)
let dragStartX = 0, dragStartLeft = 0, dragging = false, dragMoved = false;
dial.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') return;
  dragging = true; dragMoved = false;
  dragStartX = e.clientX; dragStartLeft = dial.scrollLeft;
  dial.classList.add('dragging');
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > 4) dragMoved = true;
  dial.scrollLeft = dragStartLeft - dx;
});
window.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  dial.classList.remove('dragging');
  goTo(indexFromOffset(dial.scrollLeft, itemWidth(), STOPS.length));
  setTimeout(() => { dragMoved = false; }, 0);
});

// Vertical wheel moves the dial one stop at a time
let wheelLock = false;
dial.addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
  e.preventDefault();
  if (wheelLock) return;
  wheelLock = true;
  goTo(Math.min(STOPS.length - 1, Math.max(0, current + Math.sign(e.deltaY))));
  setTimeout(() => { wheelLock = false; }, 450);
}, { passive: false });

function step(delta) {
  goTo(Math.min(STOPS.length - 1, Math.max(0, current + delta)));
}
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
document.addEventListener('keydown', (e) => {
  if (e.target.closest('.letter')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  if (e.key === 'End') goTo(STOPS.length - 1);
  if (e.key === 'Home') goTo(0);
});

/* ---------- rooms ---------- */
function show(i) {
  if (i === current) return;
  const first = current === -1;
  current = i;
  if (!first) $('hint').classList.add('gone');

  [...dial.children].forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
  $('prev').disabled = i === 0;
  $('next').disabled = i === STOPS.length - 1;
  history.replaceState(null, '', `#${STOPS[i].id}`);

  const stop = STOPS[i];
  setBackdrop(stop.photos[0]);
  document.body.classList.toggle('is-finale', !!stop.finale);

  if (stop.finale) return showFinale(stop);

  stopTyping();
  finale.hidden = true;
  exhibit.hidden = false;
  exhibit.classList.add('leaving');
  setTimeout(() => {
    renderExhibit(stop, i);
    exhibit.classList.remove('leaving');
  }, first || reduceMotion ? 0 : 380);
}

function renderExhibit(stop, i) {
  const frames = $('frames');
  frames.className = `frames n${Math.min(stop.photos.length, 4)}` + (stop.photos.length > 1 ? ' two' : '');
  frames.replaceChildren(...stop.photos.map((p, k) => frame(p, `${stop.title}, photo ${k + 1}`)));
  $('placard').innerHTML = `
    <h1>${stop.title}</h1>
    <p class="date">${stop.date}</p>
    <p class="caption">${stop.caption}</p>
    <p class="no">No. ${i + 1} of ${STOPS.length}, photograph</p>`;
  $('room').scrollTop = 0;
}

function showFinale(stop) {
  exhibit.hidden = true;
  finale.hidden = false;
  $('room').scrollTop = 0;

  $('heroFrame').replaceWith(Object.assign(frame(stop.photos[0], 'The day we became official', 'frame-hero'), { id: 'heroFrame' }));
  const bouquet = $('bouquet');
  bouquet.src = stop.bouquet;
  bouquet.onerror = () => { bouquet.hidden = true; };

  // Every photo of the year drifting around the main frame
  const spots = [
    [2, 4], [72, 0], [84, 30], [0, 40], [78, 62], [10, 74], [60, 82], [30, -4], [88, 84], [40, 88], [-4, 14],
  ];
  $('floaters').replaceChildren(...ALL_PHOTOS.map((src, k) => {
    const f = document.createElement('div');
    f.className = 'floater';
    const [x, y] = spots[k % spots.length];
    f.style.left = `${x}%`;
    f.style.top = `${y}%`;
    f.style.setProperty('--rot', `${(k % 2 ? 1 : -1) * (3 + (k % 4))}deg`);
    f.style.setProperty('--dur', `${7 + (k % 5)}s`);
    f.style.setProperty('--delay', `${-k * 1.3}s`);
    f.style.setProperty('--dx', `${(k % 3 - 1) * 8}px`);
    const img = new Image();
    img.src = src; img.alt = '';
    img.onerror = () => f.remove();
    f.append(img);
    return f;
  }));

  typeLetter();
}

/* ---------- letter ---------- */
function stopTyping() {
  clearInterval(typingTimer);
  clearTimeout(typingDelay);
  typingTimer = null;
}

function finishLetter() {
  stopTyping();
  const body = $('letterBody');
  body.textContent = LETTER;
  body.classList.remove('typing');
  $('letterSkip').hidden = true;
}

function typeLetter() {
  const body = $('letterBody');
  stopTyping();
  if (reduceMotion) return finishLetter();
  const chars = [...LETTER];
  let n = 0;
  body.textContent = '';
  body.classList.add('typing');
  $('letterSkip').hidden = false;
  typingDelay = setTimeout(() => {
    typingTimer = setInterval(() => {
      n += 1;
      body.textContent = chars.slice(0, n).join('');
      if (n >= chars.length) finishLetter();
    }, 42);
  }, 900);
}
$('letterSkip').addEventListener('click', finishLetter);

/* ---------- start ---------- */
buildDial();
const fromHash = STOPS.findIndex((s) => `#${s.id}` === location.hash);
const start = fromHash >= 0 ? fromHash : 0;

function reveal() { $('loader').classList.add('done'); }
const firstImgs = STOPS[start].photos.map((src) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
});
Promise.race([Promise.all(firstImgs), new Promise((r) => setTimeout(r, 5000))]).then(() => {
  requestAnimationFrame(() => {
    goTo(start, false);
    setTimeout(reveal, 300);
  });
});
