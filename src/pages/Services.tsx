import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { PriceBoard } from '../components/PriceBoard'
import { Arrow, CallButton, Container, CtaBand, PageHero, SectionHead, WhatsAppLink } from '../components/ui'

const blocks: ReadonlyArray<{ id: string; eyebrow: string; title: string; text: string; points: string[]; to: string; image: ImageName; alt: string }> = [
  {
    id: 'pesut',
    eyebrow: 'Pesut · alk. 25 €',
    title: 'Autopesu ja sisäpuhdistus',
    text: 'Kun auto kaipaa puhdistusta sisältä tai ulkoa. Valitse pelkkä ulkopesu, sisä- ja ulkopesu tai penkkien pesu – tai kaikki kerralla.',
    points: ['Ulkopesu', 'Sisä- ja ulkopesu', 'Penkkien pesu', 'Henkilö- ja pakettiautot'],
    to: '/palvelut/autopesu-ja-sisapuhdistus',
    image: 'sisatila-range-rover',
    alt: 'Range Roverin puhdistetut nahkaiset takapenkit',
  },
  {
    id: 'pinnoitteet',
    eyebrow: 'Vahaus alk. 100 € · Ceramic alk. 300 €',
    title: 'Vahaus ja Ceramic-pinnoite',
    text: 'Kun haluat kiillon ja suojan, joka kestää. Paketteihin kuuluu aina pesu sisältä ja ulkoa, ja jokaisella on takuu.',
    points: ['Vahaus, takuu 1 tai 2 vuotta', 'Ceramic-pinnoite, takuu 3, 4 tai 5 vuotta', 'Pesu sisältä ja ulkoa mukana'],
    to: '/palvelut/vahaus-ja-ceramic-pinnoite',
    image: 'corvette-taka',
    alt: 'Punaisen Corvetten kiiltävä maalipinta hallin valoissa',
  },
]

export function Services() {
  return (
    <>
      <PageHero
        eyebrow="Palvelut"
        title="Pesusta pinnoitteeseen – samasta hallista"
        lead="VIP-Autofix pesee, puhdistaa, vahaa ja pinnoittaa henkilö- ja pakettiautoja Joensuun Lukkotiellä. Valitse tarpeesi mukaan, hinnat näet suoraan."
      >
        <CallButton location="services_hero" />
        <Link to="/hinnasto" className="btn btn-line" onClick={ctaClick('services_hero', 'hinnasto')}>
          Hinnasto <Arrow />
        </Link>
      </PageHero>

      <section aria-label="Palveluryhmät" className="on-light bg-hall">
        <Container className="space-y-20 py-20 sm:py-24">
          {blocks.map((b, i) => (
            <article key={b.id} id={b.id} aria-labelledby={`${b.id}-otsikko`} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16" data-reveal="">
              <div className={`photo-frame aspect-[4/3] ${i % 2 ? 'lg:order-2' : ''}`}>
                <ResponsiveImage name={b.image} alt={b.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 46vw, calc(100vw - 2.5rem)" />
              </div>
              <div>
                <p className="eyebrow">{b.eyebrow}</p>
                <h2 id={`${b.id}-otsikko`} className="display-lg mt-4">
                  {b.title}
                </h2>
                <p className="lead mt-5 text-steel">{b.text}</p>
                <ul className="mt-6 space-y-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 font-semibold">
                      <span aria-hidden="true" className="h-1.5 w-5 flex-none rounded-sm bg-carbon shadow-[inset_0_-3px_0_var(--color-signal)]" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to={b.to} className="btn btn-carbon mt-8" onClick={ctaClick('services', b.id)}>
                  Lue lisää: {b.title.toLowerCase()} <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section aria-labelledby="palvelut-hinnat" className="on-light bg-foam">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <SectionHead eyebrow="Hinnat" id="palvelut-hinnat" title="Kaikki hinnat yhdellä silmäyksellä">
            Ei piilokuluja eikä arvailua. Tarkka hinta riippuu autostasi – kysy, niin kuulet sen ennen kuin aloitetaan.
          </SectionHead>
          <div>
            <PriceBoard />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton location="services_prices" className="btn btn-carbon" />
              <WhatsAppLink location="services_prices" />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand location="services_end" />
    </>
  )
}
