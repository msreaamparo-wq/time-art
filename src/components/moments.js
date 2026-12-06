// Moments that happen around the walls rather than on them.
import { STOPS, SECRET_PHOTO } from '../data.js';
import { showCard, petals } from './surprises.js';
import { isAnniversaryDay, anniversaryYears, pickRounds, scoreLine } from './logic.js';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- grand opening ---------- */

export function grandOpening() {
	if (reduceMotion()) return Promise.resolve();
	const el = document.createElement('div');
	el.className = 'opening';
	el.innerHTML = `
		<span class="beam b1"></span><span class="beam b2"></span><span class="beam b3"></span>
		<div class="opening-text">
			<span class="o-kicker">Now showing</span>
			<span class="o-title">The Year of Us</span>
		</div>
	`;
	document.body.appendChild(el);
	return new Promise((resolve) => {
		setTimeout(() => el.classList.add('out'), 3000);
		setTimeout(() => { el.remove(); resolve(); }, 3800);
	});
}

/* ---------- anniversary day ---------- */

const ordinal = (n) => {
	const s = ['th', 'st', 'nd', 'rd'];
	const v = n % 100;
	return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export function maybeAnniversaryDay(now = Date.now()) {
	const preview = new URLSearchParams(location.search).get('preview') === 'anniversary-day';
	if (!preview && !isAnniversaryDay(now)) return;

	document.body.classList.add('anniversary-day');
	const years = Math.max(1, anniversaryYears(now));
	const banner = document.createElement('button');
	banner.type = 'button';
	banner.className = 'day-banner';
	banner.innerHTML = `Happy ${ordinal(years)} Anniversary, today! 💙`;
	banner.addEventListener('click', () => { fireworks(); petals(40, true); });
	document.body.appendChild(banner);

	fireworks();
	setTimeout(() => petals(), 2500);
}

export function fireworks(duration = 6500) {
	if (reduceMotion()) return;
	const canvas = document.createElement('canvas');
	canvas.className = 'fireworks';
	document.body.appendChild(canvas);
	const ctx = canvas.getContext('2d');
	const dpr = window.devicePixelRatio || 1;
	const resize = () => {
		canvas.width = innerWidth * dpr;
		canvas.height = innerHeight * dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};
	resize();

	const colors = ['#4f7fe0', '#9cc0ff', '#e5cf8f', '#ffffff', '#f3b6c8'];
	const sparks = [];
	const burst = () => {
		const x = innerWidth * (0.15 + Math.random() * 0.7);
		const y = innerHeight * (0.12 + Math.random() * 0.4);
		const color = colors[Math.floor(Math.random() * colors.length)];
		for (let i = 0; i < 70; i++) {
			const a = (Math.PI * 2 * i) / 70;
			const speed = 1.5 + Math.random() * 3.2;
			sparks.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, color });
		}
	};

	const started = performance.now();
	let lastBurst = 0;
	const frame = (t) => {
		const elapsed = t - started;
		if (elapsed < duration && t - lastBurst > 420) { burst(); lastBurst = t; }
		ctx.clearRect(0, 0, innerWidth, innerHeight);
		for (let i = sparks.length - 1; i >= 0; i--) {
			const s = sparks[i];
			s.x += s.vx; s.y += s.vy;
			s.vy += 0.035; s.vx *= 0.985; s.vy *= 0.985;
			s.life -= 0.012;
			if (s.life <= 0) { sparks.splice(i, 1); continue; }
			ctx.globalAlpha = s.life;
			ctx.fillStyle = s.color;
			ctx.beginPath();
			ctx.arc(s.x, s.y, 2.1, 0, Math.PI * 2);
			ctx.fill();
		}
		if (elapsed < duration || sparks.length) requestAnimationFrame(frame);
		else canvas.remove();
	};
	requestAnimationFrame(frame);
}

/* ---------- guess the month ---------- */

