/* The Statistics page, in Spanish (part of src/i18n/es.tsx). */
import { pluralizer } from '../languages'
import type { StatisticsWords } from './en'

const p = pluralizer('es-ES')

const statisticsWords: StatisticsWords = {
  title: 'Estadísticas',
  filters: 'Qué partidas',
  all: 'Todas',
  everyMode: 'Todos los modos',
  everyCount: 'Cualquier número de jugadores',
  empty: 'Aún no has terminado ninguna partida. Juega una y aquí verás tus números.',
  emptyFilter: 'Aún no has terminado una partida así.',
  start: 'Empezar una partida',
  earlier: (n) => `En tu historial hay además ${p(n, { one: `${n} partida`, other: `${n} partidas` })} sin detalles, de antes de que existiera esta página o de otro dispositivo. Aquí no se cuentan.`,
  onDevice: 'Son las partidas terminadas en este dispositivo.',
  onlineToo: 'Tus partidas en línea y las que has terminado contra el ordenador en este dispositivo.',
  onlineFailed: 'Ahora mismo no se han podido cargar tus partidas en línea: solo se cuentan las de este dispositivo.',
  matches: 'Partidas',
  winRate: 'Ganadas',
  evenShare: (share) => `A partes iguales sería un ${share}`,
  averagePlace: 'Puesto medio',
  averageScore: 'Puntuación media',
  bestScore: 'Mejor puntuación',
  byMode: 'Por modo',
  byCount: 'Por número de jugadores',
  mode: 'Modo',
  players: 'Jugadores',
  scores: 'Tus puntuaciones',
  scoresNote: (n) => p(n, { one: 'La última partida', other: `Las últimas ${n} partidas, la más antigua a la izquierda` }),
  won: 'Ganada',
  lost: 'No ganada',
  points: (n) => `${n} ${p(n, { one: 'punto', other: 'puntos' })}`,
  built: 'Lo que construyes',
  builtNote: 'Edificios en una partida media',
  compare: 'Cuando ganas',
  compareNote: 'Lo que haces de media en las partidas que ganas y en las demás',
  compareLater: (n) => `Aparecerá cuando tengas ${n} victorias y otras ${n} partidas.`,
  habits: { buildings: 'Edificios', links: 'Canales y vías', sales: 'Ventas de algodón', loans: 'Préstamos' },
  ratings: 'Puntuación Elo',
  recent: 'Últimas partidas',
  date: 'Fecha',
  place: 'Puesto',
  score: 'Puntos',
  replay: 'Repetición',
}

export default statisticsWords
