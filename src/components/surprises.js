import { playSong } from './song.js';
import { TOGETHER_SINCE, HEART_ROOMS, SECRET_MESSAGE, CAPSULE_OPENS, CAPSULE_MESSAGE } from '../data.js';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- small helpers ---------- */

// Browser storage can be missing or blocked; hearts then just reset on reload.
const store = {
	get(key, fallback) {
		try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
	},
	set(key, value) {
		try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
	},
};

export function togetherParts(now = Date.now(), since = TOGETHER_SINCE) {
	let s = Math.max(0, Math.floor((now - since) / 1000));
	const days = Math.floor(s / 86400); s -= days * 86400;
	const hours = Math.floor(s / 3600); s -= hours * 3600;
	const minutes = Math.floor(s / 60);
	const seconds = s - minutes * 60;
	return { days, hours, minutes, seconds };
}

function togetherText() {
	const { days, hours, minutes, seconds } = togetherParts();
	const unit = (n, word) => `<b>${n}</b> ${word}${n === 1 ? '' : 's'}`;
	return `${unit(days, 'day')}, ${unit(hours, 'hour')}, ${unit(minutes, 'minute')} and ${unit(seconds, 'second')}`;
}

/* ---------- 1. admission ticket ---------- */

export function showTicket(onEnter = () => {}) {
	const overlay = document.createElement('div');
	overlay.className = 'ticket-overlay';
	overlay.innerHTML = `
		<button class="ticket" type="button" aria-label="Tear the ticket to enter the gallery">
			<span class="ticket-main">
				<span class="ticket-kicker">Private viewing</span>
				<span class="ticket-title">Our Time-traveling<br>Love Gallery</span>
				<span class="ticket-admit">Admit one: my love</span>
				<span class="ticket-together">Together for <span id="togetherCount">${togetherText()}</span></span>
			</span>
			<span class="ticket-stub">
				<span class="stub-no">No. 001</span>
				<span class="stub-date">Dec 19</span>
				<span class="stub-cta">Tap to tear</span>
			</span>
		</button>
		<p class="ticket-hint">Turn your sound on. Psst: a little 💙 is hidden in every room. Find all ten.</p>
	`;
	document.body.appendChild(overlay);

	const counter = overlay.querySelector('#togetherCount');
	const tick = setInterval(() => { counter.innerHTML = togetherText(); }, 1000);

	overlay.querySelector('.ticket').addEventListener('click', () => {
		clearInterval(tick);
		playSong();
		onEnter();
		overlay.classList.add('torn');
		setTimeout(() => overlay.remove(), reduceMotion() ? 0 : 1300);
	}, { once: true });
}

/* ---------- 2. hidden hearts ---------- */

// Spots chosen to sit in the empty wall space around the original's photo layout
const HEART_SPOTS = [
	[0.06, 0.62], [0.93, 0.55], [0.48, 0.66], [0.04, 0.30], [0.95, 0.24],
	[0.30, 0.70], [0.70, 0.68], [0.12, 0.08], [0.62, 0.03], [0.86, 0.72],
];

function foundHearts() {
	return new Set(store.get('timeart-hearts', []));
}

function updateHeartChip(found) {
	let chip = document.querySelector('.heart-chip');
	if (!chip) {
		chip = document.createElement('div');
		chip.className = 'heart-chip';
		chip.setAttribute('aria-live', 'polite');
		document.body.appendChild(chip);
	}
	chip.innerHTML = `<span>💙</span> ${found.size} / ${HEART_ROOMS.length} hearts`;
	chip.classList.toggle('complete', found.size === HEART_ROOMS.length);
}

