/** The sums behind the Statistics page. */

import { INDUSTRY_IDS, type Industry } from './board'
import type { MatchRecord } from '../rules/matchRecord'

export interface Summary {
  matches: number
  wins: number
  /** 0–1. */
  winRate: number
  /** What an even share of wins would be, given how many players each match had (0–1). */
  evenShare: number
  averagePlace: number
  averageScore: number
  bestScore: number
}

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length

/** Null without matches. */
export function summarize(matches: readonly MatchRecord[]): Summary | null {
  if (!matches.length) return null
  const wins = matches.filter((m) => m.place === 1).length
  return {
    matches: matches.length,
    wins,
    winRate: wins / matches.length,
    evenShare: mean(matches.map((m) => 1 / m.players)),
    averagePlace: mean(matches.map((m) => m.place)),
    averageScore: mean(matches.map((m) => m.score)),
    bestScore: Math.max(...matches.map((m) => m.score)),
  }
}

/** How many of each building the player puts up in an average match. */
export function averageBuilt(matches: readonly MatchRecord[]): { industry: Industry; average: number }[] {
  return INDUSTRY_IDS.map((industry) => ({ industry, average: matches.length ? mean(matches.map((m) => m.built[industry])) : 0 }))
}

/** Matches needed on each side before won and lost ones are compared. */
export const COMPARE_MIN = 3

export type Habit = 'buildings' | 'links' | 'sales' | 'loans'
const HABITS: Record<Habit, (m: MatchRecord) => number> = {
  buildings: (m) => Object.values(m.built).reduce((a, b) => a + b, 0),
  links: (m) => m.links,
  sales: (m) => m.sales,
  loans: (m) => m.loans,
}

/** What the player does in an average match they win, and in one they don't. Null until there are enough of both. */
export function winsAgainstLosses(matches: readonly MatchRecord[]): { habit: Habit; won: number; lost: number }[] | null {
  const won = matches.filter((m) => m.place === 1)
  const lost = matches.filter((m) => m.place > 1)
  if (won.length < COMPARE_MIN || lost.length < COMPARE_MIN) return null
  return (Object.keys(HABITS) as Habit[]).map((habit) => ({ habit, won: mean(won.map(HABITS[habit])), lost: mean(lost.map(HABITS[habit])) }))
}
