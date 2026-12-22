import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { IndustryIcon } from '../components/game/IndustryIcon'
import { RatingGraphs } from '../components/RatingGraphs'
import { ScoreChart } from '../components/ScoreChart'
import type { PlayerStats } from '../data/achievements'
import { GAME_MODES, isGameModeId, type GameModeId } from '../data/gameModes'
import { localMatches } from '../data/matchHistory'
import { PATHS, replayPath } from '../data/navigation'
import { averageBuilt, COMPARE_MIN, summarize, winsAgainstLosses } from '../data/statistics'
import { useAccountAccess } from '../hooks/useAccountAccess'
import { useAuth } from '../hooks/useAuth'
import { useI18n } from '../i18n'
import { gameRequest, onlineAvailable } from '../online/client'
import { parseMatchRecord, type MatchRecord } from '../rules/matchRecord'
import type { OnlineProfile, StatisticsReply } from '../server/types'

const COUNTS = [2, 3, 4] as const
/** Matches in the score chart, and in the list under it. */
const CHART_MATCHES = 30
const LIST_MATCHES = 10

type Online = { state: 'none' | 'loading' | 'failed' } | { state: 'loaded'; matches: MatchRecord[]; graphs: OnlineProfile['graphs'] }

/** A signed-in player's online games and rating history. A server from before this page doesn't know the request: 'failed'. */
function useOnlineMatches(username: string | null): Online {
  const [online, setOnline] = useState<{ username: string; result: Online } | null>(null)
  useEffect(() => {
    if (!username) return
    let stopped = false
    void Promise.allSettled([gameRequest<StatisticsReply>({ op: 'statistics' }), gameRequest<OnlineProfile>({ op: 'profile', username })]).then(([games, profile]) => {
      if (stopped) return
      const graphs = profile.status === 'fulfilled' ? (profile.value.graphs ?? {}) : {}
      const matches = games.status === 'fulfilled' && Array.isArray(games.value.matches) ? games.value.matches.flatMap((m) => parseMatchRecord(m) ?? []) : null
      setOnline({ username, result: matches ? { state: 'loaded', matches, graphs } : { state: 'failed' } })
    })
    return () => {
      stopped = true
    }
  }, [username])
  if (!username) return { state: 'none' }
  return online?.username === username ? online.result : { state: 'loading' }
}

/**
 * How you play, in numbers: results by mode and by player count, scores over
 * time, what you build, and what you do differently when you win. From the
 * matches finished on this device and, signed in, your online games.
 */
