// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import type { MatchRecord } from '../rules/matchRecord'
import { claimGuestMatches, HISTORY_LIMIT, keepMatch, localMatches } from './matchHistory'
import { averageBuilt, summarize, winsAgainstLosses } from './statistics'

const match = (over: Partial<MatchRecord> = {}): MatchRecord => ({
  id: 'm',
  at: 1,
  online: false,
  modeId: 'normal',
  players: 2,
  place: 1,
  score: 50,
  links: 4,
  sales: 2,
  loans: 1,
  built: { cotton: 2, coal: 1, iron: 0, port: 1, shipyard: 0 },
  ...over,
})

describe('statistics', () => {
  it('sums up matches; the even share follows how many played', () => {
    expect(summarize([])).toBeNull()
    expect(summarize([match(), match({ players: 4, place: 3, score: 20 })])).toEqual({ matches: 2, wins: 1, winRate: 0.5, evenShare: 0.375, averagePlace: 2, averageScore: 35, bestScore: 50 })
  })

  it('averages buildings, and compares wins with the rest once there are 3 of each', () => {
    expect(averageBuilt([match(), match({ built: { cotton: 0, coal: 0, iron: 0, port: 0, shipyard: 1 } })]).find((b) => b.industry === 'cotton')).toEqual({ industry: 'cotton', average: 1 })
    const lost = match({ place: 2, sales: 0 })
    expect(winsAgainstLosses([match(), match(), match(), lost, lost])).toBeNull()
    expect(winsAgainstLosses([match(), match(), match(), lost, lost, lost])?.find((r) => r.habit === 'sales')).toEqual({ habit: 'sales', won: 2, lost: 0 })
  })
})

describe('matches kept on this device', () => {
  beforeEach(() => localStorage.clear())

  it('keeps each player’s apart, and gives a guest’s to the account they log in to', () => {
    keepMatch(null, match({ id: 'guest' }))
    keepMatch('ada', match({ id: 'ada' }))
    expect(localMatches(null).map((m) => m.id)).toEqual(['guest'])
    claimGuestMatches('ada')
    expect(localMatches(null)).toEqual([])
    expect(localMatches('ada').map((m) => m.id)).toEqual(['guest', 'ada'])
    expect(localMatches('bob')).toEqual([])
  })

  it('drops the oldest over the limit, and anything unreadable', () => {
    localStorage.setItem('bronze.history', JSON.stringify([{ nonsense: true }, ...Array.from({ length: HISTORY_LIMIT }, (_, i) => ({ ...match({ id: `m${i}` }), owner: null }))]))
    keepMatch(null, match({ id: 'new' }))
    const kept = localMatches(null)
    expect(kept).toHaveLength(HISTORY_LIMIT)
    expect([kept[0].id, kept.at(-1)!.id]).toEqual(['m1', 'new'])
  })
})
