// Every piece on the walls that isn't a photo: what it looks like on the wall,
// what its museum label says, and what happens when he taps it.
import { SCRATCH_REVEAL, VOICE_NOTE, COUPONS } from '../data.js';
import { showCard, petals, openQuestion, openCapsule, openReserved } from './surprises.js';
import { pauseSongFor } from './song.js';

const store = {
	get(key, fallback) {
		try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
	},
	set(key, value) {
		try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
	},
};

const KINDS = ['capsule', 'question', 'scratch', 'voice', 'booth', 'coupons'];

export function specialFromSrc(src) {
	if (src.startsWith('reserved:')) return { kind: 'reserved', arg: src.slice('reserved:'.length) };
	if (KINDS.includes(src)) return { kind: src, arg: '' };
	return null;
}

/* ---------- photo booth (kept in this browser only) ---------- */

let boothPhoto = store.get('timeart-booth', null);

function boothInner() {
	return boothPhoto
		? `<img class="booth-photo" src="${boothPhoto}" alt="You, today" />`
		: `<div class="booth-card"><span class="b-icon">📷</span><span class="b-title">You, today</span><span class="b-hint">tap to take your photo</span></div>`;
}

function refreshBoothOnWall() {
	document.querySelectorAll('.photo.is-booth .img-wrapper').forEach((w) => { w.innerHTML = boothInner(); });
}

function openBooth() {
	let stream = null;
	const stop = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };

	const wrap = showCard(`
		<p class="card-kicker">Photo booth</p>
		<h2 class="card-title">You, today</h2>
		<div class="booth-stage">
			${boothPhoto ? `<img class="booth-preview" src="${boothPhoto}" alt="Your photo" />` : '<video class="booth-video" autoplay playsinline muted></video>'}
			<span class="booth-count" aria-live="polite"></span>
			<span class="booth-flash"></span>
		</div>
		<p class="card-small booth-msg">${boothPhoto ? 'Already hanging on the wall. Want a new one?' : 'Smile. This one goes on the wall.'}</p>
		<div class="q-buttons tight">
			<button type="button" class="card-btn yes" data-shoot>${boothPhoto ? 'Retake' : 'Take photo'}</button>
			<button type="button" class="card-btn" data-close>Close</button>
		</div>
	`, { onClose: stop });

	const stage = wrap.querySelector('.booth-stage');
	const msg = wrap.querySelector('.booth-msg');
	const shoot = wrap.querySelector('[data-shoot]');

	async function startCamera() {
		stage.innerHTML = '<video class="booth-video" autoplay playsinline muted></video><span class="booth-count" aria-live="polite"></span><span class="booth-flash"></span>';
		const video = stage.querySelector('video');
		try {
			stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
			video.srcObject = stream;
			msg.textContent = 'Smile. This one goes on the wall.';
			shoot.textContent = 'Take photo';
			return true;
		} catch {
			msg.textContent = 'Camera is off. Allow camera access to take your photo.';
			return false;
		}
	}

	function capture() {
		const video = stage.querySelector('video');
		const w = 480;
		const h = Math.round(w * (video.videoHeight / video.videoWidth || 4 / 3));
		const canvas = document.createElement('canvas');
		canvas.width = w;
		canvas.height = h;
		const ctx = canvas.getContext('2d');
		ctx.translate(w, 0);
		ctx.scale(-1, 1); // mirror, like a selfie camera
		ctx.drawImage(video, 0, 0, w, h);
		boothPhoto = canvas.toDataURL('image/jpeg', 0.82);
		const saved = store.set('timeart-booth', boothPhoto);
		stop();
		stage.innerHTML = `<img class="booth-preview" src="${boothPhoto}" alt="Your photo" />`;
		msg.textContent = saved ? 'Hung on the wall. Looking good. 💙' : 'Hung on the wall for this visit. 💙';
		shoot.textContent = 'Retake';
		refreshBoothOnWall();
	}

	function countdown() {
		const count = stage.querySelector('.booth-count');
		const flash = stage.querySelector('.booth-flash');
		let n = 3;
		shoot.disabled = true;
		count.textContent = n;
		const t = setInterval(() => {
			n -= 1;
			if (n > 0) { count.textContent = n; return; }
			clearInterval(t);
			count.textContent = '';
			flash.classList.add('go');
			setTimeout(() => { capture(); shoot.disabled = false; }, 120);
		}, 800);
	}

	shoot.addEventListener('click', async () => {
		// No live camera yet (retake, or access was blocked): this press opens it, the next one shoots
		if (!stream) {
			await startCamera();
			return;
		}
		countdown();
	});

	if (!boothPhoto) startCamera();
}

