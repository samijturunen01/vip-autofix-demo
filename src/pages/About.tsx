import { Accessibility, Clock, MapPin } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { PlateBadge } from '../components/brand'
import { Reviews } from '../components/Reviews'
import { CallButton, Container, CtaBand, PageHero, WhatsAppLink } from '../components/ui'
import { company } from '../data/company'

export function About() {
  return (
    <>
      <PageHero
        eyebrow={`${company.tagline} · Joensuu`}
        title="VIP-Autofix – Loay Sulimanin autopesu Joensuussa"
        lead="VIP-Autofix pesee, puhdistaa, vahaa ja pinnoittaa autoja Joensuussa. Yrittäjä Loay Suliman vastaa itse puhelimeen – ja asiakkaat kehuvat palvelua mukavaksi ja jälkeä puhtaaksi."
      >
        <CallButton location="about_hero" />
        <WhatsAppLink location="about_hero" />
      </PageHero>

      <section aria-labelledby="tarina" className="on-light bg-hall">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Yritys</p>
            <h2 id="tarina" className="display-lg mt-4">
              Karsikosta Lukkotielle
            </h2>
            <div className="mt-6 space-y-5 text-[1.1rem] text-steel">
              <p>
                VIP-Autofix aloitti Joensuun Karsikossa, Kettuvaarantiellä. Kaupparekisteriin yritys merkittiin syyskuussa 2016. Nykyään VIP-Autofix
                palvelee omassa hallissaan osoitteessa <strong className="text-carbon">Lukkotie 3 B</strong> – tilavassa ja valoisassa hallissa,
                jonka tunnistaa keltaisesta julkisivusta.
              </p>
              <p>
                Tunnuslause on pysynyt samana: <strong className="text-carbon">ammattitaidolla</strong>. Se näkyy keltaisissa kilvissä, hallin
                hinnastotaulussa ja siinä, miten asiakkaat puhuvat paikasta: ”Mukava henkilö ja tekee puhdasta jälkeä.”
              </p>
              <p>Palveluun kuuluvat pesut, sisäpuhdistus, penkkien pesu, vahaus ja Ceramic-pinnoitteet – henkilöautoille ja pakettiautoille.</p>
            </div>
          </div>
          <div className="relative" data-reveal="">
            <div className="photo-frame aspect-[4/3]">
              <ResponsiveImage name="toimitila-ford" alt="VIP-Autofixin toimitila Lukkotiellä: keltainen julkisivu, VIP-autofix-kyltti ja musta Ford pihalla" fill imgClassName="h-full w-full object-cover" sizes="(min-width: 1024px) 46vw, calc(100vw - 2.5rem)" />
            </div>
            <PlateBadge className="absolute -top-5 right-4 text-[1.3rem]" />
          </div>
        </Container>
      </section>

      <section aria-labelledby="perustiedot" className="on-light bg-foam">
        <Container className="grid gap-5 py-16 sm:grid-cols-3">
          <h2 id="perustiedot" className="sr-only">
            Perustiedot
          </h2>
          <div className="card-light p-6">
            <MapPin aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Osoite</h3>
            <p className="mt-1 text-steel">
              {company.street}, {company.city}
            </p>
          </div>
          <div className="card-light p-6">
            <Clock aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Aukioloajat</h3>
            <p className="mt-1 text-steel">Ma–pe 8–18 · La 10–18 · Su suljettu</p>
          </div>
          <div className="card-light p-6">
            <Accessibility aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Esteettömyys</h3>
            <p className="mt-1 text-steel">{company.accessibility.join(' · ')}</p>
          </div>
        </Container>
      </section>

      <Reviews headingId="yritys-arvostelut" />
      <CtaBand location="about_end" />
    </>
  )
}