function playGame() {
	const rounds = pickRounds(STOPS.filter((s) => !s.finale));
	let index = 0;
	let score = 0;

	const wrap = showCard('<div class="game"></div>', { wide: true });
	const box = wrap.querySelector('.game');

	const showRound = () => {
		const r = rounds[index];
		box.innerHTML = `
			<p class="card-kicker">Round ${index + 1} of ${rounds.length}</p>
			<h2 class="card-title small">Which monthsary is this?</h2>
			<div class="game-photo"><img src="${r.photo}" alt="A photo from one of our monthsaries" /></div>
			<div class="game-options">
				${r.options.map((o) => `<button type="button" class="card-btn option" data-o="${o}">${o}</button>`).join('')}
			</div>
			<p class="card-small game-score">Score: ${score}</p>
		`;
		box.querySelectorAll('.option').forEach((btn) => btn.addEventListener('click', () => {
			const right = btn.dataset.o === r.answer;
			if (right) score += 1;
			box.querySelectorAll('.option').forEach((b) => {
				b.disabled = true;
				if (b.dataset.o === r.answer) b.classList.add('right');
			});
			if (!right) btn.classList.add('wrong');
			box.querySelector('.game-score').textContent = right ? `Yes! Score: ${score}` : `It was ${r.answer}. Score: ${score}`;
			setTimeout(() => {
				index += 1;
				if (index < rounds.length) showRound();
				else showEnd();
			}, 1100);
		}));
	};

	const showEnd = () => {
		if (score === rounds.length) petals(50, true);
		box.innerHTML = `
			<p class="card-kicker">Final score</p>
			<h2 class="card-title">${score} / ${rounds.length}</h2>
			<p class="card-body">${scoreLine(score, rounds.length)}</p>
			<div class="q-buttons tight">
				<button type="button" class="card-btn yes" data-again>Play again</button>
				<button type="button" class="card-btn" data-close>Back to our gallery</button>
			</div>
		`;
		box.querySelector('[data-again]').addEventListener('click', () => {
			rounds.splice(0, rounds.length, ...pickRounds(STOPS.filter((s) => !s.finale)));
			index = 0;
			score = 0;
			showRound();
		});
	};

	showRound();
}

/* ---------- secret heart (hold for 3 seconds) ---------- */

function revealSecret() {
	petals(30, true);
	showCard(SECRET_PHOTO
		? `<p class="card-kicker">You held on</p>
			<h2 class="card-title">A photo you haven't seen</h2>
			<div class="game-photo"><img src="${SECRET_PHOTO}" alt="A secret photo" /></div>
			<button type="button" class="card-btn" data-close>Close</button>`
		: `<p class="card-kicker">You held on</p>
			<h2 class="card-title">Still developing…</h2>
			<p class="card-body">This secret photo isn't ready yet. Ask me about it on Dec 19. 💙</p>
			<button type="button" class="card-btn" data-close>I'll ask</button>`, { wide: !!SECRET_PHOTO });
}

function secretHeart() {
	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 'secret-heart';
	btn.setAttribute('aria-label', 'Press and hold for a secret');
	btn.innerHTML = '<span class="sh-ring"></span><span class="sh-heart">💙</span><span class="sh-label">hold</span>';
	document.body.appendChild(btn);

	let timer = null;
	let progress = 0;
	const HOLD_MS = 3000;
	const reset = () => {
		clearInterval(timer);
		timer = null;
		progress = 0;
		btn.style.setProperty('--p', '0');
		btn.classList.remove('holding');
	};
	const start = (e) => {
		e.preventDefault();
		if (timer) return;
		btn.classList.add('holding');
		const began = performance.now();
		timer = setInterval(() => {
			progress = Math.min(1, (performance.now() - began) / HOLD_MS);
			btn.style.setProperty('--p', String(progress));
			if (progress >= 1) {
				reset();
				revealSecret();
			}
		}, 30);
	};
	btn.addEventListener('pointerdown', start);
	btn.addEventListener('pointerup', reset);
	btn.addEventListener('pointerleave', reset);
	btn.addEventListener('pointercancel', reset);
	btn.addEventListener('contextmenu', (e) => e.preventDefault());
	// Keyboard: holding Space or Enter works too
	btn.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
	btn.addEventListener('keyup', reset);
}

/* ---------- landing extras ---------- */

export function initLanding() {
	const pill = document.createElement('button');
	pill.type = 'button';
	pill.className = 'game-pill';
	pill.innerHTML = '<span aria-hidden="true">🎮</span> Play: guess the month';
	pill.addEventListener('click', playGame);
	document.body.appendChild(pill);
	secretHeart();
}
