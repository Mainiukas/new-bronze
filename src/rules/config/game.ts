/**
 * The game's fixed numbers, as the rulebook states them (docs/RULES.md): setup,
 * actions, link and loan costs, end scoring. The tile, track, market and card
 * numbers are in the other config files (tiles.ts from docs/TILES.md,
 * markets.ts, distantMarket.ts, cards.ts). All of these are checked.
 */

/** §1 Setup. */
export const START_MONEY = 30
export const START_INCOME_SPACE = 10
export const HAND_SIZE = 8
export const MIN_PLAYERS = 2
export const MAX_PLAYERS = 4

/*
 * §2 Rounds per era (8 / 9 / 10 with 4 / 3 / 2 players) aren't a number here:
 * an era lasts until the hands are played out, so they follow from the deck
 * sizes in cards.ts (see roundsInEra in engine.ts).
 */
/** §2 Canal era round 1: 1 action each; every other turn 2. */
export const FIRST_ROUND_ACTIONS = 1
export const ACTIONS_PER_TURN = 2

/** §3 Network. */
export const CANAL_COST = 3
export const RAIL_COST = 5
export const DOUBLE_RAIL_COST = 15
export const COAL_PER_RAIL = 1

/** §3 Develop: iron per tile removed. */
export const IRON_PER_DEVELOP = 1

/** §3 Loan: amount → income levels lost. Not below this income. */
export const LOANS = { 10: 1, 20: 2, 30: 3 } as const
export const MIN_INCOME = -10

/** §2 Selling tiles to cover negative income: this share of the tile's £ cost, rounded down. */
export const SHORTFALL_TILE_SHARE = 0.5

/** §6 End of game: +1 VP per this many £. */
export const MONEY_PER_VP = 10

/*
 * Online play (the game server): the chess clock per player, timeouts and
 * disconnections.
 */

/**
 * The chess clock (Normal): each player has 20 minutes for the whole game, and
 * 20 seconds are added once their turn (all its actions) is confirmed. It runs
 * only during their own turn; the game server keeps it.
 */
export const CLOCK = { clockSeconds: 1200, incrementSeconds: 20 } as const

export interface TimeControl {
  /** Each player's clock for the whole game… */
  readonly baseMs: number
  /** …and the time added after each of their turns. */
  readonly incrementMs: number
}

const perPlayer = (seconds: number, increment: number): TimeControl => ({ baseMs: seconds * 1000, incrementMs: increment * 1000 })

/**
 * The clocks by mode and number of players. In Blitz and Bullet, more players
 * means less time each, so that everyone using all of theirs still ends the
 * game on time: Bullet within 10 minutes, Blitz within 30 (modes.test.ts).
 */
const TIME_CONTROLS: Readonly<Record<'normal' | 'blitz' | 'bullet', Readonly<Record<2 | 3 | 4, TimeControl>>>> = {
  normal: { 2: perPlayer(CLOCK.clockSeconds, CLOCK.incrementSeconds), 3: perPlayer(CLOCK.clockSeconds, CLOCK.incrementSeconds), 4: perPlayer(CLOCK.clockSeconds, CLOCK.incrementSeconds) },
  blitz: { 2: perPlayer(600, 10), 3: perPlayer(420, 10), 4: perPlayer(320, 10) },
  bullet: { 2: perPlayer(240, 5), 3: perPlayer(150, 5), 4: perPlayer(105, 5) },
}

export const timeControl = (mode: 'normal' | 'blitz' | 'bullet', players: number): TimeControl => TIME_CONTROLS[mode][Math.max(2, Math.min(4, players)) as 2 | 3 | 4]

/** The clock is frozen this long while the era's scoring is shown. */
export const SCORING_PAUSE_MS = 10_000

/** Under this, a clock shows amber… */
export const CLOCK_LOW_MS = 2 * 60_000
/** …and under this, red (pulsing). */
export const CLOCK_CRITICAL_MS = 30_000
/** On the shorter modes' clocks: under these shares of the whole clock, if that's less. */
export const CLOCK_LOW_SHARE = 0.25
export const CLOCK_CRITICAL_SHARE = 0.1

/** A player who hasn't been heard from for this long is disconnected… */
export const CONNECTION_LOST_MS = 30_000
/** …and after this grace time a bot plays their seat until they come back. */
export const DISCONNECT_GRACE_MS = 120_000

/**
 * How long a bot "thinks" before a move (ms), so it plays like a person rather than all at once: a
 * longer look at the start of its turn, a shorter one for its second action, and now and then a longer
 * pause. `random` is a number in [0, 1) each time.
 */
export const BOT_THINK = {
  firstOfTurn: [1600, 3400],
  later: [900, 1900],
  /** Sometimes it hesitates: this share of moves gets the extra pause. */
  pauseChance: 0.12,
  pause: [1200, 2800],
  /** Quicker in the shorter modes. */
  pace: { normal: 1, blitz: 0.75, bullet: 0.5 },
} as const

export function botThinkTime(firstOfTurn: boolean, random: () => number = Math.random, mode: 'normal' | 'blitz' | 'bullet' = 'normal'): number {
  const [lo, hi] = firstOfTurn ? BOT_THINK.firstOfTurn : BOT_THINK.later
  let ms = lo + (hi - lo) * random()
  if (random() < BOT_THINK.pauseChance) ms += BOT_THINK.pause[0] + (BOT_THINK.pause[1] - BOT_THINK.pause[0]) * random()
  return Math.round(ms * BOT_THINK.pace[mode])
}
