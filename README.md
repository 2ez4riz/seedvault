# SEEDVAULT — nothing strikes the turn it is sown

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/2ez4riz/seedvault/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/2ez4riz/seedvault/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A complete, original roguelike deckbuilder in one static HTML file — offline,
keyboard + mouse, no assets, no network requests. Built for the make.fun
bounty **"Make the best roguelike deckbuilder game"** ($100, 50 places).

## The rule

**Nothing strikes the turn it is sown.** Your attacks arrive as seeds. Every
card in your hand grows at end of turn — **Seed → Sprout → Bloom** — and its
numbers grow with it: a Thorn Seed deals 4, then 8, then 12. But a card left
at full bloom **rots tonight**: exhausted, and it costs you 2 HP. Every turn
is the same question — harvest now, or let it grow and risk the rot?

- **48 card forms** — 16 species × 3 growth stages, generated from one table:
  attacks (Thorn Seed, Sunpetal, Ember Acorn, Widow Ivy…), skills (Barkshield,
  Compost, Grafting Knife…) and powers (Photosynthesis, Deep Roots, Pollen Storm).
- **36 enemy variants** — 12 species × 3 seasons (Spring / High Summer /
  First Frost), each with a readable intent cycle shown one move ahead:
  attacks, guards, Rot curses, strength growth, gold bills and theft.
- **24 relics**, a **12-row branching map** (fights, elites, glasshouse rests,
  the Mole's Market) ending at **the Harvester**, card rewards after every
  fight, gold, block that halves overnight, and a deck that starts every
  combat as seeds again.
- **Shown in the screenshots:** deck / draw / discard piles, a five-card hand
  with growth pips and rot warnings, the sun-orb energy counter, enemies with
  intent bubbles (current + next), and the room map that ends the run.

## Play

Open `game/index.html` in desktop Chrome. Click a card (or press 1–5) to
harvest it, End Turn (or Space) to grow your hand. Screenshot states:
`?shot=combat|map|reward|boss&seed=7`.

## Hand-in

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original idea, names and art; no commercial game copied.