/* ---------- love coupons ---------- */

function openCoupons() {
	const redeemed = new Set(store.get('timeart-coupons', []));
	const wrap = showCard(`
		<p class="card-kicker">Love coupons</p>
		<h2 class="card-title">Redeem anytime</h2>
		<div class="coupon-list">
			${COUPONS.map((c, i) => `
				<div class="coupon${redeemed.has(i) ? ' redeemed' : ''}" data-i="${i}">
					<span class="cp-no">No. ${i + 1}</span>
					<span class="cp-text">${c}</span>
					<button type="button" class="card-btn small" data-redeem="${i}">${redeemed.has(i) ? 'Redeemed' : 'Redeem'}</button>
					<span class="stamp" aria-hidden="true">Redeemed</span>
				</div>`).join('')}
		</div>
		<p class="card-small coupon-msg">Tap Redeem, then screenshot it and send it to me. 💙</p>
		<button type="button" class="card-btn" data-close>Close</button>
	`, { wide: true });

	wrap.querySelectorAll('[data-redeem]').forEach((btn) => btn.addEventListener('click', () => {
		const i = Number(btn.dataset.redeem);
		if (redeemed.has(i)) return;
		redeemed.add(i);
		store.set('timeart-coupons', [...redeemed]);
		const row = btn.closest('.coupon');
		row.classList.add('redeemed', 'just');
		btn.textContent = 'Redeemed';
		wrap.querySelector('.coupon-msg').textContent = `"${COUPONS[i]}" redeemed. Screenshot this and send it to me. 💙`;
	}));
}

/* ---------- scratch card ---------- */

function openScratch() {
	const wrap = showCard(`
		<p class="card-kicker">Scratch with your finger</p>
		<h2 class="card-title">A little surprise</h2>
		<div class="scratch-area">
			<p class="scratch-text">${SCRATCH_REVEAL}</p>
			<canvas class="scratch-foil" aria-label="Scratch here to reveal the surprise"></canvas>
		</div>
		<button type="button" class="card-btn" data-close>Close</button>
	`);
	const area = wrap.querySelector('.scratch-area');
	const canvas = wrap.querySelector('canvas');
	const ctx = canvas.getContext('2d');

	const rect = area.getBoundingClientRect();
	const dpr = window.devicePixelRatio || 1;
	canvas.width = rect.width * dpr;
	canvas.height = rect.height * dpr;
	ctx.scale(dpr, dpr);

	const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
	grad.addColorStop(0, '#e8d49a');
	grad.addColorStop(0.45, '#b8973f');
	grad.addColorStop(0.55, '#d9bf72');
	grad.addColorStop(1, '#9c7f2e');
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, rect.width, rect.height);
	ctx.fillStyle = 'rgba(255,255,255,0.85)';
	ctx.font = '600 18px Cinzel, serif';
	ctx.textAlign = 'center';
	ctx.fillText('Scratch here ✦', rect.width / 2, rect.height / 2 + 6);

	let down = false;
	let done = false;
	let moves = 0;
	ctx.globalCompositeOperation = 'destination-out';

	const scratch = (e) => {
		const r = canvas.getBoundingClientRect();
		ctx.beginPath();
		ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2);
		ctx.fill();
		moves += 1;
		if (moves % 8 === 0) checkCleared();
	};

	function checkCleared() {
		if (done) return;
		const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
		let clear = 0;
		let total = 0;
		for (let i = 3; i < data.length; i += 4 * 16) {
			total += 1;
			if (data[i] === 0) clear += 1;
		}
		if (clear / total > 0.55) {
			done = true;
			canvas.classList.add('gone');
			area.classList.add('revealed');
			petals(40, true);
		}
	}

	canvas.addEventListener('pointerdown', (e) => { down = true; canvas.setPointerCapture(e.pointerId); scratch(e); });
	canvas.addEventListener('pointermove', (e) => { if (down) scratch(e); });
	canvas.addEventListener('pointerup', () => { down = false; checkCleared(); });
	canvas.addEventListener('pointercancel', () => { down = false; });
}

