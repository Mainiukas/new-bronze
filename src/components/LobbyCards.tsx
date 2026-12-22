import { Link } from 'react-router'
import { useT } from '../i18n'
import { ACHIEVEMENTS, type AchievementId, type PlayerStats } from '../data/achievements'
import { PATHS } from '../data/navigation'

const cardClass =
  'plate group block p-4 transition-colors hover:border-bronze-300/60'

/** Your results in short, with the way to the Statistics page. */
export function StatisticsCard({ stats }: { stats: PlayerStats }) {
  const t = useT()
  const figures = [
    [t.stats.matches, stats.matches],
    [t.stats.wins, stats.wins],
    [t.stats.bestScore, stats.bestScore],
  ] as const
  return (
    <Link to={PATHS.statistics} className={cardClass}>
      <span className="heading text-lg group-hover:underline">{t.nav.statistics}</span>
      <span className="mt-2 grid grid-cols-3 gap-3">
        {figures.map(([label, value]) => (
          <span key={label} className="flex flex-col-reverse justify-end">
            <span className="text-xs leading-tight text-parchment-300">{label}</span>
            <span className="font-heading text-2xl font-semibold text-parchment-50">{value}</span>
          </span>
        ))}
      </span>
    </Link>
  )
}

/** Achievements progress: how many are unlocked, and the next one to go for. */
export function AchievementsCard({ stats }: { stats: PlayerStats }) {
  const t = useT()
  const unlocked = ACHIEVEMENTS.filter((a) => stats.unlocked[a.id]).length
  const next = ACHIEVEMENTS.find((a) => !stats.unlocked[a.id])
  const progress = next?.progress?.(stats)
  return (
    <Link to={PATHS.achievements} className={cardClass}>
      <span className="flex items-baseline gap-3">
        <span className="heading flex-1 text-lg group-hover:underline">{t.nav.achievements}</span>
        <span className="font-heading font-semibold text-parchment-200 tabular-nums">
          <span className="text-brass-300">{unlocked}</span>/{ACHIEVEMENTS.length}
        </span>
      </span>
      <span
        role="progressbar"
        aria-label={t.lobby.achievementsUnlocked}
        aria-valuemin={0}
        aria-valuemax={ACHIEVEMENTS.length}
        aria-valuenow={unlocked}
        className="mt-3 block h-2 overflow-hidden rounded-full bg-soot-700"
      >
        <span
          className="block h-full rounded-full bg-brass-400"
          style={{ width: `${(unlocked / ACHIEVEMENTS.length) * 100}%` }}
        />
      </span>
      <span className="mt-2.5 block text-sm text-parchment-300">
        {next ? (
          <>
            <span className="text-parchment-400">{t.lobby.next} </span>
            <span className="font-semibold text-parchment-100">{t.achievements.list[next.id as AchievementId].name}</span> · {t.achievements.list[next.id as AchievementId].description}
            {progress && (
              <span className="text-parchment-400 tabular-nums">
                {' '}
                ({progress.value}/{progress.target})
              </span>
            )}
          </>
        ) : (
          t.lobby.allAchievements
        )}
      </span>
    </Link>
  )
}
