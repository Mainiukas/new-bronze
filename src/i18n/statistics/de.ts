/* The Statistics page, in German (part of src/i18n/de.tsx). */
import { pluralizer } from '../languages'
import type { StatisticsWords } from './en'

const p = pluralizer('de-DE')

const statisticsWords: StatisticsWords = {
  title: 'Statistik',
  filters: 'Welche Partien',
  all: 'Alle',
  everyMode: 'Alle Modi',
  everyCount: 'Beliebig viele Spieler',
  empty: 'Noch keine beendete Partie. Spiel eine, dann stehen deine Zahlen hier.',
  emptyFilter: 'So eine Partie hast du noch nicht beendet.',
  start: 'Partie starten',
  earlier: (n) => `Zu deiner Bilanz gehören noch ${p(n, { one: `${n} Partie`, other: `${n} Partien` })} ohne Einzelheiten, aus der Zeit vor dieser Seite oder von einem anderen Gerät. Sie zählen hier nicht mit.`,
  onDevice: 'Das sind die Partien, die auf diesem Gerät beendet wurden.',
  onlineToo: 'Deine Online-Spiele und die Partien gegen den Computer, die auf diesem Gerät beendet wurden.',
  onlineFailed: 'Deine Online-Spiele konnten gerade nicht geladen werden. Gezählt sind nur Partien von diesem Gerät.',
  matches: 'Partien',
  winRate: 'Gewonnen',
  evenShare: (share) => `Gleich verteilt wären es ${share}`,
  averagePlace: 'Platz im Schnitt',
  averageScore: 'Punkte im Schnitt',
  bestScore: 'Beste Punktzahl',
  byMode: 'Nach Modus',
  byCount: 'Nach Spielerzahl',
  mode: 'Modus',
  players: 'Spieler',
  scores: 'Deine Punkte',
  scoresNote: (n) => p(n, { one: 'Die letzte Partie', other: `Die letzten ${n} Partien, die älteste links` }),
  won: 'Gewonnen',
  lost: 'Nicht gewonnen',
  points: (n) => `${n} ${p(n, { one: 'Punkt', other: 'Punkte' })}`,
  built: 'Was du baust',
  builtNote: 'Gebäude in einer durchschnittlichen Partie',
  compare: 'Wenn du gewinnst',
  compareNote: 'Was du in gewonnenen Partien im Schnitt tust, verglichen mit den übrigen',
  compareLater: (n) => `Erscheint, sobald du ${n} Siege und ${n} andere Partien hast.`,
  habits: { buildings: 'Gebäude', links: 'Kanäle und Bahnstrecken', sales: 'Baumwollverkäufe', loans: 'Kredite' },
  ratings: 'Wertung',
  recent: 'Letzte Partien',
  date: 'Datum',
  place: 'Platz',
  score: 'Punkte',
  replay: 'Wiederholung',
}

export default statisticsWords
