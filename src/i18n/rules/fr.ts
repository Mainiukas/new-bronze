/* La fenêtre des règles en français (partie de src/i18n/fr.tsx). */

import type { RulesWords } from './en'

const rulesWords: RulesWords = {
  title: 'Règles',
  goal: {
    title: 'But du jeu',
    text: 'Avoir le plus de points de victoire après deux ères : les canaux, puis le chemin de fer. Vos liaisons et vos bâtiments terminés (ceux qui ont été retournés) comptent à la fin de chaque ère. À la toute fin, chaque tranche de £10 vaut un point de plus.',
  },
  modes: {
    title: 'Les trois modes',
    columns: { mode: 'Mode', towns: 'Villes', rounds: 'Manches par ère', hand: 'Cartes en main', money: 'Argent', clock: 'Pendule par joueur' },
    text: 'Les règles sont les mêmes dans les trois. En Blitz et en Bullet, certaines villes sont fermées : elles sont estompées sur la carte et n’ont pas de cartes dans la pioche. Normal n’a de pendule qu’en ligne. Les chiffres valent pour le nombre de joueurs choisi ; à plus de joueurs, une pendule courte l’est encore plus.',
  },
  turn: {
    title: 'Votre tour',
    text: 'Vous avez deux actions, mais une seule à la première manche. Chaque action coûte une carte de votre main, et vous complétez votre main après votre tour. Vous pouvez tout annuler jusqu’à Confirmer.',
    actions: [
      { name: 'Construire', text: 'Une carte de ville construit tout ce qui tient dans cette ville. Une carte de bâtiment construit ce bâtiment dans une ville de votre réseau. Deux cartes quelconques valent n’importe quelle carte de ville. Vous construisez toujours votre niveau le plus bas, et à l’ère des canaux vous n’avez qu’un bâtiment par ville.' },
      { name: 'Relier', text: 'Un canal coûte £3. À l’ère du rail, une voie coûte £5 et un charbon, ou deux pour £15 et deux charbons. Les nouvelles liaisons doivent toucher votre réseau.' },
      { name: 'Développer', text: 'Retirez de votre plateau un ou deux de vos bâtiments de plus bas niveau, pour un fer chacun, afin d’atteindre plus vite les meilleurs.' },
      { name: 'Vendre', text: 'Une filature de coton vend par un port auquel elle est reliée, et les deux sont retournés. Ou bien elle vend au marché lointain par une place de commerce : le prix baisse à chaque vente et, arrivé au bout, ce marché ferme jusqu’à l’ère suivante.' },
      { name: 'Emprunter', text: 'Prenez £10, £20 ou £30. Votre revenu baisse de 1, 2 ou 3. Les prêts s’arrêtent quand la pioche est vide, et un peu avant à l’ère du rail.' },
      { name: 'Passer', text: 'Défaussez une carte et ne faites rien.' },
    ],
  },
  goods: {
    title: 'Charbon et fer',
    text: 'Le charbon doit vous parvenir par des liaisons : il vient de la mine reliée la plus proche, à n’importe qui, ou du marché du charbon si vous êtes relié à une ville portuaire ou à une place de commerce. Le fer vient de n’importe quelle fonderie, sans liaison, ou du marché du fer. Quand son dernier cube est pris, la mine ou la fonderie est retournée et le revenu de son propriétaire augmente.',
  },
  round: {
    title: 'Fin de la manche',
    text: 'Qui a le moins dépensé commence la manche suivante. Puis chacun touche son revenu. Si le vôtre est négatif et que vous ne pouvez pas payer, vos bâtiments sont vendus à moitié prix, puis vous perdez des points.',
  },
  eras: {
    title: 'Fin de l’ère des canaux',
    text: 'Les liaisons et les bâtiments retournés comptent. Puis tous les canaux et tous les bâtiments de niveau I quittent la carte, les cartes sont remélangées et l’ère du rail commence avec de nouvelles mains. The North n’est accessible que par le rail.',
  },
}

export default rulesWords
