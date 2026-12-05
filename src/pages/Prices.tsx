import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { FaqList } from '../components/Faq'
import { PriceBoard } from '../components/PriceBoard'
import { Arrow, CallButton, Container, CtaBand, PageHero, WhatsAppLink } from '../components/ui'
import { faqs } from '../data/faq'

const included = [
  { title: 'Ulkopesu', text: 'Auton ulkopinnat puhtaiksi.' },
  { title: 'Sisä- ja ulkopesu', text: 'Ulkopesun lisäksi auto puhdistetaan sisältä.' },
  { title: 'Penkkien pesu', text: 'Istuimet pestään erikseen – kun imurointi ei riitä.' },
  { title: 'Pesu + vahaus', text: 'Pesu sisältä ja ulkoa sekä vahaus. Takuu 1 tai 2 vuotta.' },
  { title: 'Pesu + Ceramic', text: 'Pesu sisältä ja ulkoa sekä Ceramic-pinnoite. Takuu 3, 4 tai 5 vuotta.' },
]

export function Prices() {
  return (
    <>
      <PageHero
        eyebrow="Hinnasto"
        title="Hinnasto"
        lead="Pesut, vahaus ja Ceramic-pinnoitteet – samat hinnat kuin VIP-Autofixin hallin seinällä. Tarkka hinta riippuu autostasi, joten kysy rohkeasti."
      >
        <CallButton location="prices_hero" label="Kysy hinta: 044 299 1442" />
        <WhatsAppLink location="prices_hero" />
      </PageHero>

      <section aria-label="Hinnat" className="on-light bg-foam">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <PriceBoard />
          <div>
            <h2 className="display-md">Mitä saat?</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {included.map((i) => (
                <div key={i.title} className="py-4">
                  <dt className="font-extrabold">{i.title}</dt>
                  <dd className="mt-1 text-steel">{i.text}</dd>
                </div>
              ))}
            </dl>
            <Link to="/palvelut" className="btn btn-carbon mt-8" onClick={ctaClick('prices', 'palvelut')}>
              Tutustu palveluihin <Arrow />
            </Link>
          </div>
        </Container>
      </section>

      <FaqList items={[faqs.coating[2], faqs.coating[0], faqs.coating[1], faqs.wash[0]]} headingId="hinnasto-ukk" title="Kysyttyä hinnoista" />
      <CtaBand location="prices_end" title="Kysy oman autosi hinta" />
    </>
  )
}
