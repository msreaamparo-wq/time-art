// Our year, stop by stop. Each stop is one "year" on the original dial.
const img = (name) => `/images/us/${name}`;

export const STOPS = [
	{ id: 'nov19', dial: 'Nov 19', date: 'November 19, 2025', title: 'The Beginning',
		caption: 'How it all started.', tone: 'dawn',
		photos: [img('nov19-01.jpg'), img('nov19-02.jpg'), img('nov19-03.jpg')] },
	{ id: 'dec19', dial: 'Dec 19', date: 'December 19, 2025', title: 'She Asked, He Said Yes',
		caption: 'She asked, and he said yes.', tone: 'rose',
		photos: [img('dec19-yes.jpg')] },
	{ id: 'jan23', dial: 'Jan 23', date: 'January 23, 2026', title: 'Our First Little Chapter',
		caption: 'Our first little chapter together.', tone: 'sky',
		photos: [img('month-01a.jpg'), img('month-01b.jpg')] },
	{ id: 'feb14', dial: 'Feb 14', date: 'February 14, 2026', title: 'Another Reason to Smile',
		caption: 'Another month, another reason to smile.', tone: 'blush',
		photos: [img('month-02a.jpg'), img('month-02b.jpg')] },
	{ id: 'mar25', dial: 'Mar 25', date: 'March 25, 2026', title: 'Getting Comfortable',
		caption: 'Getting comfortable.', tone: 'lilac',
		photos: [img('month-03a.jpg'), img('month-03b.jpg')] },
	{ id: 'apr15', dial: 'Apr 15', date: 'April 15, 2026', title: 'More of Us',
		caption: 'More of us.', tone: 'mint',
		photos: [img('month-04.jpg')] },
	{ id: 'may15', dial: 'May 15', date: 'May 15, 2026', title: 'Halfway There',
		caption: 'Halfway there.', tone: 'sky',
		photos: [img('month-05a.jpg'), img('month-05b.jpg'), img('month-05c.jpg')] },
	{ id: 'jun30', dial: 'Jun 30', date: 'June 30, 2026', title: 'Choosing Each Other',
		caption: 'Choosing each other.', tone: 'rose',
		photos: [img('month-06a.jpg'), img('month-06b.jpg'), img('month-06c.jpg')] },
	{ id: 'jul15', dial: 'Jul 15', date: 'July 15, 2026', title: 'Another Chapter of Us',
		caption: 'Another chapter of us.', tone: 'lilac',
		photos: [img('month-07a.jpg'), img('month-07b.jpg'), img('month-07c.jpg')] },
	{ id: 'aug27', dial: 'Aug 27', date: 'August 27, 2026', title: 'Almost Nine Months',
		caption: 'Almost nine months.', tone: 'mint',
		photos: [img('month-08a.jpg'), img('month-08b.jpg'), img('month-08c.jpg'), img('month-08d.jpg')] },
	{ id: 'anniversary', dial: 'Dec 19 ♡', date: 'December 19, 2026', title: 'Happy 1st Anniversary',
		caption: 'One year of us, and the first wing of this gallery.', tone: 'tulip', finale: true,
		photos: ['letter', img('dec19-yes.jpg'), img('blue-tulip-bouquet.png')] },
];

export const LETTER = `To my love,

A year ago I asked, and you said yes. Since then, every month has become a new room in this little gallery of ours. Some are loud, some are quiet, and all of them are ours.

Thank you for choosing me on the easy days and the hard ones, and for making ordinary days feel like something worth framing.

This is only the first wing. There are so many walls left to fill, and I want to fill every one of them with you.

Happy 1st anniversary. 💙

— Rea`;

export const SONG_URL = 'https://www.youtube.com/results?search_query=Best+Part+Daniel+Caesar';

export const getStop = (id) => STOPS.find((s) => s.id === id);