/* ---------- voice note ---------- */

function openVoice() {
	if (!VOICE_NOTE) return;
	const resumeSong = pauseSongFor();
	const wrap = showCard(`
		<p class="card-kicker">A message from me</p>
		<h2 class="card-title">Press play</h2>
		<audio class="voice-audio" src="${VOICE_NOTE}" controls autoplay playsinline></audio>
		<button type="button" class="card-btn" data-close>Close</button>
	`, {
		onClose: () => {
			const a = document.querySelector('.voice-audio');
			if (a) a.pause();
			resumeSong();
		},
	});
	const audio = wrap.querySelector('audio');
	audio.play().catch(() => { /* he can press play on the controls */ });
}

/* ---------- the table ---------- */

const card = (cls, icon, title, hint) =>
	`<div class="${cls}"><span class="sp-icon">${icon}</span><span class="sp-title">${title}</span><span class="sp-hint">${hint}</span></div>`;

export const SPECIALS = {
	capsule: {
		priority: 9, title: () => 'Time Capsule', medium: 'Sealed envelope',
		caption: () => 'Sealed until our second anniversary.',
		render: () => `<div class="capsule-card"><span class="c-seal">✉</span><span class="c-title">Time capsule</span><span class="c-hint">Opens Dec 19, 2027</span></div>`,
		open: () => openCapsule(),
	},
	reserved: {
		priority: 0, title: () => 'Reserved', medium: 'Empty frame, waiting',
		caption: (arg) => `Reserved for: ${arg}`,
		render: (arg) => `<div class="reserved-card"><span class="r-label">Reserved</span><span class="r-for">${arg}</span></div>`,
		open: (photo) => openReserved(photo.dataset.arg),
	},
	question: {
		priority: 8, title: () => 'Open Me Last', medium: 'A question',
		caption: () => 'One more thing before you go.',
		render: () => `<div class="question-card"><span class="q-seal">💙</span><span class="q-title">Open me last</span><span class="q-hint">tap gently</span></div>`,
		open: () => openQuestion(),
	},
	scratch: {
		priority: 9, title: () => 'Scratch Me', medium: 'Gold foil, scratch to reveal',
		caption: () => 'A little surprise under the gold.',
		render: () => card('scratch-card', '✦', 'Scratch me', 'a little surprise'),
		open: () => openScratch(),
	},
	voice: {
		priority: 10, title: () => 'Press to Listen', medium: 'A voice note',
		caption: () => 'A message, in my own voice.',
		render: () => card('voice-card', '▶', 'Press to listen', 'a message from me'),
		open: () => openVoice(),
	},
	booth: {
		priority: 8, title: () => 'You, Today', medium: 'Photo booth',
		caption: () => 'Reserved for: you, today. Take your photo and it hangs here.',
		render: () => boothInner(),
		open: () => openBooth(),
	},
	coupons: {
		priority: 7, title: () => 'Love Coupons', medium: 'Five coupons, no expiry',
		caption: () => 'Redeem anytime. Screenshot and send to me.',
		render: () => card('coupon-card', '🎟', 'Love coupons', `${COUPONS.length} inside`),
		open: () => openCoupons(),
	},
};

export function openSpecial(photo) {
	const def = SPECIALS[photo.dataset.special];
	if (def) def.open(photo);
}