export function Statistics({ stats }: { stats: PlayerStats }) {
  const { t, locale } = useI18n()
  const s = t.statistics
  const { signedIn, profile } = useAuth()
  const access = useAccountAccess()
  const online = useOnlineMatches(onlineAvailable && access === 'ready' && profile ? profile.username : null)
  const [mode, setMode] = useState<GameModeId | 'all'>('all')
  const [count, setCount] = useState<number | 'all'>('all')

  const owner = signedIn ? (profile?.id ?? null) : null
  const local = useMemo(() => localMatches(owner), [owner])
  const all = useMemo(() => [...local, ...(online.state === 'loaded' ? online.matches : [])].sort((a, b) => a.at - b.at), [local, online])
  const shown = all.filter((m) => (mode === 'all' || m.modeId === mode) && (count === 'all' || m.players === count))
  const total = summarize(shown)
  // The record counts matches against the computer only, as this device's list does.
  const earlier = Math.max(0, stats.matches - local.length)

  const percent = (share: number) => share.toLocaleString(locale, { style: 'percent', maximumFractionDigits: 0 })
  const decimal = (value: number) => value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const whole = (value: number) => Math.round(value).toLocaleString(locale)

  return (
    <section aria-labelledby="statistics-title" className="mx-auto flex max-w-5xl flex-col gap-8 px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-10">
      <header className="flex flex-col gap-2">
        <h1 id="statistics-title" className="page-title text-4xl sm:text-5xl">
          {s.title}
        </h1>
        <p className="max-w-prose text-parchment-200">{online.state === 'none' ? s.onDevice : online.state === 'failed' ? s.onlineFailed : s.onlineToo}</p>
      </header>

      {online.state === 'loading' ? (
        <p role="status" className="text-parchment-300">
          …
        </p>
      ) : all.length === 0 ? (
        <Empty text={s.empty} />
      ) : (
        <>
          <div role="group" aria-label={s.filters} className="flex flex-wrap gap-3">
            <Choice label={s.mode} value={mode} onChange={(v) => setMode(isGameModeId(v) ? v : 'all')} options={[['all', s.everyMode], ...GAME_MODES.map((m) => [m.id, t.modes[m.id].name] as const)]} />
            <Choice label={s.players} value={String(count)} onChange={(v) => setCount(v === 'all' ? 'all' : Number(v))} options={[['all', s.everyCount], ...COUNTS.map((n) => [String(n), t.online.rating.players(n)] as const)]} />
          </div>

          {!total ? (
            <Empty text={s.emptyFilter} />
          ) : (
            <>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-bronze-400/25 py-5 sm:grid-cols-3 lg:grid-cols-5" data-testid="statistics-summary">
                <Figure label={s.matches} value={whole(total.matches)} />
                <Figure label={s.winRate} value={percent(total.winRate)} note={s.evenShare(percent(total.evenShare))} />
                <Figure label={s.averagePlace} value={decimal(total.averagePlace)} />
                <Figure label={s.averageScore} value={whole(total.averageScore)} />
                <Figure label={s.bestScore} value={whole(total.bestScore)} />
              </dl>

              <Part title={s.scores} note={s.scoresNote(Math.min(CHART_MATCHES, shown.length))}>
                <ScoreChart matches={shown.slice(-CHART_MATCHES)} />
              </Part>

              <div className="grid gap-8 lg:grid-cols-2">
                <Part title={s.byMode}>
                  <Split
                    head={s.mode}
                    rows={GAME_MODES.map((m) => ({ key: m.id, name: t.modes[m.id].name, matches: all.filter((x) => x.modeId === m.id && (count === 'all' || x.players === count)) }))}
                    {...{ percent, decimal, whole }}
                  />
                </Part>
                <Part title={s.byCount}>
                  <Split
                    head={s.players}
                    rows={COUNTS.map((n) => ({ key: String(n), name: String(n), matches: all.filter((x) => x.players === n && (mode === 'all' || x.modeId === mode)) }))}
                    {...{ percent, decimal, whole }}
                  />
                </Part>
                <Part title={s.built} note={s.builtNote}>
                  <Built matches={shown} decimal={decimal} />
                </Part>
                <Part title={s.compare} note={s.compareNote}>
                  <Compare matches={shown} decimal={decimal} />
                </Part>
              </div>

              {online.state === 'loaded' && Object.keys(online.graphs).length > 0 && (
                <Part title={s.ratings}>
                  <RatingGraphs graphs={online.graphs} />
                </Part>
              )}

              <Part title={s.recent}>
                <Recent matches={shown.slice(-LIST_MATCHES).reverse()} />
              </Part>
            </>
          )}
        </>
      )}

      {earlier > 0 && online.state !== 'loading' && <p className="max-w-prose text-sm text-parchment-400">{s.earlier(earlier)}</p>}
    </section>
  )
}

function Empty({ text }: { text: string }) {
  const { t } = useI18n()
  return (
    <div className="plate flex flex-col items-start gap-4 p-5 sm:p-6">
      <p className="max-w-prose text-parchment-100">{text}</p>
      <Link to={PATHS.mainMenu} className="btn btn-primary">
        {t.statistics.start}
      </Link>
    </div>
  )
}

