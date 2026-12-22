/* The Statistics page, in English (part of src/i18n/en.tsx). */
import { pluralizer } from '../languages'

const p = pluralizer('en-GB')

const statisticsWords = {
  title: 'Statistics',
  filters: 'Which matches',
  all: 'All',
  everyMode: 'All modes',
  everyCount: 'Any number of players',
  empty: 'No finished matches yet. Play one and your numbers will show up here.',
  emptyFilter: 'You haven’t finished a match like that yet.',
  start: 'Start a match',
  earlier: (n: number) => `Your record also has ${p(n, { one: `${n} match`, other: `${n} matches` })} without details, from before this page existed or from another device. They aren’t counted here.`,
  onDevice: 'These are the matches finished on this device.',
  onlineToo: 'Your online games, plus the matches against the computer finished on this device.',
  onlineFailed: 'Your online games couldn’t be loaded just now, so only matches from this device are counted.',
  matches: 'Matches',
  winRate: 'Won',
  evenShare: (share: string) => `An even share would be ${share}`,
  averagePlace: 'Average place',
  averageScore: 'Average score',
  bestScore: 'Best score',
  byMode: 'By mode',
  byCount: 'By number of players',
  mode: 'Mode',
  players: 'Players',
  scores: 'Your scores',
  scoresNote: (n: number) => `The last ${p(n, { one: `${n} match`, other: `${n} matches` })}, oldest on the left`,
  won: 'Won',
  lost: 'Not won',
  points: (n: number) => `${n} ${p(n, { one: 'point', other: 'points' })}`,
  built: 'What you build',
  builtNote: 'Buildings in an average match',
  compare: 'When you win',
  compareNote: 'What you do in an average match you win, next to one you don’t',
  compareLater: (n: number) => `Shown once you have ${n} wins and ${n} other matches.`,
  habits: { buildings: 'Buildings', links: 'Canals and railways', sales: 'Cotton sales', loans: 'Loans' },
  ratings: 'Rating',
  recent: 'Latest matches',
  date: 'Date',
  place: 'Place',
  score: 'Score',
  replay: 'Replay',
}

export type StatisticsWords = typeof statisticsWords
export default statisticsWords
