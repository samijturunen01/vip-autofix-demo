import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { FaqList } from '../components/Faq'
import { Arrow, BookLink, CallButton, Container, CtaBand, GoogleRating, PageHero, WhatsAppLink } from '../components/ui'
import { prices, type PriceRow } from '../data/company'
import { faqs, type Faq } from '../data/faq'

interface ServiceContent {
  id: string
  eyebrow: string
  title: string
  lead: string
  needTitle: string
  need: string[]
  options: { title: string; text: string; rows: readonly PriceRow[] }[]
  photos: { image: ImageName; alt: string }[]
  faqs: readonly Faq[]
  other: { to: string; label: string }
}

const wash: ServiceContent = {
  id: 'wash',
  eyebrow: 'Palvelut · Pesut',
  title: 'Autopesu ja sisäpuhdistus Joensuussa',
  lead: 'Kurainen kori, hiekkaiset matot tai tahrat penkeissä? Tuo auto Lukkotielle, niin se puhdistetaan sisältä ja ulkoa – nopeasti ja kohtuuhintaan.',
  needTitle: 'Sopii, kun',
  need: [
    'arjen auto kaipaa kunnon pesua sisältä ja ulkoa',
    'penkeissä on likaa, tahroja tai lemmikin karvoja',
    'myyt autoa ja haluat sen näyttävän parhaalta',
    'työsi pakettiauto tarvitsee siistimisen',
  ],
  options: [
    { title: 'Ulkopesu', text: 'Auton ulkopinnat puhtaiksi.', rows: [prices.washes[0]] },
    { title: 'Sisä- ja ulkopesu', text: 'Auto puhdistetaan sekä ulkoa että sisältä.', rows: [prices.washes[1]] },
    { title: 'Penkkien pesu', text: 'Kun istuimet kaipaavat enemmän kuin imurointia.', rows: [prices.washes[2]] },
  ],
  photos: [
    { image: 'sisatila-tesla', alt: 'Teslan vaalea nahkaistuin ja ohjaamo puhdistettuina' },
    { image: 'sisatila-sprinter', alt: 'Pakettiauton matkustamon nahkaistuimet puhdistettuina' },
    { image: 'kia-sorento', alt: 'Valkoinen Kia Sorento pesun jälkeen hallissa' },
  ],
  faqs: faqs.wash,
  other: { to: '/palvelut/vahaus-ja-ceramic-pinnoite', label: 'Haluatko kestävämmän kiillon? Vahaus ja Ceramic-pinnoite' },
}

const coating: ServiceContent = {
  id: 'coating',
  eyebrow: 'Palvelut · Vahaus ja Ceramic',
  title: 'Vahaus ja Ceramic-pinnoite takuulla',
  lead: 'Kiilto, joka ei katoa ensimmäisessä sateessa. Jokaiseen pakettiin kuuluu pesu sisältä ja ulkoa, ja valitset itse, kuinka pitkän takuun haluat.',
  needTitle: 'Sopii, kun',
  need: [
    'haluat auton pysyvän kiiltävänä pidempään',
    'ostit uuden tai uudemman auton ja haluat suojata maalipinnan',
    'haluat pesun, sisäpuhdistuksen ja suojan samalla kertaa',
    'kaipaat takuuta tehdylle työlle',
  ],
  options: [
    { title: 'Pesu + vahaus', text: 'Pesu sisältä ja ulkoa sekä vahaus. Takuu 1 tai 2 vuotta.', rows: prices.wax },
    { title: 'Pesu + Ceramic-pinnoite', text: 'Pitkäkestoisin vaihtoehto. Takuu 3, 4 tai 5 vuotta.', rows: prices.ceramic },
  ],
  photos: [
    { image: 'corvette-taka', alt: 'Punaisen Corvetten kiiltävä takaosa hallin valoissa' },
    { image: 'range-rover', alt: 'Tummanharmaa Range Rover kiiltää pesuhallissa' },
    { image: 'mercedes-s', alt: 'Valkoinen Mercedes-Benz S-sarja pesuhallissa' },
  ],
  faqs: faqs.coating,
  other: { to: '/palvelut/autopesu-ja-sisapuhdistus', label: 'Riittääkö pesu? Autopesu ja sisäpuhdistus' },
}

