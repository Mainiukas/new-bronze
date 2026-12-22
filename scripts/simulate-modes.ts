/**
 * Computer players against each other in one mode, to choose its numbers
 * (docs/MODES.md). Prints one line of averages.
 *   npx rolldown scripts/simulate-modes.ts --format esm --platform node -o /tmp/simulate.mjs
 *   sed -i 's/import\.meta\.env\.DEV/false/' /tmp/simulate.mjs
 *   node /tmp/simulate.mjs <ring 1|2|3> <players> <games> [rounds hand money marker]
 */
import { chooseAction } from '../src/rules/ai'
import { MODE_RULES, type MapRing, type ModeRules } from '../src/rules/config/modes'
import { applyAction, createGame, currentPlayerId, roundsInEra } from '../src/rules/engine'
import { BRASS_MAP } from '../src/rules/map'
import { RULES_DATA } from '../src/rules/rulesData'

const [ring, players, games, rounds, hand, money, marker] = process.argv.slice(2).map(Number)
if (rounds) Object.assign(MODE_RULES as Record<number, ModeRules>, { [ring]: { rounds, handSize: hand, startMoney: money, markerCards: marker } })
const ctx = { data: RULES_DATA, map: BRASS_MAP }
const t = { pass: 0, loan: 0, build: 0, network: 0, develop: 0, sell: 0, winner: 0, last: 0, first: 0, turns: 0, actions: 0, canal: 0, spareMoney: 0, filled: 0, closed: 0 }
const slots = Object.values(BRASS_MAP.slots).filter((s) => BRASS_MAP.places[s.town].ring <= ring).length
for (let seed = 1; seed <= games; seed++) {
  let s = createGame(ctx, Array.from({ length: players }, (_, i) => ({ name: `${i}`, isAI: true, aiLevel: 'normal' as const })), seed * 977, { mapRing: ring as MapRing })
  t.turns += roundsInEra(s, 'canal') + roundsInEra(s, 'rail')
  const starter = s.order[0]
  while (!s.finished) {
    const id = currentPlayerId(s)
    const a = chooseAction(s, ctx, id)
    if (a.type in t) t[a.type as 'pass']++
    if (a.type !== 'sell-more' && a.type !== 'sell-stop') t.actions++
    s = applyAction(s, ctx, id, a)
  }
  const vp = s.players.map((p) => p.vp).sort((a, b) => b - a)
  t.winner += vp[0]
  t.last += vp[vp.length - 1]
  t.first += s.ranking![0] === starter ? 1 : 0
  t.spareMoney += s.players.reduce((n, p) => n + p.money, 0) / players
  t.filled += Object.keys(s.tiles).length / slots
  t.closed += s.distant.closed ? 1 : 0
  for (const e of s.log) if (e.kind === 'era-end' && e.era === 'canal') t.canal += e.scores.reduce((n, x) => n + x.links + x.tiles, 0) / players
}
const pct = (n: number, of: number) => `${Math.round((100 * n) / of)}%`
const per = (n: number) => (n / games / players).toFixed(1)
console.log(
  `ring ${ring} ${players}p R${t.turns / games / 2} hand ${MODE_RULES[ring as MapRing].handSize} £${MODE_RULES[ring as MapRing].startMoney}: pass ${pct(t.pass, t.actions)} loans ${per(t.loan)} builds ${per(t.build)} links ${per(t.network)} develops ${per(t.develop)} sells ${per(t.sell)} | winner ${(t.winner / games).toFixed(0)} last ${(t.last / games).toFixed(0)} canal ${(t.canal / games).toFixed(0)} | starter wins ${pct(t.first, games)} | £ left ${(t.spareMoney / games).toFixed(0)} | slots filled ${pct(t.filled, games)} | distant shut ${pct(t.closed, games)}`,
)
