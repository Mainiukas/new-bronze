/* Das Regelfenster auf Deutsch (Teil von src/i18n/de.tsx). */

import type { RulesWords } from './en'

const rulesWords: RulesWords = {
  title: 'Regeln',
  goal: {
    title: 'Ziel',
    text: 'Nach zwei Epochen die meisten Siegpunkte haben: erst Kanäle, dann Eisenbahnen. Deine Verbindungen und deine fertigen Gebäude (die umgedrehten) zählen am Ende jeder Epoche. Ganz am Schluss bringen je £10 noch einen Punkt.',
  },
  modes: {
    title: 'Die drei Modi',
    columns: { mode: 'Modus', towns: 'Städte', rounds: 'Runden pro Ära', hand: 'Handkarten', money: 'Geld', clock: 'Uhr pro Person' },
    text: 'Die Regeln sind in allen drei gleich. In Blitz und Bullet sind manche Städte geschlossen: Sie sind auf der Karte abgedunkelt und haben keine Karten im Stapel. Normal hat nur online eine Uhr. Die Zahlen gelten für deine eingestellte Spielerzahl; mit mehr Spielern ist eine kurze Uhr noch kürzer.',
  },
  turn: {
    title: 'Dein Zug',
    text: 'Du hast zwei Aktionen, in der ersten Runde nur eine. Jede Aktion kostet eine Handkarte, und nach deinem Zug ziehst du nach. Bis du auf Bestätigen drückst, kannst du alles zurücknehmen.',
    actions: [
      { name: 'Bauen', text: 'Eine Stadtkarte baut alles, was in diese Stadt passt. Eine Gebäudekarte baut dieses Gebäude in einer Stadt deines Netzes. Zwei beliebige Karten zusammen gelten als jede Stadtkarte. Du baust immer zuerst deine niedrigste Stufe, und in der Kanal-Ära hast du höchstens ein Gebäude pro Stadt.' },
      { name: 'Verbinden', text: 'Ein Kanal kostet £3. In der Eisenbahn-Ära kostet eine Strecke £5 und eine Kohle, zwei kosten £15 und zwei Kohle. Neue Verbindungen müssen an dein Netz anschließen.' },
      { name: 'Entwickeln', text: 'Entferne ein oder zwei deiner niedrigsten Gebäude von deinem Tableau, für je ein Eisen, um schneller an bessere zu kommen.' },
      { name: 'Verkaufen', text: 'Eine Baumwollspinnerei verkauft über einen verbundenen Hafen, und beide werden umgedreht. Oder sie verkauft über einen Handelsort an den fernen Markt: Mit jedem Verkauf fällt der Preis, und am Ende der Leiste ist dieser Markt bis zur nächsten Ära zu.' },
      { name: 'Kredit', text: 'Nimm £10, £20 oder £30. Dein Einkommen sinkt um 1, 2 oder 3. Kredite enden, wenn der Nachziehstapel leer ist, in der Eisenbahn-Ära etwas früher.' },
      { name: 'Passen', text: 'Wirf eine Karte ab und tu nichts.' },
    ],
  },
  goods: {
    title: 'Kohle und Eisen',
    text: 'Kohle muss über Verbindungen zu dir kommen: aus der nächsten verbundenen Mine, egal wessen, oder vom Kohlemarkt, wenn du mit einer Hafenstadt oder einem Handelsort verbunden bist. Eisen kommt ohne Verbindung aus jedem Eisenwerk oder vom Eisenmarkt. Ist der letzte Würfel weg, wird die Mine oder das Werk umgedreht, und das Einkommen des Besitzers steigt.',
  },
  round: {
    title: 'Ende der Runde',
    text: 'Wer am wenigsten ausgegeben hat, beginnt die nächste Runde. Dann bekommen alle ihr Einkommen. Ist deines negativ und du kannst nicht zahlen, werden deine Gebäude zum halben Preis verkauft, danach verlierst du Punkte.',
  },
  eras: {
    title: 'Ende der Kanal-Ära',
    text: 'Verbindungen und umgedrehte Gebäude zählen. Dann verschwinden alle Kanäle und alle Gebäude der Stufe I von der Karte, die Karten werden neu gemischt, und die Eisenbahn-Ära beginnt mit neuen Händen. The North ist nur mit der Eisenbahn erreichbar.',
  },
}

export default rulesWords
