# Our Time-traveling Love Gallery

A gallery of our first year together, from Nov 19, 2025 to our 1st anniversary on Dec 19, 2026.
Drag the dial at the bottom to travel through the dates. Click a photo to open it, drag photos around,
and click the label at the top to rehang a room. The last room holds a letter.

Based on [GoghWithTheFlow](https://github.com/notbigmuzzy/goghwiththeflow) (the "Time-Traveling Art Gallery")
by notbigmuzzy, licensed GPL-2.0. Changes: the Met Museum paintings were replaced with our own photos
(`src/data.js`, `public/images/us/`), era music was removed in favor of our song, played in-page through the official YouTube embed,
the dial shows our dates, and the last room holds a letter.

- `npm install`, then `npm run dev` to preview and `npm run build` to build
- `npm test` checks that every photo in `src/data.js` exists
- Add a month: put photos in `public/images/us/` and add a stop to `STOPS` in `src/data.js`
