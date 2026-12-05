import { CalendarCheck, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { BookingForm } from '../components/BookingForm'
import { SectionLink } from '../core/routing/links'
import { Arrow, Container, PageHero, CallButton, WhatsAppLink } from '../components/ui'
import { company, whatsappHref } from '../data/company'

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot ja ajanvaraus"
        title="Varaa pesuaika"
        lead="Nopeimmin onnistuu puhelimella tai WhatsAppilla. Voit myös jättää aikapyynnön lomakkeella – Loay ottaa yhteyttä ja vahvistaa ajan."
      >
        <CallButton location="contact_hero" />
        <WhatsAppLink location="contact_hero" />
        <SectionLink to="/yhteystiedot#varaa" className="btn btn-line">
          Jätä aikapyyntö <Arrow />
        </SectionLink>
      </PageHero>

      <section aria-labelledby="yhteys-otsikko" className="on-light bg-foam">
        <Container className="grid gap-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <h2 id="yhteys-otsikko" className="sr-only">
            Yhteystiedot
          </h2>
          <div className="card-light p-6">
            <Phone aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Puhelin</h3>
            <PhoneLink phone={site.business.phone} location="contact_card" className="text-link mt-1 inline-block text-[1.2rem]" />
            <p className="mt-1 text-[0.95rem] text-steel">Loay Suliman</p>
          </div>
          <div className="card-light p-6">
            <MessageCircle aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">WhatsApp</h3>
            <ExternalLink href={whatsappHref} className="text-link mt-1 inline-block" onClick={ctaClick('contact_card', 'whatsapp', 'booking_link_click')}>
              Lähetä viesti
            </ExternalLink>
            <p className="mt-1 text-[0.95rem] text-steel">+358 44 299 1442</p>
          </div>
          <div className="card-light p-6">
            <Mail aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Sähköposti</h3>
            <EmailLink email={site.business.email} location="contact_card" className="text-link mt-1 inline-block break-all" />
          </div>
          <div className="card-light p-6">
            <CalendarCheck aria-hidden="true" className="size-6" />
            <h3 className="mt-3 font-extrabold">Facebook</h3>
            <ExternalLink href={company.facebook} className="text-link mt-1 inline-block" onClick={ctaClick('contact_card', 'facebook_varaa', 'booking_link_click')}>
              Pyydä aikaa Varaa nyt -painikkeella
            </ExternalLink>
          </div>
        </Container>
      </section>

      <section id="varaa" aria-labelledby="varaa-otsikko" className="on-light bg-hall">
        <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          <div>
            <p className="eyebrow">Aikapyyntö</p>
            <h2 id="varaa-otsikko" className="display-lg mt-4">
              Jätä aikapyyntö
            </h2>
            <p className="lead mt-4 mb-10 max-w-2xl text-steel">Kerro, mitä autollesi tehdään ja milloin sinulle sopisi. Saat vahvistuksen puhelimitse.</p>
            <BookingForm />
          </div>
          <aside aria-labelledby="aukiolo" className="h-fit space-y-6 rounded-2xl bg-carbon p-7 text-foam lg:sticky lg:top-28">
            <div>
              <h2 id="aukiolo" className="flex items-center gap-2 text-[0.85rem] font-extrabold tracking-[0.16em] text-mist uppercase">
                <Clock aria-hidden="true" className="size-4 text-signal" /> Aukioloajat
              </h2>
              <dl className="mt-4 space-y-2">
                {company.hours.map((h) => (
                  <div key={h.short} className="flex justify-between gap-4 border-b border-ash pb-2">
                    <dt>{h.days}</dt>
                    <dd className="font-bold">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.92rem] text-mist">Arkipyhinä aukioloajat voivat poiketa – varmista puhelimella.</p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 text-[0.85rem] font-extrabold tracking-[0.16em] text-mist uppercase">
                <MapPin aria-hidden="true" className="size-4 text-signal" /> Käyntiosoite
              </h2>
              <p className="mt-3 text-[1.1rem] font-bold">
                {company.street}
                <br />
                {company.city}
              </p>
            </div>
            <CallButton location="contact_aside" className="btn btn-signal w-full" />
          </aside>
        </Container>
      </section>

      <section aria-labelledby="kartta-otsikko" className="bg-carbon text-foam">
        <Container className="grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-mist">Sijainti</p>
            <h2 id="kartta-otsikko" className="display-lg mt-4">
              Lukkotie 3 B, Joensuu
            </h2>
            <p className="lead mt-5 text-mist">Tunnistat paikan keltaisesta julkisivusta ja VIP-autofix-kyltistä. Pihassa on esteetön pysäköinti.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={company.google.directionsUrl} className="btn btn-signal" onClick={ctaClick('contact_map', 'reittiohjeet', 'directions_click')}>
                <Navigation aria-hidden="true" className="size-5" /> Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={company.google.mapsUrl} className="btn btn-line" onClick={ctaClick('contact_map', 'google_maps', 'directions_click')}>
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
          <ClickToLoadEmbed
            title="Kartta: VIP-Autofix, Lukkotie 3 B, Joensuu"
            src={company.google.embedUrl}
            buttonLabel="Näytä kartta"
            className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-soot bg-[radial-gradient(circle_at_30%_40%,var(--color-ash)_0_1px,transparent_1px)] bg-[length:22px_22px] ring-1 ring-ash sm:aspect-[16/10]"
            frameClassName="absolute inset-0 h-full w-full border-0"
            buttonClassName="btn btn-signal relative z-10 mt-4"
          >
            <div className="relative z-10 max-w-sm px-6 text-center">
              <MapPin aria-hidden="true" className="mx-auto size-10 text-signal" />
              <p className="mt-3 font-bold">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
              <p className="mt-1 text-[0.95rem] text-mist">Silloin Google voi käsitellä tietojasi omien ehtojensa mukaisesti.</p>
            </div>
          </ClickToLoadEmbed>
        </Container>
      </section>

      <section aria-labelledby="laskutus" className="on-light bg-foam">
        <Container className="py-12">
          <h2 id="laskutus" className="text-[0.85rem] font-extrabold tracking-[0.16em] text-steel uppercase">
            Yritystiedot
          </h2>
          <p className="mt-3 text-steel">
            VIP-Autofix · Y-tunnus {site.business.businessId} · Kotipaikka Joensuu
          </p>
        </Container>
      </section>
    </>
  )
}