function Part({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div>
        <h2 className="heading text-xl">{title}</h2>
        {note && <p className="text-sm text-parchment-300">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function Figure({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-sm text-parchment-300">{label}</dt>
      <dd className="font-heading text-3xl font-semibold text-parchment-50">{value}</dd>
      {note && <dd className="mt-0.5 text-xs text-parchment-400">{note}</dd>}
    </div>
  )
}

function Choice({ label, value, options, onChange }: { label: string; value: string; options: readonly (readonly [string, string])[]; onChange: (value: string) => void }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-sm text-parchment-300 max-sm:w-full">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-11 rounded-md border border-bronze-400/35 bg-soot-900 px-3 text-base text-parchment-50">
        {options.map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
    </label>
  )
}

interface Formats {
  percent: (share: number) => string
  decimal: (value: number) => string
  whole: (value: number) => string
}

/** One row per mode or player count: matches, share won (with a bar), average place and score. */
function Split({ head, rows, percent, decimal, whole }: { head: string; rows: { key: string; name: string; matches: MatchRecord[] }[] } & Formats) {
  const s = useI18n().t.statistics
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm tabular-nums">
        <thead className="text-parchment-400">
          <tr>
            {[head, s.matches, s.winRate, s.place, s.score].map((title, i) => (
              <th key={title} scope="col" className={`py-1.5 align-bottom font-medium ${i ? 'pl-3' : ''} ${i && i !== 2 ? 'text-right' : ''}`}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, name, matches }) => {
            const sum = summarize(matches)
            return (
              <tr key={key} className={`border-t border-bronze-400/20 ${sum ? 'text-parchment-100' : 'text-parchment-400'}`}>
                <th scope="row" className="py-2 font-semibold">
                  {name}
                </th>
                <td className="py-2 pl-3 text-right">{matches.length}</td>
                <td className="py-2 pl-3">
                  {sum ? (
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-2 w-14 overflow-hidden rounded-sm bg-soot-700">
                        <span className="block h-full rounded-r-sm bg-brass-400" style={{ width: `${sum.winRate * 100}%` }} />
                      </span>
                      {percent(sum.winRate)}
                    </span>
                  ) : (
                    '–'
                  )}
                </td>
                <td className="py-2 pl-3 text-right">{sum ? decimal(sum.averagePlace) : '–'}</td>
                <td className="py-2 pl-3 text-right">{sum ? whole(sum.averageScore) : '–'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** Bars: how many of each building go up in an average match, most first. */
function Built({ matches, decimal }: { matches: MatchRecord[]; decimal: Formats['decimal'] }) {
  const { t } = useI18n()
  const rows = averageBuilt(matches).sort((a, b) => b.average - a.average)
  const most = Math.max(...rows.map((r) => r.average), 0.1)
  return (
    <ul className="flex flex-col gap-2.5">
      {rows.map(({ industry, average }) => (
        <li key={industry} className="grid grid-cols-[1.75rem_6.5rem_minmax(0,1fr)] items-center gap-2 text-sm">
          <IndustryIcon kind={industry} className="size-7" />
          <span className="text-parchment-100">{t.industries[industry].name}</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3.5 rounded-r-[4px] bg-brass-400" style={{ width: `calc((100% - 3rem) * ${average / most})` }} />
            <span className="text-parchment-100 tabular-nums">{decimal(average)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function Compare({ matches, decimal }: { matches: MatchRecord[]; decimal: Formats['decimal'] }) {
  const s = useI18n().t.statistics
  const rows = winsAgainstLosses(matches)
  if (!rows) return <p className="text-sm text-parchment-300">{s.compareLater(COMPARE_MIN)}</p>
  return (
    <table className="w-full text-left text-sm tabular-nums">
      <thead className="text-parchment-400">
        <tr>
          <td />
          <th scope="col" className="py-1.5 pl-3 text-right font-medium">
            {s.won}
          </th>
          <th scope="col" className="py-1.5 pl-3 text-right font-medium">
            {s.lost}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ habit, won, lost }) => (
          <tr key={habit} className="border-t border-bronze-400/20 text-parchment-100">
            <th scope="row" className="py-2 font-medium">
              {s.habits[habit]}
            </th>
            <td className="py-2 pl-3 text-right font-semibold">{decimal(won)}</td>
            <td className="py-2 pl-3 text-right">{decimal(lost)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Recent({ matches }: { matches: MatchRecord[] }) {
  const { t, locale } = useI18n()
  const s = t.statistics
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm tabular-nums">
        <thead className="text-parchment-400">
          <tr>
            {[s.date, s.mode, s.players, s.place, s.score].map((title, i) => (
              <th key={title} scope="col" className={`py-1.5 pr-3 font-medium ${i > 1 ? 'text-right' : ''}`}>
                {title}
              </th>
            ))}
            <td />
          </tr>
        </thead>
        <tbody>
          {matches.map((m) => (
            <tr key={m.id} className="border-t border-bronze-400/20 text-parchment-100">
              <td className="py-2 pr-3 whitespace-nowrap">{new Date(m.at).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}</td>
              <td className="py-2 pr-3">{isGameModeId(m.modeId) ? t.modes[m.modeId].name : m.modeId}</td>
              <td className="py-2 pr-3 text-right">{m.players}</td>
              <td className="py-2 pr-3 text-right font-semibold">{t.online.profile.place(m.place)}</td>
              <td className="py-2 pr-3 text-right">{m.score}</td>
              <td className="py-2 text-right">
                {m.online && (
                  <Link to={replayPath(m.id)} className="text-brass-200 underline underline-offset-2 hover:text-brass-100">
                    {s.replay}
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