function ServicePage({ c }: { c: ServiceContent }) {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <CallButton location={`${c.id}_hero`} />
        <WhatsAppLink location={`${c.id}_hero`} />
      </PageHero>

      <section aria-labelledby={`${c.id}-vaihtoehdot`} className="on-light bg-hall">
        <Container className="grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vaihtoehdot ja hinnat</p>
            <h2 id={`${c.id}-vaihtoehdot`} className="display-lg mt-4">
              Valitse tarpeesi mukaan
            </h2>
            <div className="mt-10 space-y-5">
              {c.options.map((o) => (
                <div key={o.title} className="card-light p-6 sm:p-7" data-reveal="">
                  <h3 className="display-sm">{o.title}</h3>
                  <p className="mt-2 text-steel">{o.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {o.rows.map((r) => (
                      <li key={r.name + (r.note ?? '')} className="flex items-end">
                        <span className="font-semibold">{r.note ? `Takuu ${r.note.replace('takuu ', '')}` : r.name}</span>
                        <span aria-hidden="true" className="leader" />
                        <span className="font-display text-[1.6rem] leading-none whitespace-nowrap">
                          <span className="mr-1 font-sans text-[0.85rem] font-bold text-steel">alk.</span>
                          {r.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-steel">
              Hinnat ovat alkaen-hintoja. Kerro auton merkki ja malli, niin saat hinnan omalle autollesi.{' '}
              <Link to="/hinnasto" className="text-link">
                Koko hinnasto
              </Link>
            </p>
          </div>
          <aside aria-labelledby={`${c.id}-sopii`} className="h-fit rounded-2xl bg-carbon p-7 text-foam lg:sticky lg:top-28 sm:p-9">
            <h2 id={`${c.id}-sopii`} className="display-md">
              {c.needTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {c.need.map((n) => (
                <li key={n} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 flex-none text-signal" strokeWidth={3} />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-ash pt-6">
              <GoogleRating />
              <p className="mt-2 text-[0.95rem] text-mist">”Hyvä paikka! Saa nopeasti autolle pesuajan!” – Silja K., Google-arvostelu</p>
            </div>
            <div className="mt-8 grid gap-3">
              <CallButton location={`${c.id}_aside`} className="btn btn-signal w-full" />
              <BookLink location={`${c.id}_aside`} className="btn btn-line w-full" />
            </div>
          </aside>
        </Container>
      </section>

      <section aria-label="Kuvia hallista" className="bg-carbon">
        <Container className="grid gap-4 py-16 sm:grid-cols-3">
          {c.photos.map((p) => (
            <div key={p.image} className="photo-frame aspect-[4/5]" data-reveal="">
              <ResponsiveImage name={p.image} alt={p.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 640px) 31vw, calc(100vw - 2.5rem)" />
            </div>
          ))}
        </Container>
        <Container className="pb-16">
          <Link to="/tyonaytteet" className="text-link text-foam" onClick={ctaClick(`${c.id}_photos`, 'tyonaytteet')}>
            Lisää kuvia työnäytteissä
          </Link>
        </Container>
      </section>

      <FaqList items={c.faqs} headingId={`${c.id}-ukk`} />

      <section aria-label="Muut palvelut" className="on-light border-t border-line bg-hall">
        <Container className="py-10">
          <Link to={c.other.to} className="group flex items-center justify-between gap-6 text-[1.2rem] font-extrabold">
            {c.other.label}
            <span className="grid size-12 flex-none place-items-center rounded-full bg-carbon text-signal transition-transform group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </Container>
      </section>

      <CtaBand location={`${c.id}_end`} />
    </>
  )
}

export const ServiceWash = () => <ServicePage c={wash} />
export const ServiceCoating = () => <ServicePage c={coating} />
