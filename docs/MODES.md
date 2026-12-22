# Normal, Blitz and Bullet

The rules are the same in all three (docs/RULES.md). The numbers are in
`src/rules/config/modes.ts` and `src/rules/config/game.ts` (clocks); the towns
each mode closes are the `ring` of each location in `src/data/board.json`.

| | Normal | Blitz | Bullet |
|---|---|---|---|
| Towns to build in | 19 | 15 | 10 |
| Rounds per era | from the deck (8–10) | 6 | 4 |
| Cards in hand | 8 | 6 | 4 |
| Starting money | £30 | £40 | £40 |
| Clock each, 2 / 3 / 4 players | 20:00 | 10:00 / 7:00 / 5:20 | 4:00 / 2:30 / 1:45 |
| Added after each turn | 20 s | 10 s | 5 s |
| Longest possible game | – | 30 min | 10 min |

"Longest possible" is every player using their whole clock, plus the pause for
the canal era's scoring. `src/rules/modes.test.ts` checks it. Normal's clock
only runs online.

A player who runs out of time doesn't stop the game: a computer plays their
seat from there, and they finish last.

## How the numbers were chosen

`scripts/simulate-modes.ts` lets Normal-level computers play each other many
times and prints averages. A mode was judged by how often a player had nothing
better to do than pass, how far apart first and last end up, and whether going
first decides the game.

- **Rounds, not the deck, set the length.** Only as many cards as the rounds
  need stay in the deck, so everyone gets the same number of turns.
- **The hand is even.** With 5 cards some players ran out a turn before others.
- **A small hand in Bullet.** With 6 cards up to 24% of actions were passes, as
  the last cards of the era fit nowhere. With 4 it is 3–6%.
- **£40 to start.** With £30 Blitz for two had 27% passes: there are too few
  rounds to grow out of being poor. £50 made loans pointless.
- **No cards for buildings that have no space** on the smaller map.

| Chosen settings | Passes | Winner's points | Starter wins |
|---|---|---|---|
| Bullet, 2 / 3 / 4 players | 6% / 3% / 4% | 22 / 33 / 38 | 43% / 36% / 23% |
| Blitz, 2 / 3 / 4 players | 12% / 2% / 1% | 45 / 72 / 75 | – |
| Normal, 2 / 3 / 4 players | 35% / 18% / 8% | 52 / 101 / 108 | – |

These are 60–70 games for each Bullet row and 24 for each Blitz row, played by
computers, so they are a guide and not a law: people play differently.

To run it: bundle the script with rolldown and run it with Node (the command is
at the top of the script).