function placeHeart(roomId, pane) {
	const found = foundHearts();
	updateHeartChip(found);
	if (found.has(roomId)) return;

	const index = HEART_ROOMS.indexOf(roomId);
	const [x, y] = HEART_SPOTS[index % HEART_SPOTS.length];
	const heart = document.createElement('button');
	heart.type = 'button';
	heart.className = 'hidden-heart';
	heart.setAttribute('aria-label', 'A hidden heart');
	heart.textContent = '💙';
	heart.style.left = `${x * 100}%`;
	heart.style.top = `${y * 100}%`;
	heart.addEventListener('click', (e) => {
		e.stopPropagation();
		const now = foundHearts();
		now.add(roomId);
		store.set('timeart-hearts', [...now]);
		heart.classList.add('caught');
		burstFrom(heart, 10);
		updateHeartChip(now);
		setTimeout(() => heart.remove(), 700);
		if (now.size === HEART_ROOMS.length) {
			setTimeout(() => showCard(`
				<p class="card-kicker">Secret room unlocked</p>
				<h2 class="card-title">All ten hearts</h2>
				<p class="card-body">${SECRET_MESSAGE}</p>
				<button type="button" class="card-btn" data-close>Keep exploring</button>
			`), 900);
		}
	});
	pane.appendChild(heart);
}

/* ---------- 3. petals ---------- */

export function petals(count = 26, burst = false) {
	if (reduceMotion()) return;
	const layer = document.createElement('div');
	layer.className = 'petal-layer';
	for (let i = 0; i < count; i++) {
		const p = document.createElement('span');
		p.className = 'petal';
		const size = 10 + Math.random() * 14;
		p.style.left = `${Math.random() * 100}%`;
		p.style.width = `${size}px`;
		p.style.height = `${size * 1.3}px`;
		p.style.setProperty('--drift', `${(Math.random() - 0.5) * 220}px`);
		p.style.setProperty('--spin', `${(Math.random() - 0.5) * 720}deg`);
		p.style.animationDuration = `${(burst ? 3.5 : 6) + Math.random() * 4}s`;
		p.style.animationDelay = `${Math.random() * (burst ? 0.6 : 3)}s`;
		layer.appendChild(p);
	}
	document.body.appendChild(layer);
	setTimeout(() => layer.remove(), 13000);
}

function burstFrom(el, count) {
	if (reduceMotion()) return;
	const r = el.getBoundingClientRect();
	for (let i = 0; i < count; i++) {
		const h = document.createElement('span');
		h.className = 'mini-heart';
		h.textContent = '💙';
		h.style.left = `${r.left + r.width / 2}px`;
		h.style.top = `${r.top + r.height / 2}px`;
		const angle = (Math.PI * 2 * i) / count;
		h.style.setProperty('--dx', `${Math.cos(angle) * 70}px`);
		h.style.setProperty('--dy', `${Math.sin(angle) * 70}px`);
		document.body.appendChild(h);
		setTimeout(() => h.remove(), 900);
	}
}

/* ---------- 4. cards (secret message and the last question) ---------- */

export function showCard(html, { onClose, wide = false } = {}) {
	const wrap = document.createElement('div');
	wrap.className = 'card-overlay';
	wrap.innerHTML = `<div class="love-card${wide ? ' wide' : ''}" role="dialog" aria-modal="true">${html}</div>`;
	document.body.appendChild(wrap);
	requestAnimationFrame(() => wrap.classList.add('show'));
	let closed = false;
	const close = () => {
		if (closed) return;
		closed = true;
		if (onClose) onClose();
		wrap.classList.remove('show');
		setTimeout(() => wrap.remove(), 350);
	};
	wrap.addEventListener('click', (e) => {
		if (e.target === wrap || e.target.closest('[data-close]')) close();
	});
	document.addEventListener('keydown', function esc(e) {
		if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
	});
	const first = wrap.querySelector('button');
	if (first) first.focus();
	return wrap;
}

const NO_LINES = ['No', 'Are you sure?', 'Think again', 'Wrong button', 'Try the other one', 'Nope, not allowed'];

