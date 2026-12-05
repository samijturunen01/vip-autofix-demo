import { Clock, MapPin, Navigation } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ctaClick, ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { PlateBadge } from '../components/brand'
import { PriceBoard } from '../components/PriceBoard'
import { Reviews } from '../components/Reviews'
import { Arrow, CallButton, Container, CtaBand, GoogleRating, SectionHead, WhatsAppLink } from '../components/ui'
import { WorkGallery } from '../components/WorkGallery'
import { company } from '../data/company'
import type { ImageName } from '../core/media/ResponsiveImage'
import { endIntro, hasIntro } from '../core/intro'

const services: ReadonlyArray<{ no: string; title: string; text: string; price: string; to: string; image: ImageName; alt: string }> = [
  {
    no: '01',
    title: 'Pesut ja sisäpuhdistus',
    text: 'Ulkopesu, sisä- ja ulkopesu tai penkkien pesu. Arjen auto puhtaaksi sisältä ja ulkoa – myös pakettiautot.',
    price: 'alk. 25 €',
    to: '/palvelut/autopesu-ja-sisapuhdistus',
    image: 'sisatila-penkit',
    alt: 'Puhdistetut kangaspenkit henkilöautossa',
  },
  {
    no: '02',
    title: 'Pesu + vahaus',
    text: 'Auto pestään sisältä ja ulkoa ja vahataan. Valitse 1 tai 2 vuoden takuulla.',
    price: 'alk. 100 €',
    to: '/palvelut/vahaus-ja-ceramic-pinnoite',
    image: 'opel-corsa',
    alt: 'Kiiltävä punainen Opel Corsa pesuhallissa',
  },
  {
    no: '03',
    title: 'Pesu + Ceramic-pinnoite',
    text: 'Pitkäkestoisin suoja ja kiilto: Ceramic-pinnoite 3, 4 tai 5 vuoden takuulla.',
    price: 'alk. 300 €',
    to: '/palvelut/vahaus-ja-ceramic-pinnoite',
    image: 'range-rover',
    alt: 'Tummanharmaa Range Rover kiiltää hallin valoissa',
  },
]

