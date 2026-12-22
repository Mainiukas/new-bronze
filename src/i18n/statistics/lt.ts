/* The Statistics page, in Lithuanian (part of src/i18n/lt.tsx). */
import { pluralizer } from '../languages'
import type { StatisticsWords } from './en'

const p = pluralizer('lt-LT')

const statisticsWords: StatisticsWords = {
  title: 'Statistika',
  filters: 'Kurios partijos',
  all: 'Visos',
  everyMode: 'Visi režimai',
  everyCount: 'Bet koks žaidėjų skaičius',
  empty: 'Baigtų partijų dar nėra. Sužaiskite vieną ir čia atsiras Jūsų skaičiai.',
  emptyFilter: 'Tokios partijos dar nesate baigę.',
  start: 'Pradėti partiją',
  earlier: (n) => `Jūsų rezultatuose dar yra ${p(n, { one: `${n} partija`, few: `${n} partijos`, other: `${n} partijų` })} be išsamių duomenų: iki šio puslapio atsiradimo arba iš kito įrenginio. Čia jos neskaičiuojamos.`,
  onDevice: 'Tai šiame įrenginyje baigtos partijos.',
  onlineToo: 'Jūsų internetinės partijos ir šiame įrenginyje baigtos partijos su kompiuteriu.',
  onlineFailed: 'Internetinių partijų dabar įkelti nepavyko, todėl skaičiuojamos tik šio įrenginio partijos.',
  matches: 'Partijos',
  winRate: 'Laimėta',
  evenShare: (share) => `Laimint po lygiai būtų ${share}`,
  averagePlace: 'Vidutinė vieta',
  averageScore: 'Taškų vidurkis',
  bestScore: 'Geriausias rezultatas',
  byMode: 'Pagal režimą',
  byCount: 'Pagal žaidėjų skaičių',
  mode: 'Režimas',
  players: 'Žaidėjai',
  scores: 'Jūsų taškai',
  scoresNote: (n) => p(n, { one: `Paskutinė ${n} partija`, few: `Paskutinės ${n} partijos, seniausia kairėje`, other: `Paskutinių ${n} partijų rezultatai, seniausia kairėje` }),
  won: 'Laimėta',
  lost: 'Nelaimėta',
  points: (n) => `${n} ${p(n, { one: 'taškas', few: 'taškai', other: 'taškų' })}`,
  built: 'Ką statote',
  builtNote: 'Pastatai vidutinėje partijoje',
  compare: 'Kai laimite',
  compareNote: 'Ką vidutiniškai darote laimėtose partijose ir ką kitose',
  compareLater: (n) => `Bus rodoma, kai turėsite ${n} pergales ir dar ${n} kitas partijas.`,
  habits: { buildings: 'Pastatai', links: 'Kanalai ir geležinkeliai', sales: 'Medvilnės pardavimai', loans: 'Paskolos' },
  ratings: 'Reitingas',
  recent: 'Paskutinės partijos',
  date: 'Data',
  place: 'Vieta',
  score: 'Taškai',
  replay: 'Peržiūra',
}

export default statisticsWords
