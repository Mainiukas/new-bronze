/**
 * Final scores, one column a match, oldest on the left: wins in brass, the
 * rest in grey-green (a legend names both). Hovering, or the arrow keys, says
 * which match a column is. The same numbers are in a table for screen readers.
 */

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { isGameModeId } from '../data/gameModes'
import { useI18n } from '../i18n'
import type { MatchRecord } from '../rules/matchRecord'

const HEIGHT = 190
const PAD = { top: 18, right: 4, bottom: 8, left: 36 }
const MAX_BAR = 24
const WON = 'var(--color-brass-400)'
const LOST = 'var(--color-soot-500)'

/** A column with a rounded top standing on the baseline. */
const column = (x: number, y: number, w: number, h: number) => {
  const r = Math.min(4, w / 2, h)
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`
}

export function ScoreChart({ matches }: { matches: MatchRecord[] }) {
  const { t, locale } = useI18n()
  const s = t.statistics
  const caption = useId()
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(600)
  const [active, setActive] = useState<number | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new ResizeObserver(() => setWidth(Math.max(240, el.clientWidth)))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const highest = Math.max(10, ...matches.map((m) => m.score))
  const step = [5, 10, 20, 25, 50, 100].find((v) => highest / v <= 4) ?? 200
  const top = Math.ceil(highest / step) * step
  const plotW = width - PAD.left - PAD.right
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const slot = Math.min(plotW / matches.length, MAX_BAR * 2)
  const bar = Math.min(MAX_BAR, Math.max(2, slot - Math.max(2, slot * 0.3)))
  const y = (v: number) => PAD.top + (1 - Math.max(0, v) / top) * plotH
  const x = (i: number) => PAD.left + slot * i + (slot - bar) / 2
  const last = matches.length - 1
  const best = matches.findIndex((m) => m.score === highest)

  const pick = (clientX: number) => {
    const i = Math.floor((clientX - box.current!.getBoundingClientRect().left - PAD.left) / slot)
    setActive(i >= 0 && i <= last ? i : null)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setActive((a) => Math.max(0, (a ?? last) - 1))
    else if (e.key === 'ArrowRight') setActive((a) => Math.min(last, (a ?? last) + 1))
    else return
    e.preventDefault()
  }
  const date = (m: MatchRecord) => new Date(m.at).toLocaleDateString(locale, { day: 'numeric', month: 'short' })
  const modeName = (m: MatchRecord) => (isGameModeId(m.modeId) ? t.modes[m.modeId].name : m.modeId)
  const a = active === null ? undefined : matches[active]

  return (
    <div className="flex flex-col gap-2">
      <div ref={box} className="relative w-full" data-testid="score-chart">
        <svg
          width={width}
          height={HEIGHT}
          role="img"
          aria-label={s.scores}
          tabIndex={0}
          onKeyDown={onKey}
          onFocus={() => setActive((v) => v ?? last)}
          onBlur={() => setActive(null)}
          onPointerDown={(e) => pick(e.clientX)}
          onPointerMove={(e) => pick(e.clientX)}
          onPointerLeave={() => setActive(null)}
          className="block touch-pan-y outline-none focus-visible:outline-2 focus-visible:outline-brass-200"
        >
          {Array.from({ length: top / step + 1 }, (_, i) => i * step).map((v) => (
            <g key={v}>
              <line x1={PAD.left} x2={width - PAD.right} y1={y(v)} y2={y(v)} stroke="var(--color-soot-600)" strokeWidth={1} />
              <text x={PAD.left - 8} y={y(v)} dy="0.32em" textAnchor="end" fill="var(--color-parchment-400)" fontSize={12} className="tabular-nums">
                {v}
              </text>
            </g>
          ))}
          {matches.map((m, i) => (
            <path key={m.id} d={column(x(i), y(m.score), bar, Math.max(1, y(0) - y(m.score)))} fill={m.place === 1 ? WON : LOST} opacity={active === null || active === i ? 1 : 0.55} />
          ))}
          {/* Only the best one carries its number; the axis and the tooltip have the rest. */}
          <text x={x(best) + bar / 2} y={y(highest) - 6} textAnchor="middle" fill="var(--color-parchment-50)" fontSize={12} fontWeight={600} className="tabular-nums">
            {highest}
          </text>
        </svg>
        {a && active !== null && (
          <div
            role="status"
            className="pointer-events-none absolute top-0 z-10 w-44 rounded-md border border-bronze-400/50 bg-soot-950 px-2.5 py-1.5 text-xs text-parchment-200"
            style={{ left: Math.min(Math.max(x(active) + bar / 2 - 88, 0), Math.max(0, width - 176)) }}
          >
            <span className="block text-sm font-semibold text-parchment-50 tabular-nums">{s.points(a.score)}</span>
            {t.online.profile.place(a.place)} · {modeName(a)} · {date(a)}
          </div>
        )}
        <table className="sr-only" aria-labelledby={caption}>
          <caption id={caption}>{s.scores}</caption>
          <tbody>
            {matches.map((m) => (
              <tr key={m.id}>
                <td>{date(m)}</td>
                <td>{modeName(m)}</td>
                <td>{t.online.profile.place(m.place)}</td>
                <td>{s.points(m.score)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p aria-hidden="true" className="flex gap-4 text-sm text-parchment-300">
        {(
          [
            [WON, s.won],
            [LOST, s.lost],
          ] as const
        ).map(([color, label]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-sm" style={{ background: color }} />
            {label}
          </span>
        ))}
      </p>
    </div>
  )
}
