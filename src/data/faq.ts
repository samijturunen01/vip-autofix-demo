/**
 * Frequently asked questions. Pure data (also read by src/routes.ts for FAQ structured data).
 * Answers state only verified facts or point the customer to ask; no invented promises.
 */
export interface Faq {
  question: string
  answer: string
}

export const faqs = {
  wash: [
    {
      question: 'Miten varaan pesuajan?',
      answer:
        'Soita numeroon 044 299 1442 tai lähetä viesti WhatsAppissa samaan numeroon. Voit myös pyytää aikaa VIP-Autofixin Facebook-sivun Varaa nyt -painikkeella tai tämän sivuston lomakkeella.',
    },
    {
      question: 'Mitä eroa on ulkopesulla ja sisä- ja ulkopesulla?',
      answer:
        'Ulkopesussa pestään auton ulkopinnat. Sisä- ja ulkopesussa auto puhdistetaan lisäksi sisältä. Jos penkeissä on tahroja tai likaa, kysy samalla penkkien pesua.',
    },
    {
      question: 'Kauanko pesu kestää?',
      answer:
        'Kesto riippuu auton koosta, kunnosta ja valitusta palvelusta. Kysy arvio, kun varaat ajan – niin tiedät, milloin auto on valmis.',
    },
    {
      question: 'Pestäänkö myös pakettiautoja?',
      answer: 'Kyllä. VIP-Autofixin hallissa on pesty esimerkiksi Mercedes-Benz Sprintereitä ja muita pakettiautoja. Kerro auton malli, kun varaat ajan.',
    },
  ],
  coating: [
    {
      question: 'Mitä eroa on vahauksella ja Ceramic-pinnoitteella?',
      answer:
        'Molempiin kuuluu auton pesu sisältä ja ulkoa. Vahauspaketeissa takuu on 1 tai 2 vuotta, Ceramic-pinnoitteissa 3, 4 tai 5 vuotta. Ceramic on siis pitkäkestoisempi vaihtoehto.',
    },
    {
      question: 'Mitä takuu kattaa?',
      answer: 'Takuun sisällön ja ehdot kerrotaan mielellään puhelimessa tai paikan päällä ennen työn aloittamista.',
    },
    {
      question: 'Miksi hinnat ovat alkaen-hintoja?',
      answer:
        'Lopullinen hinta riippuu autosta ja valitusta paketista. Kerro auton merkki ja malli, niin saat hinnan omalle autollesi.',
    },
  ],
} satisfies Record<string, Faq[]>
