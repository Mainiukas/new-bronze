/* The Rules dialog, in English (part of src/i18n/en.tsx). The game's rules are in docs/RULES.md. */

const rulesWords = {
  title: 'Rules',
  goal: {
    title: 'Goal',
    text: 'Have the most victory points after two eras: first canals, then railways. Your links and your finished buildings (the ones that have been flipped over) score at the end of each era. At the very end, every £10 you hold is one more point.',
  },
  modes: {
    title: 'The three modes',
    columns: { mode: 'Mode', towns: 'Towns', rounds: 'Rounds per era', hand: 'Cards in hand', money: 'Money', clock: 'Clock each' },
    text: 'The rules are the same in all three. In Blitz and Bullet some towns are closed: they’re dimmed on the map and have no cards in the deck. Normal has a clock only online. The numbers here are for the players you’ve set up; with more players, a short clock is shorter.',
  },
  turn: {
    title: 'Your turn',
    text: 'You have two actions, but only one in the first round. Each action costs a card from your hand, and you draw back up after your turn. You can undo until you press Confirm.',
    actions: [
      { name: 'Build', text: 'A town card builds anything that fits in that town. A building card builds that building in a town of your network. Any two cards together work as any town card. You always build your lowest level first, and in the canal era you can have only one building per town.' },
      { name: 'Link', text: 'A canal costs £3. In the rail era one railway costs £5 and one coal, or two for £15 and two coal. New links must touch your network.' },
      { name: 'Develop', text: 'Remove one or two of your lowest-level buildings from your board, for one iron each, to reach better ones sooner.' },
      { name: 'Sell', text: 'A cotton mill sells through a port it’s connected to, and both are flipped. Or it sells to the distant market through a trade hub: the price drops with each sale, and once it hits the end that market is shut until the next era.' },
      { name: 'Loan', text: 'Take £10, £20 or £30. Your income falls by 1, 2 or 3. Loans stop when the draw deck runs out, and a little earlier in the rail era.' },
      { name: 'Pass', text: 'Discard a card and do nothing.' },
    ],
  },
  goods: {
    title: 'Coal and iron',
    text: 'Coal has to reach you over links: it comes from the nearest connected mine, anyone’s, or from the coal market if you’re connected to a port town or trade hub. Iron comes from any iron works, no connection needed, or from the iron market. A mine or works is flipped when its last cube is taken, and its owner’s income goes up.',
  },
  round: {
    title: 'End of the round',
    text: 'Whoever spent the least goes first next round. Then everyone collects their income. If yours is negative and you can’t pay, your buildings are sold at half price, and after that you lose points.',
  },
  eras: {
    title: 'End of the canal era',
    text: 'Links and flipped buildings score. Then every canal and every level I building leaves the map, the cards are shuffled again, and the rail era starts with new hands. The North can only be reached by rail.',
  },
}

export type RulesWords = typeof rulesWords
export default rulesWords
