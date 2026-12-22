/* Taisyklių langas lietuviškai (src/i18n/lt.tsx dalis). */

import type { RulesWords } from './en'

const rulesWords: RulesWords = {
  title: 'Taisyklės',
  goal: {
    title: 'Tikslas',
    text: 'Po dviejų erų turėti daugiausia pergalės taškų: pirma kanalai, paskui geležinkeliai. Jūsų jungtys ir baigti pastatai (tie, kurie apversti) skaičiuojami kiekvienos eros pabaigoje. Pačioje pabaigoje už kiekvienus turimus £10 gaunate dar vieną tašką.',
  },
  modes: {
    title: 'Trys režimai',
    columns: { mode: 'Režimas', towns: 'Miestai', rounds: 'Raundai eroje', hand: 'Kortos rankoje', money: 'Pinigai', clock: 'Laikas žaidėjui' },
    text: 'Taisyklės visuose tos pačios. „Blitz“ ir „Bullet“ režimuose kai kurie miestai uždaryti: žemėlapyje jie pritemdyti ir jų kortų kaladėje nėra. Įprastame žaidime laikrodis yra tik internete. Skaičiai galioja jūsų pasirinktam žaidėjų skaičiui; kai žaidėjų daugiau, trumpas laikrodis dar trumpesnis.',
  },
  turn: {
    title: 'Jūsų ėjimas',
    text: 'Turite du veiksmus, o pirmame raunde – vieną. Kiekvienas veiksmas kainuoja kortą iš rankos, o po ėjimo kortų vėl pasiimate. Kol nepaspaudėte „Patvirtinti“, viską galima atšaukti.',
    actions: [
      { name: 'Statyti', text: 'Miesto korta stato bet ką, kas telpa tame mieste. Pastato korta stato tą pastatą jūsų tinklo mieste. Bet kurios dvi kortos kartu atstoja bet kurią miesto kortą. Visada pirmiausia statote žemiausią lygį, o kanalų eroje viename mieste galite turėti tik vieną pastatą.' },
      { name: 'Jungti', text: 'Kanalas kainuoja £3. Geležinkelių eroje viena linija kainuoja £5 ir vieną anglį, o dvi – £15 ir dvi anglis. Naujos jungtys turi liesti jūsų tinklą.' },
      { name: 'Tobulinti', text: 'Nuimkite nuo savo lentos vieną ar du žemiausio lygio pastatus, po vieną geležį už kiekvieną, kad greičiau pasiektumėte geresnius.' },
      { name: 'Parduoti', text: 'Medvilnės fabrikas parduoda per uostą, su kuriuo sujungtas, ir abu apverčiami. Arba parduoda tolimajai rinkai per prekybos centrą: su kiekvienu pardavimu kaina krinta, o pasiekus galą ta rinka uždaroma iki kitos eros.' },
      { name: 'Paskola', text: 'Imkite £10, £20 arba £30. Pajamos sumažėja 1, 2 arba 3. Paskolos baigiasi, kai ištuštėja kaladė, o geležinkelių eroje – šiek tiek anksčiau.' },
      { name: 'Praleisti', text: 'Išmeskite kortą ir nieko nedarykite.' },
    ],
  },
  goods: {
    title: 'Anglis ir geležis',
    text: 'Anglis turi jus pasiekti jungtimis: ji imama iš artimiausios sujungtos kasyklos, nesvarbu kieno, arba iš anglies rinkos, jei esate sujungti su uostamiesčiu ar prekybos centru. Geležis imama iš bet kurios liejyklos be jungties arba iš geležies rinkos. Paėmus paskutinį kubelį, kasykla ar liejykla apverčiama, o jos savininko pajamos padidėja.',
  },
  round: {
    title: 'Raundo pabaiga',
    text: 'Kas išleido mažiausiai, kitą raundą pradeda pirmas. Tada visi gauna pajamas. Jei jūsų pajamos neigiamos ir negalite sumokėti, pastatai parduodami už pusę kainos, o tada prarandate taškų.',
  },
  eras: {
    title: 'Kanalų eros pabaiga',
    text: 'Skaičiuojamos jungtys ir apversti pastatai. Tada iš žemėlapio dingsta visi kanalai ir visi I lygio pastatai, kortos permaišomos ir geležinkelių era prasideda su naujomis kortomis. The North pasiekiama tik geležinkeliu.',
  },
}

export default rulesWords
