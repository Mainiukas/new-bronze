/* The Statistics page, in French (part of src/i18n/fr.tsx). */
import { pluralizer } from '../languages'
import type { StatisticsWords } from './en'

const p = pluralizer('fr-FR')

const statisticsWords: StatisticsWords = {
  title: 'Statistiques',
  filters: 'Quelles parties',
  all: 'Toutes',
  everyMode: 'Tous les modes',
  everyCount: 'Tous les nombres de joueurs',
  empty: 'Aucune partie terminée pour l’instant. Jouez-en une et vos chiffres s’afficheront ici.',
  emptyFilter: 'Vous n’avez pas encore terminé de partie de ce type.',
  start: 'Lancer une partie',
  earlier: (n) => `Votre bilan compte aussi ${p(n, { one: `${n} partie`, other: `${n} parties` })} sans détails, d’avant la création de cette page ou d’un autre appareil. Elles ne sont pas comptées ici.`,
  onDevice: 'Ce sont les parties terminées sur cet appareil.',
  onlineToo: 'Vos parties en ligne et celles terminées contre l’ordinateur sur cet appareil.',
  onlineFailed: 'Vos parties en ligne n’ont pas pu être chargées : seules celles de cet appareil sont comptées.',
  matches: 'Parties',
  winRate: 'Gagnées',
  evenShare: (share) => `À parts égales, ce serait ${share}`,
  averagePlace: 'Place moyenne',
  averageScore: 'Score moyen',
  bestScore: 'Meilleur score',
  byMode: 'Par mode',
  byCount: 'Par nombre de joueurs',
  mode: 'Mode',
  players: 'Joueurs',
  scores: 'Vos scores',
  scoresNote: (n) => p(n, { one: 'La dernière partie', other: `Les ${n} dernières parties, la plus ancienne à gauche` }),
  won: 'Gagnée',
  lost: 'Non gagnée',
  points: (n) => `${n} ${p(n, { one: 'point', other: 'points' })}`,
  built: 'Ce que vous construisez',
  builtNote: 'Bâtiments dans une partie moyenne',
  compare: 'Quand vous gagnez',
  compareNote: 'Ce que vous faites en moyenne dans les parties gagnées et dans les autres',
  compareLater: (n) => `S’affiche dès que vous avez ${n} victoires et ${n} autres parties.`,
  habits: { buildings: 'Bâtiments', links: 'Canaux et voies ferrées', sales: 'Ventes de coton', loans: 'Emprunts' },
  ratings: 'Classement Elo',
  recent: 'Dernières parties',
  date: 'Date',
  place: 'Place',
  score: 'Score',
  replay: 'Revoir',
}

export default statisticsWords
