/**
 * VIP-Autofix route registry (Apollo): the single source of truth for every URL. Pure data –
 * Playwright and Node load this file too (registry-purity.test.ts).
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { faqs } from './data/faq'

const hero: RouteDef['preload'] = [
  {
    as: 'image',
    type: 'image/webp',
    imagesrcset: ['480', '720', '960', '1280', '1600', '2048'].map((w) => `images/corvette-etu-${w}.webp ${w}w`).join(', '),
    imagesizes: '(min-width: 1280px) 236px, (min-width: 1024px) 18vw, (min-width: 640px) 38vw, 68vw',
  },
]

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Autopesu, vahaus ja Ceramic-pinnoitus Joensuussa',
      description:
        'VIP-Autofix pesee, vahaa ja pinnoittaa autosi Joensuun Lukkotiellä. Ulkopesu, sisäpuhdistus, penkkien pesu ja takuulliset Ceramic-pinnoitteet. Soita 044 299 1442.',
      nav: { label: 'Etusivu', order: 0 },
      preload: hero,
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – pesut, vahaus ja Ceramic-pinnoite',
      description:
        'VIP-Autofixin palvelut Joensuussa: ulkopesu, sisä- ja ulkopesu, penkkien pesu, vahaus 1–2 vuoden takuulla ja Ceramic-pinnoite 3–5 vuoden takuulla.',
      nav: { label: 'Palvelut', order: 10 },
    },
    {
      id: 'service-wash',
      path: '/palvelut/autopesu-ja-sisapuhdistus',
      title: 'Autopesu ja sisäpuhdistus Joensuussa',
      breadcrumbLabel: 'Autopesu ja sisäpuhdistus',
      description:
        'Ulkopesu, sisä- ja ulkopesu sekä penkkien pesu VIP-Autofixin hallissa Lukkotiellä. Pesuaika nopeasti puhelimella tai WhatsAppilla.',
      jsonLd: ({ url, siteUrl }) => [
        serviceJsonLd({ name: 'Autopesu ja sisäpuhdistus', description: 'Ulkopesu, sisä- ja ulkopesu sekä penkkien pesu.', url, siteUrl, areaServed: site.business.areaServed }),
        faqJsonLd(faqs.wash),
      ],
    },
    {
      id: 'service-coating',
      path: '/palvelut/vahaus-ja-ceramic-pinnoite',
      title: 'Vahaus ja Ceramic-pinnoite Joensuussa',
      breadcrumbLabel: 'Vahaus ja Ceramic-pinnoite',
      description:
        'Pesu sisältä ja ulkoa sekä vahaus 1–2 vuoden tai Ceramic-pinnoite 3–5 vuoden takuulla. Pitkäkestoinen kiilto ja suoja autollesi Joensuussa.',
      jsonLd: ({ url, siteUrl }) => [
        serviceJsonLd({ name: 'Vahaus ja Ceramic-pinnoite', description: 'Pesu sisältä ja ulkoa sekä vahaus tai Ceramic-pinnoite takuulla.', url, siteUrl, areaServed: site.business.areaServed }),
        faqJsonLd(faqs.coating),
      ],
    },
    {
      id: 'prices',
      path: '/hinnasto',
      title: 'Hinnasto – autopesu, vahaus ja Ceramic',
      description: 'VIP-Autofixin hinnasto: ulkopesu, sisä- ja ulkopesu, penkkien pesu, vahauspaketit ja Ceramic-pinnoitteet takuulla. Kysy oman autosi hinta.',
      nav: { label: 'Hinnasto', order: 20 },
    },
    {
      id: 'work',
      path: '/tyonaytteet',
      title: 'Työnäytteet – autoja VIP-Autofixin hallista',
      description: 'Kuvia autoista, jotka VIP-Autofix on pessyt ja puhdistanut Joensuussa: henkilöautoja, sisätiloja ja pakettiautoja.',
      nav: { label: 'Työnäytteet', order: 30 },
    },
    {
      id: 'about',
      path: '/yritys',
      title: 'Yritys – Loay Suliman ja VIP-Autofix',
      description: 'VIP-Autofix on Loay Sulimanin autopesu- ja detaljointiyritys Joensuun Lukkotiellä. Ammattitaidolla – asiakkaiden arvio Googlessa 4,6.',
      nav: { label: 'Yritys', order: 40 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja ajanvaraus',
      description: 'Varaa pesuaika VIP-Autofixiltä: puhelin 044 299 1442, WhatsApp tai lomake. Lukkotie 3 B, Joensuu. Avoinna ma–pe 8–18 ja la 10–18.',
      nav: { label: 'Yhteystiedot', order: 50 },
      sections: [{ id: 'varaa', label: 'Ajanvarauslomake' }],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description: 'Miten VIP-Autofixin verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso hinnasto tai soita VIP-Autofixille 044 299 1442.',
    },
  ],
  site,
)
