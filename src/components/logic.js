// Small pure helpers, kept apart so they can be tested without a browser.

const MANILA_OFFSET_MS = 8 * 60 * 60 * 1000;

function manilaDate(now) {
	return new Date(now + MANILA_OFFSET_MS);
}

// Any Dec 19 counts, judged on the Philippines calendar whatever the phone's time zone.
export function isAnniversaryDay(now = Date.now()) {
	const d = manilaDate(now);
	return d.getUTCMonth() === 11 && d.getUTCDate() === 19;
}

export function anniversaryYears(now = Date.now()) {
	return manilaDate(now).getUTCFullYear() - 2025;
}

const shuffle = (array, rand) => {
	const a = [...array];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
};

// One round per monthsary: a random photo from it, and its date among three others.
export function pickRounds(stops, rand = Math.random) {
	const labels = stops.map((s) => s.dial);
	return shuffle(stops, rand).map((stop) => {
		const photo = stop.photos[Math.floor(rand() * stop.photos.length)];
		const others = shuffle(labels.filter((l) => l !== stop.dial), rand).slice(0, 3);
		return { photo, answer: stop.dial, options: shuffle([stop.dial, ...others], rand) };
	});
}

export function scoreLine(score, total) {
	if (score === total) return 'Perfect score. Certified boyfriend. 💙';
	if (score >= total * 0.7) return 'So close to perfect. I\'ll allow it.';
	if (score >= total * 0.4) return 'Not bad, but we\'re looking at these photos together later.';
	return 'Hmm. Looks like we need a photo review date. 😤💙';
}
