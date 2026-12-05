# Time-Art: Our Anniversary Gallery (design)

## Intent
An anniversary gift website for Rea's partner for their 1st anniversary (Dec 19, 2026).
It reuses the feel of the "time-traveling art gallery" CodePen (a draggable time dial,
artworks hung in frames, a blurred backdrop and a loader), but every artwork is one of their own photos and
every stop on the dial is a date in their story. The goal is for it to be memorable and personal.

## Goals
- A dial you drag through their dates. Each stop shows that chapter's photos as framed paintings with a museum-style label (date, title, caption).
- A final stop, "Dec 19 · 1 Year", with a big framed "yes" photo, all of the year's photos floating around it, blue tulips and a letter that types itself out.
- Everything is visible right away (no lock).
- Blue theme (blue tulips, 💙), matching the love story site.
- Works well on phones (he will likely open it from a Messenger link).

## Non-goals and anti-goals
- No Met Museum API and no stock art.
- No bundled copyrighted audio. A "Play our song" button links out to "Best Part" (Daniel Caesar).
- It must not look like a generic template.

## Approaches
- **Chosen: rebuild from scratch as a static site (HTML/CSS/JS), deployed on Vercel.** It keeps the template's feel with full control and has no build step.
- Edit the minified CodePen bundle: rejected because it is fragile and tied to the Met API.
- React/Vite: rejected as unnecessary overhead.

## Stops (from the love story site)
| # | Dial label | Title | Photos |
|---|---|---|---|
| 1 | Nov 19 | The Beginning | nov19-01, nov19-02 |
| 2 | Dec 19 | She Asked, He Said Yes | dec19-yes |
| 3 | Jan 23 | Our first little chapter | month-01a, month-01b |
| 4 | Feb 14 | Another reason to smile | month-02a |
| 5 | Mar 25 | Getting comfortable | month-03a |
| 6 | Apr 15 | More of us | month-04 |
| 7 | May 15 | Halfway there | month-05a |
| 8 | Jun 30 | Choosing each other | month-06a |
| 9 | Jul 15 | Another chapter of us | month-07a |
| 10 | Aug 27 | Almost nine months | month-08a |
| 11 | Dec 19 · 1 Year | Happy Anniversary | finale (all photos + blue-tulip-bouquet) |

Months 9 to 12 are skipped until Rea provides photos (each would be one new row).

## Letter (English draft, Rea to edit)
> To my love,
> A year ago I asked, and you said yes. Since then, every month has become a new room
> in this little gallery of ours. Some are loud, some are quiet, and all of them are ours.
> Thank you for choosing me on the easy days and the hard ones, and for making ordinary
> days feel like something worth framing.
> This is only the first wing. There are so many walls left to fill, and I want to fill
> every one of them with you.
> Happy 1st anniversary. 💙
> — Rea

## Delivery
- Photos copied from our-love-story-12-19.vercel.app into `assets/images/`.
- Push to github.com/msreaamparo-wq/time-art (main) and deploy as a static site on Vercel.

## Left to the builder
Exact typography, frame styles, animation timing, the loader design and dial physics, within the blue romantic-gallery look,
following the frontend-design and UX skills (reduced motion, keyboard and touch support, 375px+ layouts).
