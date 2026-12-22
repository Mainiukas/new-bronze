import { describe, expect, it } from 'vitest'
import { BOARD } from '../data/board'
import { townsInMode } from '../data/modeFacts'
import { chooseAction } from './ai'
import { SCORING_PAUSE_MS, timeControl } from './config/game'
import { MODE_RULES } from './config/modes'
import { applyAction, createGame, currentPlayerId, roundsInEra } from './engine'
import { BRASS_MAP } from './map'
import { flagSeat, mapRingFor, parseSavedMatch, roundsPerEra, settleMatch, startBrassMatch, summarizeMatch } from './match'
import { matchRecord, parseMatchRecord } from './matchRecord'
import { RULES_DATA } from './rulesData'

const ctx = { data: RULES_DATA, map: BRASS_MAP }
const seats = (n: number, isAI = true) => Array.from({ length: n }, (_, i) => ({ name: `P${i}`, isAI, aiLevel: 'easy' as const }))
const SHORT = ['blitz', 'bullet'] as const
const COUNTS = [2, 3, 4]

/** Computers play a whole match. */
function play(modeId: string, players: number, seed = 5) {
  const match = startBrassMatch(ctx, { modeId, mapId: 'wales-and-the-west', seats: seats(players), seed })
  const cards = new Array<number>(players).fill(0)
  let { state } = match
  while (!state.finished) {
    const id = currentPlayerId(state)
    const action = chooseAction(state, ctx, id)
    if ('cards' in action) cards[id] += action.cards.length
    state = applyAction(state, ctx, id, action)
  }
  return { match: { ...match, state }, cards }
}

describe('Blitz and Bullet', () => {
  it('each has fewer towns, fewer rounds and a smaller hand than the one before', () => {
    expect(['normal', 'blitz', 'bullet'].map((m) => townsInMode(m as 'normal'))).toEqual([19, 15, 10])
    expect([3, 2, 1].map((ring) => MODE_RULES[ring as 1].handSize)).toEqual([8, 6, 4])
    for (const n of COUNTS) expect(SHORT.map((m) => roundsPerEra(m, n))).toEqual([6, 4])
  })

  it('the towns left in play hang together in both eras (but for those that have no canal on the whole map either)', () => {
    for (const ring of [1, 2])
      for (const era of ['canal', 'rail']) {
        const open = new Set(BOARD.locations.filter((l) => (l.ring ?? 1) <= ring && !(era === 'canal' && l.era === 'rail')).map((l) => l.id))
        const links = BOARD.links.filter((l) => open.has(l.from) && open.has(l.to) && (l.type === 'both' || l.type === era))
        const [start] = open
        const reached = new Set([start])
        for (let grew = true; grew; ) {
          grew = false
          for (const { from, to } of links)
            if (reached.has(from) !== reached.has(to)) {
              reached.add(from).add(to)
              grew = true
            }
        }
        const linked = (id: string) => BOARD.links.some((l) => (l.from === id || l.to === id) && (l.type === 'both' || l.type === era))
        expect([...open].filter((id) => !reached.has(id) && linked(id)), `ring ${ring}, ${era}`).toEqual([])
      }
  })

  it.each(SHORT.flatMap((mode) => COUNTS.map((n) => [mode, n] as const)))('%s with %i players: two eras of the set length, and everyone gets the same number of cards', (mode, n) => {
    const { match, cards } = play(mode, n)
    const rounds = roundsPerEra(mode, n)
    expect([roundsInEra(createGame(ctx, seats(n), 5, { mapRing: mapRingFor(mode) }), 'canal'), roundsInEra(match.state, 'rail')]).toEqual([rounds, rounds])
    // Two cards a round, but one in the very first.
    expect(new Set(cards)).toEqual(new Set([rounds * 4 - 1]))
  })

  it('even if everyone uses all their time, Bullet is over in 10 minutes and Blitz in 30', () => {
    for (const [mode, limit] of [
      ['bullet', 10],
      ['blitz', 30],
    ] as const)
      for (const n of COUNTS) {
        const { baseMs, incrementMs } = timeControl(mode, n)
        const total = n * (baseMs + incrementMs * roundsPerEra(mode, n) * 2) + SCORING_PAUSE_MS
        expect(total / 60_000, `${mode}, ${n} players`).toBeLessThanOrEqual(limit)
      }
  })
})

describe('clocks on this device', () => {
  const start = (modeId: string) => startBrassMatch(ctx, { modeId, mapId: 'wales-and-the-west', seats: seats(3, false), seed: 9 })

  it('Blitz and Bullet have them, Normal doesn’t, and they’re saved with the match', () => {
    expect(start('normal').clocks).toBeUndefined()
    expect(start('bullet').clocks).toEqual([150_000, 150_000, 150_000])
    const saved = { ...start('blitz'), clocks: [1, 2, 3], flagged: [1] }
    expect(parseSavedMatch(JSON.parse(JSON.stringify(saved)))).toMatchObject({ clocks: [1, 2, 3], flagged: [1] })
    expect(parseSavedMatch({ ...saved, clocks: ['x'] })?.clocks).toBeUndefined()
  })

  it('out of time: a computer plays on, and the player finishes last and still gets their result', () => {
    const flagged = flagSeat(start('bullet'), 0)
    expect(flagged.state.players[0].isAI).toBe(true)
    expect(flagged.clocks![0]).toBe(0)
    const done = settleMatch({ ...flagged, state: { ...flagged.state, finished: true, ranking: [0, 2, 1] } })
    expect(done.state.ranking).toEqual([2, 1, 0])
    expect(summarizeMatch(done)).toMatchObject({ won: false, placement: 3 })
  })
})

describe('match records (Statistics)', () => {
  it('reads what a player did off the match’s log', () => {
    const { state } = play('bullet', 3).match
    const about = { id: 'm', at: 1, online: false, modeId: 'bullet', place: state.ranking!.indexOf(1) + 1 }
    const record = matchRecord(state, 1, about)
    expect(record).toMatchObject({ ...about, players: 3, score: state.players[1].vp })
    expect(Object.values(record.built).reduce((a, b) => a + b, 0)).toBe(state.log.filter((e) => e.kind === 'build' && e.player === 1).length)
    expect(parseMatchRecord(JSON.parse(JSON.stringify(record)))).toEqual(record)
    for (const bad of [null, 'x', {}, { ...record, place: 0 }, { ...record, score: 'many' }]) expect(parseMatchRecord(bad)).toBeNull()
  })
})
