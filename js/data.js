const img = (name) => `assets/images/${name}`;

export const STOPS = [
  { id: 'beginning', dial: 'Nov 19', date: 'November 19, 2025', title: 'The Beginning',
    caption: 'The first day we started getting to know each other.', photos: [img('nov19-01.jpg'), img('nov19-02.jpg')] },
  { id: 'yes', dial: 'Dec 19', date: 'December 19, 2025', title: 'She Asked, He Said Yes',
    caption: 'The day we became official.', photos: [img('dec19-yes.jpg')] },
  { id: 'm1', dial: 'Jan 23', date: 'January 23, 2026', title: 'Our first little chapter',
    caption: 'Month one, and already a favorite.', photos: [img('month-01a.jpg'), img('month-01b.jpg')] },
  { id: 'm2', dial: 'Feb 14', date: 'February 14, 2026', title: 'Another reason to smile',
    caption: 'Month two.', photos: [img('month-02a.jpg')] },
  { id: 'm3', dial: 'Mar 25', date: 'March 25, 2026', title: 'Getting comfortable',
    caption: 'Month three.', photos: [img('month-03a.jpg')] },
  { id: 'm4', dial: 'Apr 15', date: 'April 15, 2026', title: 'More of us',
    caption: 'Month four.', photos: [img('month-04.jpg')] },
  { id: 'm5', dial: 'May 15', date: 'May 15, 2026', title: 'Halfway there',
    caption: 'Month five.', photos: [img('month-05a.jpg')] },
  { id: 'm6', dial: 'Jun 30', date: 'June 30, 2026', title: 'Choosing each other',
    caption: 'Month six.', photos: [img('month-06a.jpg')] },
  { id: 'm7', dial: 'Jul 15', date: 'July 15, 2026', title: 'Another chapter of us',
    caption: 'Month seven.', photos: [img('month-07a.jpg')] },
  { id: 'm8', dial: 'Aug 27', date: 'August 27, 2026', title: 'Almost nine months',
    caption: 'Month eight.', photos: [img('month-08a.jpg')] },
  { id: 'anniversary', dial: 'Dec 19', sub: '1 Year', date: 'December 19, 2026', title: 'Happy Anniversary',
    caption: 'One year of us, and the first wing of this gallery.', finale: true,
    photos: [img('dec19-yes.jpg')], bouquet: img('blue-tulip-bouquet.png') },
];

export const LETTER = `To my love,

A year ago I asked, and you said yes. Since then, every month has become a new room in this little gallery of ours. Some are loud, some are quiet, and all of them are ours.

Thank you for choosing me on the easy days and the hard ones, and for making ordinary days feel like something worth framing.

This is only the first wing. There are so many walls left to fill, and I want to fill every one of them with you.

Happy 1st anniversary. 💙

— Rea`;

// Every photo of the year, used for the floating frames in the finale.
export const ALL_PHOTOS = [...new Set(STOPS.filter(s => !s.finale).flatMap(s => s.photos))];
