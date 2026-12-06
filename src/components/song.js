// Our song plays inside the page through the official YouTube embed
// (H.E.R.'s channel), in a small framed player, instead of sending him away.
export const SONG = {
	videoId: 'vBy7FaapGRo',
	title: 'Best Part',
	artist: 'Daniel Caesar & H.E.R.',
};

let card = null;
let frame = null;
let playing = false;

function command(func) {
	if (!frame) return;
	frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
}

function setPlaying(value) {
	playing = value;
	document.querySelectorAll('.player-label').forEach((el) => el.classList.toggle('playing', value));
	document.querySelectorAll('[data-song-state]').forEach((el) => { el.textContent = value ? 'Pause' : 'Play'; });
	if (card) card.classList.toggle('paused', !value);
}

function buildPlayer() {
	card = document.createElement('div');
	card.className = 'song-card';
	card.innerHTML = `
		<div class="song-frame">
			<iframe
				title="${SONG.title} by ${SONG.artist}"
				src="https://www.youtube-nocookie.com/embed/${SONG.videoId}?autoplay=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&loop=1&playlist=${SONG.videoId}"
				allow="autoplay; encrypted-media"
				referrerpolicy="strict-origin-when-cross-origin"></iframe>
		</div>
		<div class="song-meta">
			<span class="song-note" aria-hidden="true">♪</span>
			<span class="song-text"><b>${SONG.title}</b><i>${SONG.artist}</i></span>
			<button type="button" class="song-btn" data-song-toggle aria-label="Play or pause our song"><span data-song-state>Pause</span></button>
			<button type="button" class="song-btn song-min" data-song-min aria-label="Make the player smaller">–</button>
		</div>
	`;
	document.body.appendChild(card);
	frame = card.querySelector('iframe');
	card.querySelector('[data-song-toggle]').addEventListener('click', toggleSong);
	card.querySelector('[data-song-min]').addEventListener('click', () => card.classList.toggle('mini'));
	requestAnimationFrame(() => card.classList.add('show'));
	// Fold the video away after a moment so it doesn't cover the photos; the song keeps playing
	setTimeout(() => card.classList.add('mini'), 6000);
}

export function playSong() {
	if (!card) {
		buildPlayer();
	} else {
		command('playVideo');
	}
	setPlaying(true);
}

export function toggleSong() {
	if (!card || !playing) {
		playSong();
	} else {
		command('pauseVideo');
		setPlaying(false);
	}
}

export function initSongButtons() {
	document.addEventListener('click', (e) => {
		const trigger = e.target.closest('[data-song]');
		if (!trigger) return;
		e.preventDefault();
		toggleSong();
	});
	document.addEventListener('keydown', (e) => {
		if (e.key !== 'Enter') return;
		if (!e.target.closest || !e.target.closest('[data-song]')) return;
		e.preventDefault();
		toggleSong();
	});
}

// Lets the voice note quiet the song, then bring it back.
export function pauseSongFor() {
	const wasPlaying = playing;
	if (playing) {
		command('pauseVideo');
		setPlaying(false);
	}
	return () => { if (wasPlaying) playSong(); };
}
