import { BOARD } from '../data/board'
import type { MapRing } from '../rules/config/modes'

const at = new Map(BOARD.locations.map((l) => [l.id, l]))
const ringOf = (id: string) => at.get(id)?.ring ?? 1

/** The board's towns and links in outline: the ones a mode plays with drawn in, the closed ones left faint. Decorative. */
export function ModeMap({ ring, className = '' }: { ring: MapRing; className?: string }) {
  const closedLast = [...BOARD.links].sort((a, b) => Number(inPlay(a)) - Number(inPlay(b)))
  function inPlay(link: { from: string; to: string }) {
    return ringOf(link.from) <= ring && ringOf(link.to) <= ring
  }
  return (
    <svg viewBox="4 2 92 96" aria-hidden="true" className={className} fill="none">
      {closedLast.map((link) => {
        const from = at.get(link.from)!
        const to = at.get(link.to)!
        const open = inPlay(link)
        return (
          <line
            key={link.id}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={open ? 'var(--color-bronze-300)' : 'var(--color-soot-600)'}
            strokeWidth={open ? 1.3 : 0.8}
            strokeDasharray={open ? undefined : '1.4 1.8'}
          />
        )
      })}
      {BOARD.locations.map((l) => {
        const open = (l.ring ?? 1) <= ring
        const hub = l.type === 'hub'
        const r = l.type === 'stop' ? 1.2 : 2.5
        const paint = open
          ? { fill: hub ? 'var(--color-soot-900)' : 'var(--color-brass-300)', stroke: 'var(--color-brass-300)', strokeWidth: 1.1 }
          : { fill: 'var(--color-soot-900)', stroke: 'var(--color-soot-600)', strokeWidth: 0.9 }
        return hub ? <rect key={l.id} x={l.x - r} y={l.y - r} width={r * 2} height={r * 2} {...paint} /> : <circle key={l.id} cx={l.x} cy={l.y} r={r} {...paint} />
      })}
    </svg>
  )
}
