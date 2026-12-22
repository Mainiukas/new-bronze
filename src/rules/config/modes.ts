/**
 * What the shorter modes change. Normal is the rulebook's game; Blitz and
 * Bullet play the same rules on fewer towns, with fewer rounds, a smaller
 * hand and more starting money (docs/MODES.md has the simulations behind the
 * numbers). A game knows its mode by its map ring: 3 = the whole map
 * (Normal), 2 = without the outer towns (Blitz), 1 = the core (Bullet).
 */

import { HAND_SIZE, START_MONEY } from './game.ts'

export type MapRing = 1 | 2 | 3

export interface ModeRules {
  readonly handSize: number
  readonly startMoney: number
  /** Rounds in each era. Null: they follow from the deck, as the rulebook has it. */
  readonly rounds: number | null
  /** Rail era: cards per player still in the deck when loans stop. */
  readonly markerCards: number
}

export const MODE_RULES: Readonly<Record<MapRing, ModeRules>> = {
  3: { handSize: HAND_SIZE, startMoney: START_MONEY, rounds: null, markerCards: 2 },
  2: { handSize: 6, startMoney: 40, rounds: 6, markerCards: 2 },
  1: { handSize: 4, startMoney: 40, rounds: 4, markerCards: 1 },
}

/** Cards each player plays in an era of a short mode: 2 a round, but only 1 in the canal era's first round. */
export const cardsPerPlayer = (era: 'canal' | 'rail', rounds: number) => rounds * 2 - (era === 'canal' ? 1 : 0)