export function Home() {
  // The signature moment lasts ≈1.3 s; then the intro state is cleared (it never replays internally).
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1600)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      {/* HERO — text on one side, the company's strongest photo on the other; the signature
          "Kiiltoviiva" moment (styles: .shine, .plate-drop) plays only on the photo. */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-carbon text-foam">
        <div aria-hidden="true" className="absolute inset-y-0 left-[44%] hidden w-[30rem] -skew-x-[18deg] bg-soot lg:block" />
        <Container className="relative grid gap-12 pt-10 pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:pt-16 lg:pb-20">
          <div>
            <p className="eyebrow text-mist">Ammattitaidolla · Lukkotie 3 B, Joensuu</p>
            <h1 id="hero-title" className="display-xl mt-5">
              Autopesu, vahaus ja <span className="text-signal">Ceramic-pinnoitus</span> Joensuussa
            </h1>
            <p className="lead mt-6 max-w-xl text-mist">
              Tuo autosi VIP-Autofixin halliin: pestään sisältä ja ulkoa, vahataan tai pinnoitetaan takuulla. Pesuajan saat nopeasti – soita tai laita
              WhatsApp-viesti.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton location="hero" />
              <Link to="/hinnasto" className="btn btn-line" onClick={ctaClick('hero', 'hinnasto')}>
                Katso hinnasto <Arrow />
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.98rem] text-mist">
              <li>
                <GoogleRating />
              </li>
              <li className="inline-flex items-center gap-2">
                <Clock aria-hidden="true" className="size-4 text-signal" /> Ma–pe 8–18 · La 10–18
              </li>
            </ul>
          </div>

          <figure className="relative">
            <div className="photo-frame aspect-[4/3] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] ring-1 ring-ash">
              <ResponsiveImage
                name="corvette-etu"
                alt="Juuri pesty punainen Chevrolet Corvette kiiltää VIP-Autofixin valoisassa pesuhallissa"
                priority
                fill
                imgClassName="h-full w-full object-cover object-[40%_55%]"
                sizes="(min-width: 1024px) 56vw, calc(100vw - 2.5rem)"
              />
              <div className="shine" aria-hidden="true" />
            </div>
            <PlateBadge className="plate-drop absolute -bottom-5 left-4 text-[1.35rem] sm:left-6 sm:text-[1.7rem] lg:-left-6" />
            <figcaption className="mt-9 hidden text-right text-[0.9rem] text-mist sm:block">Chevrolet Corvette VIP-Autofixin hallissa</figcaption>
          </figure>
        </Container>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="palvelut-otsikko" className="on-light bg-hall">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Palvelut" id="palvelut-otsikko" title="Kolme tapaa saada auto kiiltämään">
              Pikapesusta pitkäkestoiseen pinnoitteeseen. Kaikki tehdään VIP-Autofixin omassa hallissa Lukkotiellä.
            </SectionHead>
            <Link to="/palvelut" className="btn btn-carbon mt-8" onClick={ctaClick('home_services', 'palvelut')}>
              Kaikki palvelut <Arrow />
            </Link>
          </div>
          <ol className="space-y-5">
            {services.map((s) => (
              <li key={s.no} data-reveal="">
                <Link
                  to={s.to}
                  className="group grid overflow-hidden rounded-2xl border border-line bg-foam transition-colors hover:border-carbon sm:grid-cols-[11rem_1fr]"
                  onClick={ctaClick('home_services', s.no)}
                >
                  <span className="photo-frame zoom-on-hover relative block aspect-[16/9] rounded-none sm:aspect-auto">
                    <ResponsiveImage name={s.image} alt={s.alt} fill imgClassName="h-full w-full object-cover" sizes="(min-width: 640px) 11rem, calc(100vw - 2.5rem)" />
                  </span>
                  <span className="block p-6">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-[1.1rem] text-steel">{s.no}</span>
                      <span className="rounded-md bg-carbon px-2.5 py-1 text-[0.95rem] font-extrabold whitespace-nowrap text-signal">{s.price}</span>
                    </span>
                    <span className="display-sm mt-2 block">{s.title}</span>
                    <span className="mt-2 block text-steel">{s.text}</span>
                    <span className="mt-4 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4 group-hover:decoration-4">
                      Lue lisää <Arrow className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* PRICES — the company's own black-and-yellow sign, on a light "hall wall" */}
      <section aria-labelledby="hinnat-otsikko" className="on-light bg-foam">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <SectionHead eyebrow="Hinnasto" id="hinnat-otsikko" title="Hinnat näkyvillä – ei arvailua">
            Samat hinnat kuin hallin seinällä. Kerro auton malli, niin kuulet tarkan hinnan ennen kuin työ alkaa.
          </SectionHead>
          <div data-reveal="">
            <PriceBoard />
            <p className="mt-5">
              <Link to="/hinnasto" className="text-link" onClick={ctaClick('home_prices', 'hinnasto')}>
                Mitä paketteihin kuuluu? Avaa hinnasto
              </Link>
            </p>
          </div>
        </Container>
      </section>

      {/* BRAND IN THE WILD — the yellow plate */}
      <section aria-labelledby="kilpi-otsikko" className="bg-carbon text-foam">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="grid grid-cols-[1.15fr_1fr] gap-4" data-reveal="">
            <div className="photo-frame aspect-[3/4]">
              <ResponsiveImage name="kilpi-etu" alt="Valkoinen Ford Focus RS, jonka keulassa on keltainen Ammattitaidolla VIP-autofix -kilpi" fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 26vw, 52vw" />
            </div>
            <div className="grid gap-4">
              <div className="photo-frame aspect-square">
                <ResponsiveImage name="kilpi-taka" alt="Ford Focus RS takaa, keltainen VIP-autofix-kilpi rekisterikilven paikalla hallissa" fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 22vw, 44vw" />
              </div>
              <div className="photo-frame aspect-square">
                <ResponsiveImage name="sisatila-mercedes" alt="Mercedes-Benzin puhdistettu vaalea nahkasisustus" fill imgClassName="h-full w-full object-cover object-[30%_50%]" sizes="(min-width: 1024px) 22vw, 44vw" />
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow text-mist">Ammattitaidolla · Lukkotie, Joensuu</p>
            <h2 id="kilpi-otsikko" className="display-lg mt-4">
              Keltainen kilpi, puhdas jälki
            </h2>
            <p className="lead mt-6 text-mist">
              Keltainen ”Ammattitaidolla”-kilpi on VIP-Autofixin tunnus – sama keltainen ja musta kuin hallin seinän kyltissä. Hallissa on laitettu kuntoon
              pikkuautoja, farmareita, urheiluautoja ja pakettiautoja.
            </p>
            <p className="mt-6 text-mist">
              Asiakkaat kehuvat Googlessa erityisesti nopeaa ajanvarausta, puhdasta jälkeä ja kohtuullisia hintoja.
            </p>
            <Link to="/tyonaytteet" className="btn btn-signal mt-8" onClick={ctaClick('home_plate', 'tyonaytteet')}>
              Katso työnäytteet <Arrow />
            </Link>
          </div>
        </Container>
      </section>

      {/* WORK */}
      <section aria-labelledby="tyot-otsikko" className="on-light bg-hall">
        <Container className="py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Työnäytteet" id="tyot-otsikko" title="Suoraan hallista">
              Kuvat ovat VIP-Autofixin omia: asiakkaiden autoja pesun ja puhdistuksen jälkeen.
            </SectionHead>
            <Link to="/tyonaytteet" className="btn btn-line" onClick={ctaClick('home_work', 'tyonaytteet')}>
              Kaikki kuvat <Arrow />
            </Link>
          </div>
          <div className="mt-10">
            <WorkGallery limit={6} />
          </div>
        </Container>
      </section>

      <Reviews limit={6} />

      {/* VISIT */}
      <section aria-labelledby="kaynti-otsikko" className="on-light bg-foam">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="photo-frame aspect-[4/3]" data-reveal="">
            <ResponsiveImage name="toimitila-bmw" alt="VIP-Autofixin toimitila Lukkotiellä: keltainen julkisivu, VIP-autofix-hinnastokyltti ja pesty BMW pihalla" fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 52vw, calc(100vw - 2.5rem)" />
          </div>
          <div>
            <SectionHead eyebrow="Näin varaat ajan" id="kaynti-otsikko" title="Soita, tuo auto, hae kiiltävänä." />
            <ol className="mt-8 space-y-5">
              {[
                ['Sovi aika', 'Soita tai laita WhatsApp-viesti numeroon 044 299 1442. Voit myös jättää aikapyynnön lomakkeella.'],
                ['Tuo auto Lukkotielle', 'Osoite on Lukkotie 3 B, Joensuu. Tunnistat paikan keltaisesta julkisivusta ja VIP-autofix-kyltistä. Esteetön pysäköinti.'],
                ['Hae puhdas auto', 'Valmistumisaika sovitaan, kun tuot auton. Vahaus- ja pinnoituspaketeissa kysy samalla takuun ehdot.'],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="grid size-12 place-items-center rounded-lg bg-signal font-display text-[1.5rem] text-carbon ring-2 ring-carbon ring-inset">{i + 1}</span>
                  <span>
                    <span className="block text-[1.15rem] font-extrabold">{t}</span>
                    <span className="mt-1 block text-steel">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton location="home_visit" className="btn btn-carbon" />
              <WhatsAppLink location="home_visit" />
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-steel">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" /> {company.street}, Joensuu
              </span>
              <ExternalLink href={company.google.directionsUrl} className="text-link inline-flex items-center gap-1.5" onClick={ctaClick('home_visit', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-4" /> Reittiohjeet
              </ExternalLink>
            </p>
          </div>
        </Container>
      </section>

      <CtaBand location="home_end" title="Auto kiiltämään ennen viikonloppua?" />
    </>
  )
}
