/**
 * Verified VIP-Autofix content in one place. Every fact here has a source in
 * docs/CONTENT_SOURCES.md (Facebook page, Google Business Profile, the company's own price sign and
 * poster). Items marked "vahvistettava" there must be confirmed by the owner before production.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export const company = {
  owner: 'Loay Suliman',
  /** Facebook bio / owner's own wording. */
  tagline: 'Ammattitaidolla',
  street: 'Lukkotie 3 B',
  city: '80100 Joensuu',
  whatsapp: '+358442991442',
  facebook: 'https://www.facebook.com/profile.php?id=100063626348047',
  /** Google Business Profile, checked 5.12.2026. */
  google: {
    rating: '4,6',
    count: 89,
    checked: '5.12.2026',
    reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJLZBgFUCGm0YR1Ef8rk4aMCE',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VIP-Autofix%2C%20Lukkotie%203b%2C%2080100%20Joensuu&query_place_id=ChIJLZBgFUCGm0YR1Ef8rk4aMCE',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Lukkotie%203b%2C%2080100%20Joensuu&destination_place_id=ChIJLZBgFUCGm0YR1Ef8rk4aMCE',
    embedUrl: 'https://www.google.com/maps?q=VIP-Autofix,+Lukkotie+3b,+80100+Joensuu&z=15&output=embed',
  },
  hours: [
    { days: 'Maanantai–perjantai', short: 'Ma–pe', time: '8–18' },
    { days: 'Lauantai', short: 'La', time: '10–18' },
    { days: 'Sunnuntai', short: 'Su', time: 'suljettu' },
  ],
  /** Google Business Profile accessibility attributes. */
  accessibility: ['Esteetön pysäköinti', 'Esteetön wc', 'Esteettömiä istumapaikkoja'],
} as const

export const whatsappHref = `https://wa.me/${company.whatsapp.replace('+', '')}`

export interface PriceRow {
  name: string
  note?: string
  price: string
}

/**
 * Prices from the company's own materials: the wash prices from the poster (valid until
 * 31.1.2024 for the offer; regular wash prices confirmed by a 2025 review), the packages from the
 * price sign on the premises wall. Shown as "alkaen" prices until the owner confirms them.
 */
export const prices = {
  washes: [
    { name: 'Ulkopesu', price: '25 €' },
    { name: 'Sisä- ja ulkopesu', price: '40 €' },
    { name: 'Penkkien pesu', price: '50 €' },
  ] satisfies PriceRow[],
  wax: [
    { name: 'Pesu sisältä ja ulkoa + vahaus', note: 'takuu 1 vuosi', price: '100 €' },
    { name: 'Pesu sisältä ja ulkoa + vahaus', note: 'takuu 2 vuotta', price: '180 €' },
  ] satisfies PriceRow[],
  ceramic: [
    { name: 'Pesu sisältä ja ulkoa + Ceramic', note: 'takuu 3 vuotta', price: '300 €' },
    { name: 'Pesu sisältä ja ulkoa + Ceramic', note: 'takuu 4 vuotta', price: '400 €' },
    { name: 'Pesu sisältä ja ulkoa + Ceramic', note: 'takuu 5 vuotta', price: '500 €' },
  ] satisfies PriceRow[],
}

export interface Review {
  name: string
  stars: 4 | 5
  when: string
  text: readonly string[]
}

/** Quoted word for word from Google (positive reviews only; full rating shown next to them). */
export const reviews: readonly Review[] = [
  {
    name: 'Veini H.',
    stars: 5,
    when: 'vuosi sitten',
    text: ['Olen pesettänyt ja puhdistuttanut autojamme pitkän ,pitkän ajan', 'Olen tyytyväinen palveluun ja hinnoitteluun  yli 5 vuoden ajalla.', 'Suosittelen'],
  },
  {
    name: 'Anita K.',
    stars: 5,
    when: '2 vuotta sitten',
    text: ['Auton pesu ja imuroiminen sisältä hoitui tunnissa ja olin tosi tyytyväinen lopputulokseen.'],
  },
  {
    name: 'Erno R.',
    stars: 5,
    when: 'vuosi sitten',
    text: ['Tasokasta palvelua, ajan sai nopeasti. Olin lopputulokseen ja työnjälkeen tyytyväinen …'],
  },
  { name: 'Harri T.', stars: 5, when: '5 kuukautta sitten', text: ['Mukava henkilö ja tekee puhdasta jälkeä.ja edullinen👍'] },
  { name: 'Marja H.', stars: 5, when: '2 vuotta sitten', text: ['Hyvä, nopea palvelu, puhdas, kiiltävä auto!'] },
  { name: 'Kaarina W.', stars: 5, when: 'vuosi sitten', text: ['Erinomainen - rennolla otteella ja palvelulla kiitettävää tulosta.*****'] },
  { name: 'Silja K.', stars: 5, when: 'vuosi sitten', text: ['Hyvä paikka! Saa nopeasti autolle pesuajan!'] },
  { name: 'Mimi H.', stars: 5, when: '5 vuotta sitten', text: ['Huippu palvelu ja autosta tuli kuin uusi! Ehdottomasti suosittelen 👍'] },
]

