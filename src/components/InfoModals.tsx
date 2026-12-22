import type { ReactNode } from 'react'
import { GAME_MODES } from '../data/gameModes'
import { townsInMode } from '../data/modeFacts'
import { useT } from '../i18n'
import { timeControl } from '../rules/config/game'
import { MODE_RULES } from '../rules/config/modes'
import { mapRingFor, roundsPerEra } from '../rules/match'
import { formatClock } from './brass/clock'
import { IconBook } from './icons'
import { ModalFrame } from './ModalFrame'

interface InfoModalProps {
  open: boolean
  onClose: () => void
  /** Players in the match being set up: the rounds and clocks follow it. */
  players?: number
}

/** How the game is played, in short, and what each mode changes (its numbers come from the rules config). */
export function HowToPlayModal({ open, onClose, players = 4 }: InfoModalProps) {
  const t = useT()
  const r = t.rules
  const { columns } = r.modes
  return (
    <ModalFrame open={open} onClose={onClose} id="how-to-play" title={r.title} icon={<IconBook />} wide>
      <div className="flex max-w-[68ch] flex-col gap-7 text-[0.95rem] leading-relaxed text-parchment-200">
        <Section title={r.goal.title}>
          <p>{r.goal.text}</p>
        </Section>

        <Section title={r.turn.title}>
          <p>{r.turn.text}</p>
          <dl className="mt-3 grid gap-x-5 gap-y-2.5 sm:grid-cols-[7rem_minmax(0,1fr)]">
            {r.turn.actions.map((action) => (
              <div key={action.name} className="contents">
                <dt className="font-semibold text-parchment-50 max-sm:-mb-2">{action.name}</dt>
                <dd>{action.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title={r.goods.title}>
          <p>{r.goods.text}</p>
        </Section>

        <Section title={r.round.title}>
          <p>{r.round.text}</p>
        </Section>

        <Section title={r.eras.title}>
          <p>{r.eras.text}</p>
        </Section>

        <Section title={r.modes.title}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-left text-sm tabular-nums">
              <thead className="text-parchment-400">
                <tr>
                  {[columns.mode, columns.towns, columns.rounds, columns.hand, columns.money, columns.clock].map((column) => (
                    <th key={column} scope="col" className="py-1.5 pr-3 align-bottom font-medium">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GAME_MODES.map((mode) => {
                  const rules = MODE_RULES[mapRingFor(mode.id)]
                  const clock = timeControl(mode.id, players)
                  return (
                    <tr key={mode.id} className="border-t border-bronze-500/20">
                      <th scope="row" className="py-1.5 pr-3 font-semibold text-parchment-50">
                        {t.modes[mode.id].name}
                      </th>
                      <td className="py-1.5 pr-3">{townsInMode(mode.id)}</td>
                      <td className="py-1.5 pr-3">{roundsPerEra(mode.id, players)}</td>
                      <td className="py-1.5 pr-3">{rules.handSize}</td>
                      <td className="py-1.5 pr-3">£{rules.startMoney}</td>
                      <td className="py-1.5">{t.modes.clock(formatClock(clock.baseMs), clock.incrementMs / 1000)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-parchment-300">{r.modes.text}</p>
        </Section>
      </div>
    </ModalFrame>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="heading mb-1.5 text-lg">{title}</h3>
      {children}
    </section>
  )
}
