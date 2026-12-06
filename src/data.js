// Our year, stop by stop. Each stop is one "year" on the original dial.
const img = (name) => `/images/us/${name}`;

// Things Rea can fill in. Leave as null to hide the piece until it's ready.
export const VOICE_NOTE = null; // e.g. '/audio/voice-note.m4a'
export const SECRET_PHOTO = null; // e.g. '/images/us/secret.jpg'
export const SCRATCH_REVEAL = 'Dinner date on me. You pick the place. 💙';
export const COUPONS = [
	'One free hug, anytime',
	'Movie night, your pick',
	"I'll cook for you",
	'One whole day, just us',
	'Win any argument (once)',
];

export const STOPS = [
	{ id: 'nov19', note: "Neither of us knew it yet, but this was the first brushstroke.", dial: 'Nov 19', date: 'November 19, 2025', title: 'The Beginning',
		caption: 'How it all started.', tone: 'dawn',
		photos: [img('nov19-01.jpg'), img('nov19-02.jpg'), img('nov19-03.jpg')] },
	{ id: 'dec19', note: "The bravest thing she ever did. The best yes he ever gave.", dial: 'Dec 19', date: 'December 19, 2025', title: 'She Asked, He Said Yes',
		caption: 'She asked, and he said yes.', tone: 'rose',
		photos: [img('dec19-yes.jpg')] },
	{ id: 'jan23', note: "Month one: still a little nervous, already sure.", dial: 'Jan 23', date: 'January 23, 2026', title: 'Our First Little Chapter',
		caption: 'Our first little chapter together.', tone: 'sky',
		photos: [img('month-01a.jpg'), img('month-01b.jpg')] },
	{ id: 'feb14', note: "A Valentine's month, and somehow every day felt like one.", dial: 'Feb 14', date: 'February 14, 2026', title: 'Another Reason to Smile',
		caption: 'Another month, another reason to smile.', tone: 'blush',
		photos: [img('month-02a.jpg'), img('month-02b.jpg')] },
	{ id: 'mar25', note: "The month even the quiet moments got comfortable.", dial: 'Mar 25', date: 'March 25, 2026', title: 'Getting Comfortable',
		caption: 'Getting comfortable.', tone: 'lilac',
		photos: [img('month-03a.jpg'), img('month-03b.jpg')] },
	{ id: 'apr15', note: "Proof that one photo can hold a whole month.", dial: 'Apr 15', date: 'April 15, 2026', title: 'More of Us',
		caption: 'More of us.', tone: 'mint',
		photos: [img('month-04.jpg')] },
	{ id: 'may15', note: "Halfway to a year, and nowhere near halfway done.", dial: 'May 15', date: 'May 15, 2026', title: 'Halfway There',
		caption: 'Halfway there.', tone: 'sky',
		photos: [img('month-05a.jpg'), img('month-05b.jpg'), img('month-05c.jpg')] },
	{ id: 'jun30', note: "Choosing you is the easiest decision I keep making.", dial: 'Jun 30', date: 'June 30, 2026', title: 'Choosing Each Other',
		caption: 'Choosing each other.', tone: 'rose',
		photos: [img('month-06a.jpg'), img('month-06b.jpg'), img('month-06c.jpg')] },
	{ id: 'jul15', note: "Some chapters are loud. This one just felt like home.", dial: 'Jul 15', date: 'July 15, 2026', title: 'Another Chapter of Us',
		caption: 'Another chapter of us.', tone: 'lilac',
		photos: [img('month-07a.jpg'), img('month-07b.jpg'), img('month-07c.jpg')] },
	{ id: 'aug27', note: "Almost nine months, and still my favorite person to stand next to.", dial: 'Aug 27', date: 'August 27, 2026', title: 'Almost Nine Months',
		caption: 'Almost nine months.', tone: 'mint',
		photos: [img('month-08a.jpg'), img('month-08b.jpg'), img('month-08c.jpg'), img('month-08d.jpg')] },
	{ id: 'anniversary', note: "The first wing is finished. The museum is not.", dial: 'Dec 19 ♡', date: 'December 19, 2026', title: 'Happy 1st Anniversary',
		caption: 'One year of us, and the first wing of this gallery.', tone: 'tulip', finale: true,
		photos: ['letter', img('dec19-yes.jpg'), img('blue-tulip-bouquet.png'), 'scratch', 'question', ...(VOICE_NOTE ? ['voice'] : [])] },
];

export const LETTER = `To my love,

A year ago I asked, and you said yes. Since then, every month has become a new room in this little gallery of ours. Some are loud, some are quiet, and all of them are ours.

Thank you for choosing me on the easy days and the hard ones, and for making ordinary days feel like something worth framing.

This is only the first wing. There are so many walls left to fill, and I want to fill every one of them with you.

Happy 1st anniversary. 💙

— Rea`;


// A room from the future, past "Today" on the dial
export const FUTURE = {
	id: 'future', dial: '2027 ✦', date: 'December 19, 2027', title: 'The Future Wing',
	caption: 'Frames saved for the photos we haven\'t taken yet.', tone: 'future', future: true,
	note: 'Some of the best pieces in this gallery haven\'t happened yet.',
	photos: [
		'capsule',
		'booth',
		'coupons',
		'reserved:Our second anniversary',
		"reserved:A place we haven't been yet",
	],
};

export const getStop = (id) => (id === FUTURE.id ? FUTURE : STOPS.find((s) => s.id === id));

// The time capsule opens on our 2nd anniversary (Dec 19, 2027, 00:00 in the Philippines)
export const CAPSULE_OPENS = Date.UTC(2027, 11, 18, 16, 0, 0);
export const CAPSULE_MESSAGE = `If you're reading this, we made it to two. I knew we would. Let's go hang some new photos. 💙\n\n— Rea, writing to you from Year One`;

// Together since the day she asked and he said yes (Dec 19, 2025, 00:00 in the Philippines)
export const TOGETHER_SINCE = Date.UTC(2025, 11, 18, 16, 0, 0);

// One hidden heart in every month room
export const HEART_ROOMS = STOPS.filter((s) => !s.finale).map((s) => s.id);

export const SECRET_MESSAGE = `You found all ten. Of course you did. You always find me, even on the days I'm hard to find.`;