export type WorkCategory = 'ulkopinnat' | 'sisatilat' | 'pakettiautot'

export interface WorkItem {
  image: ImageName
  title: string
  alt: string
  category: WorkCategory
  /** Frame aspect ratio class for the masonry grid. */
  shape: 'wide' | 'tall' | 'square'
}

/** Photos the company itself has published of cars in its hall (Facebook, Google). */
export const work: readonly WorkItem[] = [
  { image: 'corvette-etu', title: 'Chevrolet Corvette', alt: 'Kiiltävä punainen Chevrolet Corvette VIP-Autofixin pesuhallissa', category: 'ulkopinnat', shape: 'wide' },
  { image: 'sisatila-mercedes', title: 'Mercedes-Benz S-sarja, sisätila', alt: 'Puhdistettu Mercedes-Benzin vaalea nahkasisustus ja kojelauta tunnelmavalaistuksessa', category: 'sisatilat', shape: 'wide' },
  { image: 'sprinter', title: 'Mercedes-Benz Sprinter', alt: 'Tummanharmaa Mercedes-Benz Sprinter -pakettiauto pesun jälkeen hallissa', category: 'pakettiautot', shape: 'tall' },
  { image: 'range-rover', title: 'Range Rover', alt: 'Tummanharmaa Range Rover kiiltää pesuhallin valoissa', category: 'ulkopinnat', shape: 'wide' },
  { image: 'sisatila-range-rover', title: 'Range Rover, takapenkit', alt: 'Range Roverin harmaat nahkaiset takaistuimet puhdistettuina', category: 'sisatilat', shape: 'tall' },
  { image: 'kilpi-taka', title: 'Ford Focus RS', alt: 'Valkoinen Ford Focus RS, jonka rekisterikilven kohdalla on keltainen Ammattitaidolla VIP-autofix -kilpi', category: 'ulkopinnat', shape: 'square' },
  { image: 'sisatila-sprinter', title: 'Sprinter, matkustamo', alt: 'Pakettiauton matkustamon tikatut nahkaistuimet puhdistettuina', category: 'pakettiautot', shape: 'wide' },
  { image: 'kia-sorento', title: 'Kia Sorento', alt: 'Valkoinen Kia Sorento pesun jälkeen hallissa', category: 'ulkopinnat', shape: 'tall' },
  { image: 'sisatila-tesla', title: 'Tesla, ohjaamo', alt: 'Teslan vaalea nahkaistuin ja ohjaamo puhdistettuina', category: 'sisatilat', shape: 'tall' },
  { image: 'opel-corsa', title: 'Opel Corsa', alt: 'Punainen Opel Corsa märällä hallin lattialla pesun jälkeen', category: 'ulkopinnat', shape: 'wide' },
  { image: 'sisatila-penkit', title: 'Kangaspenkit', alt: 'Henkilöauton kangasverhoillut etupenkit puhdistettuina', category: 'sisatilat', shape: 'tall' },
  { image: 'mercedes-s', title: 'Mercedes-Benz S-sarja', alt: 'Valkoinen Mercedes-Benz S-sarja pesuhallissa', category: 'ulkopinnat', shape: 'wide' },
  { image: 'corvette-taka', title: 'Corvette takaa', alt: 'Punaisen Corvetten kiiltävä takaosa hallin valoissa', category: 'ulkopinnat', shape: 'wide' },
  { image: 'sisatila-mercedes-taka', title: 'Mercedes-Benz, takatila', alt: 'Mercedes-Benzin vaaleat takaistuimet ja sininen tunnelmavalo', category: 'sisatilat', shape: 'tall' },
  { image: 'toyota-yaris', title: 'Toyota Yaris', alt: 'Punainen Toyota Yaris sivulta hallissa pesun jälkeen', category: 'ulkopinnat', shape: 'wide' },
  { image: 'toimitila-skoda', title: 'Skoda Karoq Lukkotiellä', alt: 'Harmaa Skoda Karoq VIP-Autofixin keltaisen julkisivun edessä', category: 'ulkopinnat', shape: 'wide' },
]

export const workCategories: ReadonlyArray<{ id: WorkCategory | 'kaikki'; label: string }> = [
  { id: 'kaikki', label: 'Kaikki' },
  { id: 'ulkopinnat', label: 'Ulkopinnat' },
  { id: 'sisatilat', label: 'Sisätilat' },
  { id: 'pakettiautot', label: 'Pakettiautot' },
]