export function openQuestion() {
	const wrap = showCard(`
		<p class="card-kicker">One more thing</p>
		<h2 class="card-title">Another year of us?</h2>
		<div class="q-buttons">
			<button type="button" class="card-btn yes">Yes, always</button>
			<button type="button" class="card-btn no">No</button>
		</div>
	`);
	const card = wrap.querySelector('.love-card');
	const area = wrap.querySelector('.q-buttons');
	const no = wrap.querySelector('.no');
	let tries = 0;
	const dodge = (e) => {
		e.preventDefault();
		tries += 1;
		no.textContent = NO_LINES[Math.min(tries, NO_LINES.length - 1)];
		const box = area.getBoundingClientRect();
		const bw = no.offsetWidth;
		const bh = no.offsetHeight;
		no.classList.add('running');
		// Never land on top of "Yes"
		const yes = area.querySelector('.yes').getBoundingClientRect();
		const yesBox = { left: yes.left - box.left - 8, top: yes.top - box.top - 8, right: yes.right - box.left + 8, bottom: yes.bottom - box.top + 8 };
		let x = 0;
		let y = 0;
		for (let attempt = 0; attempt < 30; attempt++) {
			x = Math.random() * Math.max(0, box.width - bw);
			y = Math.random() * Math.max(0, box.height - bh);
			const overlaps = x < yesBox.right && x + bw > yesBox.left && y < yesBox.bottom && y + bh > yesBox.top;
			if (!overlaps) break;
		}
		no.style.left = `${x}px`;
		no.style.top = `${y}px`;
	};
	no.addEventListener('pointerenter', dodge);
	no.addEventListener('pointerdown', dodge);
	no.addEventListener('focus', dodge);
	no.addEventListener('click', dodge);

	wrap.querySelector('.yes').addEventListener('click', () => {
		petals(70, true);
		card.innerHTML = `
			<p class="card-kicker">Best answer</p>
			<h2 class="card-title">See you in the next wing 💙</h2>
			<p class="card-body">Happy 1st anniversary, my love. Here's to every room we haven't hung yet.</p>
			<button type="button" class="card-btn" data-close>Back to our gallery</button>
		`;
		card.querySelector('button').focus();
	});
}

/* ---------- the future wing ---------- */

export function openCapsule(now = Date.now()) {
	if (now >= CAPSULE_OPENS) {
		petals(50, true);
		showCard(`
			<p class="card-kicker">Time capsule, opened</p>
			<h2 class="card-title">Happy 2nd anniversary</h2>
			<p class="card-body">${CAPSULE_MESSAGE}</p>
			<button type="button" class="card-btn" data-close>Close</button>
		`);
		return;
	}
	const wrap = showCard(`
		<p class="card-kicker">Sealed until December 19, 2027</p>
		<h2 class="card-title">Not yet, my love</h2>
		<p class="card-countdown" id="capsuleCount">${countdownText(CAPSULE_OPENS - Date.now())}</p>
		<p class="card-small">This one opens on our second anniversary. Come back then, and bring me with you.</p>
		<button type="button" class="card-btn" data-close>I'll wait</button>
	`);
	const el = wrap.querySelector('#capsuleCount');
	const tick = setInterval(() => {
		if (!document.body.contains(el)) return clearInterval(tick);
		el.innerHTML = countdownText(CAPSULE_OPENS - Date.now());
	}, 1000);
}

function countdownText(ms) {
	const { days, hours, minutes, seconds } = togetherParts(Date.now() + ms, Date.now());
	const cell = (n, label) => `<span class="cd-cell"><b>${String(n).padStart(2, '0')}</b><i>${label}</i></span>`;
	return cell(days, 'days') + cell(hours, 'hours') + cell(minutes, 'min') + cell(seconds, 'sec');
}

export function openReserved(text) {
	showCard(`
		<p class="card-kicker">Reserved</p>
		<h2 class="card-title">${text}</h2>
		<p class="card-small">This frame is empty on purpose. We'll hang this one together.</p>
		<button type="button" class="card-btn" data-close>Can't wait</button>
	`);
}

/* ---------- room hook ---------- */

let petalsShown = false;

export function onRoomShown(roomId, pane) {
	if (HEART_ROOMS.includes(roomId)) placeHeart(roomId, pane);
	else updateHeartChip(foundHearts());

	if (roomId === 'anniversary' && !petalsShown) {
		petalsShown = true;
		setTimeout(() => petals(), 600);
	}
}
