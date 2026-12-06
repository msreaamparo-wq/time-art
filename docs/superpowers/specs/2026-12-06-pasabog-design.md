# Pasabog: nine more surprises (design, approved "go" on 2026-12-06)

Intent: make the anniversary gallery unforgettable for Rea's boyfriend, in the gallery's own style
(cream cards, gold ridge frames, Cinzel and Homemade Apple fonts), without cluttering it.

| # | Feature | Where |
|---|---|---|
| 1 | Anniversary Day mode: fireworks, gold "today" banner, petals | Any Dec 19 (Manila time), also previewable with `?preview=anniversary-day` |
| 2 | Grand opening: dark room, three spotlights switch on, "Now showing: The Year of Us" | After the ticket is torn |
| 3 | Voice note "Press to listen" (pauses the song while playing) | Dec 19 wall, hidden until `VOICE_NOTE` is set |
| 4 | Photo booth "You, today": camera, 3-2-1, flash, framed on the wall, saved on his device only | Future Wing |
| 5 | Love coupons: 5 coupons, tap to redeem, REDEEMED stamp, "screenshot and send it to me" | Future Wing |
| 6 | Scratch card: gold foil scratched with a finger reveals `SCRATCH_REVEAL` | Dec 19 wall |
| 7 | Guess the month: 10 rounds from monthsary photos, score line at the end | Pill on the welcome screen |
| 8 | Secret heart: hold 3 s to reveal `SECRET_PHOTO` (or a "still developing" note) | Welcome screen, right edge |
| 9 | UI polish: heart cursor on desktop, gold glow on frame hover | Everywhere |

Calls made: specials live in existing rooms (dial unchanged); coupons written by Claude; game ignores hearts.
Placeholders: scratch text "Dinner date on me. You pick the place. 💙"; voice and secret photo wait for Rea.
Anti-goals: no clutter on the walls, nothing uploaded anywhere (camera photo stays in the browser), respect reduced motion.
