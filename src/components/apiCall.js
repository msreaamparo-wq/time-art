import { createPhotos, initPhotoInteractions } from './mainPage.js';
import { getStop, LETTER } from '../data.js';
import { onRoomShown } from './surprises.js';
import { specialFromSrc, SPECIALS } from './pieces.js';

export async function makeApiCall(year, source) {
	const storedYear = localStorage.getItem('currentYear');
	const timeline = document.querySelector('#timeline');
	const preloader = document.querySelector('#preloader');
	const mainpage = document.querySelector('#mainPage');
	const navbar = document.querySelector('#navbar');
	const exhibitMoreBtn = document.querySelector('#moreLink');
	const newYearSelected = storedYear !== String(year);

	if (year === 'Today') {
		localStorage.setItem('currentYear', 'Today');
		preloader.classList.remove('loading');
		preloader.classList.remove('downloading');
		exhibitMoreBtn.classList.remove('loading');
		timeline.classList.remove('dialing');
		timeline.classList.remove('downloading'); mainpage.classList.remove('show-exhibit');
		navbar.classList.remove('show-exhibit');
		mainpage.classList.add('show-intro');
		mainpage.querySelectorAll('.photo').forEach(photo => photo.remove());

		return;
	}

	timeline.classList.add('downloading');
	preloader.classList.add('downloading');

	if (source === 'dialer') {
		if (newYearSelected) {
			// PREP FOR NEW DATA
			localStorage.setItem('currentYear', year);
			mainpage.querySelectorAll('.photo').forEach(photo => photo.remove());
			// FETCH AND DISPLAY NEW DATA
			const artworks = await fetchArtworks(year);
			const photoPane = mainpage.querySelector('.pane-photos');
			photoPane.innerHTML = createPhotos(artworks);
			// FINALIZE UI UPDATES
			initPhotoInteractions();
			onRoomShown(year, photoPane);
			// CLEAN UP LOADING STATES
			cleanUpLoadingStates()
		} else {
			cleanUpLoadingStates()
		}
	} else if (source === 'more') {
		// PREP FOR NEW DATA
		preloader.classList.add('loading');
		exhibitMoreBtn.classList.add('loading');
		mainpage.classList.remove('show-exhibit');
		mainpage.querySelectorAll('.photo').forEach(photo => photo.remove());
		timeline.classList.remove('hide');

		setTimeout(async () => {
			// FETCH AND DISPLAY NEW DATA
			const artworks = await fetchArtworks(year);
			const photoPane = mainpage.querySelector('.pane-photos');
			photoPane.innerHTML = createPhotos(artworks);
			// FINALIZE UI UPDATES
			initPhotoInteractions();
			onRoomShown(year, photoPane);
			// CLEAN UP LOADING STATES
			cleanUpLoadingStates()
		}, 500);
	}

	function cleanUpLoadingStates() {
		preloader.classList.remove('loading');
		preloader.classList.remove('downloading');
		exhibitMoreBtn.classList.remove('loading');
		timeline.classList.remove('dialing');
		timeline.classList.remove('downloading');
		setTimeout(() => {
			[mainpage, navbar].forEach(el => el.classList.add('show-exhibit'));
		}, 300);
	}
}

// The original asked the Met Museum for paintings from a year.
// Here every "artwork" is one of our photos (or the letter) for that date.
export async function fetchArtworks(id) {
	const stop = getStop(id);
	if (!stop) return [];

	const loads = stop.photos.map((src, i) => {
		const isLetter = src === 'letter';
		const sp = specialFromSrc(src);
		if (sp) {
			const def = SPECIALS[sp.kind];
			return Promise.resolve({
				objectID: `${stop.id}-${i + 1}`, special: sp.kind, arg: sp.arg, priority: def.priority,
				primaryImageSmall: '', date: stop.date,
				title: def.title(sp.arg), caption: def.caption(sp.arg), medium: def.medium,
				number: `No. ${i + 1} of ${stop.photos.length}`, note: sp.kind === 'question' ? '' : stop.note,
			});
		}
		const artwork = {
			objectID: `${stop.id}-${i + 1}`,
			isLetter,
			letter: isLetter ? LETTER : '',
			primaryImageSmall: isLetter ? '' : src,
			date: stop.date,
			title: isLetter ? 'A Letter For You' : stop.title,
			caption: isLetter ? 'Read it slowly. Every word is yours.' : stop.caption,
			medium: isLetter ? 'Ink on paper' : 'Photograph',
			number: `No. ${i + 1} of ${stop.photos.length}`,
			note: stop.note,
			priority: isLetter ? 10 : 1,
		};
		if (isLetter) return Promise.resolve(artwork);
		// Wait for the photo so it appears already loaded, like the original's fetch
		const img = new Image();
		img.src = src;
		return img.decode().then(() => artwork, () => artwork);
	});

	return Promise.all(loads);
}
