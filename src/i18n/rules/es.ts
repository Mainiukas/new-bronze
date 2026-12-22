/* La ventana de reglas en español (parte de src/i18n/es.tsx). */

import type { RulesWords } from './en'

const rulesWords: RulesWords = {
  title: 'Reglas',
  goal: {
    title: 'Objetivo',
    text: 'Tener más puntos de victoria tras dos eras: primero canales, luego ferrocarriles. Tus conexiones y tus edificios terminados (los que se han volteado) puntúan al final de cada era. Al acabar la partida, cada £10 que tengas es un punto más.',
  },
  modes: {
    title: 'Los tres modos',
    columns: { mode: 'Modo', towns: 'Ciudades', rounds: 'Rondas por era', hand: 'Cartas en mano', money: 'Dinero', clock: 'Reloj por jugador' },
    text: 'Las reglas son iguales en los tres. En Blitz y Bullet algunas ciudades están cerradas: se ven atenuadas en el mapa y no tienen cartas en el mazo. Normal solo tiene reloj en línea. Los números son para los jugadores que has elegido; con más jugadores, un reloj corto lo es aún más.',
  },
  turn: {
    title: 'Tu turno',
    text: 'Tienes dos acciones, pero solo una en la primera ronda. Cada acción cuesta una carta de tu mano, y al acabar el turno robas hasta completarla. Puedes deshacer hasta que pulses Confirmar.',
    actions: [
      { name: 'Construir', text: 'Una carta de ciudad construye lo que quepa en esa ciudad. Una carta de edificio construye ese edificio en una ciudad de tu red. Dos cartas cualesquiera juntas valen como cualquier carta de ciudad. Siempre construyes primero tu nivel más bajo, y en la era de los canales solo puedes tener un edificio por ciudad.' },
      { name: 'Conectar', text: 'Un canal cuesta £3. En la era del ferrocarril, una vía cuesta £5 y un carbón, o dos por £15 y dos carbones. Las conexiones nuevas deben tocar tu red.' },
      { name: 'Desarrollar', text: 'Quita de tu tablero uno o dos de tus edificios de nivel más bajo, por un hierro cada uno, para llegar antes a los mejores.' },
      { name: 'Vender', text: 'Una fábrica de algodón vende por un puerto conectado, y ambos se voltean. O vende al mercado lejano por un centro comercial: el precio baja con cada venta y, al llegar al final, ese mercado cierra hasta la siguiente era.' },
      { name: 'Préstamo', text: 'Toma £10, £20 o £30. Tus ingresos bajan 1, 2 o 3. Los préstamos se acaban cuando se agota el mazo, y un poco antes en la era del ferrocarril.' },
      { name: 'Pasar', text: 'Descarta una carta y no hagas nada.' },
    ],
  },
  goods: {
    title: 'Carbón y hierro',
    text: 'El carbón tiene que llegarte por conexiones: viene de la mina conectada más cercana, sea de quien sea, o del mercado de carbón si estás conectado a una ciudad con puerto o a un centro comercial. El hierro viene de cualquier fundición, sin conexión, o del mercado de hierro. Cuando se toma el último cubo, la mina o fundición se voltea y suben los ingresos de su dueño.',
  },
  round: {
    title: 'Fin de la ronda',
    text: 'Quien menos gastó empieza la siguiente ronda. Luego todos cobran sus ingresos. Si los tuyos son negativos y no puedes pagar, tus edificios se venden a mitad de precio, y después pierdes puntos.',
  },
  eras: {
    title: 'Fin de la era de los canales',
    text: 'Puntúan las conexiones y los edificios volteados. Después salen del mapa todos los canales y los edificios de nivel I, se barajan de nuevo las cartas y empieza la era del ferrocarril con manos nuevas. A The North solo se llega en tren.',
  },
}

export default rulesWords
