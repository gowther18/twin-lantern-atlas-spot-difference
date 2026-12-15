# Twin Lantern Atlas — Spot the Difference

An original spot-the-difference game for desktop Chrome, built for the make.fun
bounty `best-spot-the-difference-game-20261215-0400`.

## Honest counts

- **24 scenes** across **6 themed worlds** (Lantern Harbor, Firefly Forest,
  Spice Market, Star Observatory, Clockwork Garden, Winter Village), 4 scenes each
- **180 differences** in total (6, 7, 8, then 9 per scene inside each world)
- **4 modes**: Classic, Timed Rush (90s, +8s per find), Zen (no clock), Daily Atlas (seeded)
- Hints with a pulsing lantern beacon, 2.1× magnifier lens, combo streaks, mistake
  penalties, 1–3 star ratings, an atlas level map with unlocks and saved progress,
  and synthesised WebAudio sound effects (no audio files)

All art is original procedural canvas painting drawn in code — no image files,
no fonts, no libraries, no network requests. The two pictures are near-identical
by construction: the right panel replays the same seeded scene with the planned
differences applied (recolour, vanished, extra object, flipped, resized, pattern).

## Play

Serve `game/` with any static HTTP server and open `index.html`, e.g.
`python3 -m http.server -d game 8080`, then visit http://localhost:8080.

- Mouse: click either picture to mark a difference; buttons along the bottom
- Keyboard: arrows/WASD move the reticle, Enter/Space marks, Tab switches picture,
  H hint, M magnifier lens, 1–6 jump to a world, [ ] change scene, Esc/P pause

## Handing in

`node main.ts` copies `game/` and `screenshots/` to `/output` (or
`MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via the kit's
`vendor/makefun-game.ts`, unchanged.

MIT licensed. Original names, art, sounds and scenes.

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gowther18/twin-lantern-atlas-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gowther18/twin-lantern-atlas-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
