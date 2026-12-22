/**
 * A Brass match as the app keeps it: the rules state plus the lobby's mode
 * and map, saved after every move so Continue resumes exactly there.
 */

import type { MatchSummary } from '../data/achievements'
import { getGameMode, isGameModeId, type GameModeConfig } from '../data/gameModes'
import { buildDeck, cardsRemoved, roundsFor } from './config/cards'
import { ACTIONS_PER_TURN, FIRST_ROUND_ACTIONS, MAX_PLAYERS, MIN_PLAYERS } from './constants'
import { MODE_RULES, type MapRing } from './config/modes'
import { timeControl } from './config/game'
import { createGame, type RulesContext, type SeatSetup } from './engine'
import { BRASS_MAP } from './map'
import { RULES_VERSION, type GameState } from './state'

export interface BrassMatch {
  readonly kind: 'brass'
  readonly modeId: string
  readonly mapId: string
  readonly state: GameState
  /** Blitz and Bullet: the time each player has left (ms), as of the start of this position. */
  readonly clocks?: readonly number[]
  /** Players who ran out of time: a computer plays on for them, and they finish last. */
  readonly flagged?: readonly number[]
}

export interface NewMatch {
  readonly modeId: string
  readonly mapId: string
  readonly seats: readonly SeatSetup[]
  readonly seed: number
}

/** The map rings a mode plays on: the whole map, without the outer ring, or only the core. */
const MAP_RING: Record<GameModeConfig['mapSize'], MapRing> = { full: 3, reduced: 2, compact: 1 }

export function mapRingFor(modeId: string): MapRing {
  return isGameModeId(modeId) ? MAP_RING[getGameMode(modeId).mapSize] : 3
}

/** Rounds per era for a mode and player count (they follow the deck: see cards.ts). */
export function roundsPerEra(modeId: string, players: number): number {
  const n = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, players))
  const ring = mapRingFor(modeId)
  const cards = buildDeck(BRASS_MAP, n, ring).length
  const { handSize } = MODE_RULES[ring]
  return Math.max(
    roundsFor(cards - cardsRemoved('canal', n, ring, cards), n, handSize, ACTIONS_PER_TURN, FIRST_ROUND_ACTIONS),
    roundsFor(cards - cardsRemoved('rail', n, ring, cards), n, handSize, ACTIONS_PER_TURN),
  )
}

export function startBrassMatch(ctx: RulesContext, setup: NewMatch): BrassMatch {
  const mode = isGameModeId(setup.modeId) ? setup.modeId : 'normal'
  // Blitz and Bullet run on chess clocks on this device too (Settings can turn them off); Normal is untimed here.
  const clocks = mode === 'normal' ? undefined : setup.seats.map(() => timeControl(mode, setup.seats.length).baseMs)
  return { kind: 'brass', modeId: setup.modeId, mapId: setup.mapId, ...(clocks ? { clocks } : {}), state: createGame(ctx, setup.seats, setup.seed, { mapRing: mapRingFor(setup.modeId) }) }
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** A saved match this version can resume, or undefined. */
export function parseSavedMatch(raw: unknown): BrassMatch | undefined {
  if (!isObject(raw) || raw.kind !== 'brass' || typeof raw.modeId !== 'string' || typeof raw.mapId !== 'string') return undefined
  const state = raw.state
  if (!isObject(state) || state.version !== RULES_VERSION || !Array.isArray(state.players) || !Array.isArray(state.order)) return undefined
  const { clocks, flagged, ...match } = raw
  const numbers = (v: unknown): v is number[] => Array.isArray(v) && v.every((n) => typeof n === 'number')
  return {
    ...match,
    ...(numbers(clocks) && clocks.length === state.players.length ? { clocks } : {}),
    ...(numbers(flagged) ? { flagged } : {}),
  } as unknown as BrassMatch
}

/** Whether storage holds nothing, a match to resume, or a match from an older version. */
export function savedMatchStatus(raw: unknown): 'none' | 'ok' | 'outdated' {
  if (raw === null || raw === undefined) return 'none'
  return parseSavedMatch(raw) ? 'ok' : 'outdated'
}

/** Seat `seat` ran out of time: a computer plays it from here on, and it finishes last. */
export function flagSeat(match: BrassMatch, seat: number): BrassMatch {
  return {
    ...match,
    state: { ...match.state, players: match.state.players.map((p, i) => (i === seat ? { ...p, isAI: true, aiLevel: 'normal' } : p)) },
    clocks: match.clocks?.map((ms, i) => (i === seat ? 0 : ms)),
    flagged: [...(match.flagged ?? []), seat],
  }
}

/** A finished match with the players who ran out of time placed last. */
export function settleMatch(match: BrassMatch): BrassMatch {
  const { ranking } = match.state
  if (!match.state.finished || !ranking || !match.flagged?.length) return match
  const out = (id: number) => match.flagged!.includes(id)
  return { ...match, state: { ...match.state, ranking: [...ranking.filter((id) => !out(id)), ...ranking.filter(out)] } }
}

/** A finished match as the local player (seat 0) saw it, for stats and achievements. */
export function summarizeMatch(match: BrassMatch): MatchSummary | null {
  const s = match.state
  const you = s.players[0]
  if (!s.finished || !s.ranking || !you || (you.isAI && !match.flagged?.includes(0))) return null
  const place = s.ranking.indexOf(0) + 1
  const tiles = Object.values(s.tiles).filter((t) => t.owner === 0)
  return {
    won: place === 1,
    score: you.vp,
    modeId: match.modeId,
    players: s.players.length,
    goodsShipped: s.log.filter((e) => e.kind === 'sell' && e.player === 0).length,
    links: Object.values(s.links).filter((l) => l.owner === 0).length,
    shipyards: tiles.filter((t) => t.industry === 'shipyard').length,
    placement: place,
    industries: tiles.length,
  }
}
