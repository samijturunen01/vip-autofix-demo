import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react'
import type { ReactNode } from 'react'
import { ctaClick, ExternalLink, PhoneLink } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { company, whatsappHref } from '../data/company'

export const BOOK_PATH = '/yhteystiedot#varaa'

export function Arrow({ className = 'size-5' }: { className?: string }) {
  return <ArrowRight aria-hidden="true" className={`arrow flex-none ${className}`} strokeWidth={2.4} />
}

/** Primary CTA everywhere: call to book (the company books washes by phone). */
export function CallButton({ location, className = 'btn btn-signal', label }: { location: string; className?: string; label?: ReactNode }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={className}>
      <Phone aria-hidden="true" className="size-5 flex-none" strokeWidth={2.4} />
      {label ?? <>Soita {site.business.phone}</>}
    </PhoneLink>
  )
}

export function WhatsAppLink({ location, className = 'btn btn-line', children = 'WhatsApp' }: { location: string; className?: string; children?: ReactNode }) {
  return (
    <ExternalLink href={whatsappHref} className={className} onClick={ctaClick(location, 'whatsapp', 'booking_link_click')}>
      <MessageCircle aria-hidden="true" className="size-5 flex-none" strokeWidth={2.4} />
      {children}
    </ExternalLink>
  )
}

export function BookLink({ location, className = 'btn btn-line', children = 'Varaa aika lomakkeella' }: { location: string; className?: string; children?: ReactNode }) {
  return (
    <SectionLink to={BOOK_PATH} className={className} onClick={ctaClick(location, 'varaa_lomake')}>
      {children}
      <Arrow />
    </SectionLink>
  )
}

export function Stars({ count = 5, className = 'size-4' }: { count?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-signal" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <Star key={i} className={className} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

/** The true overall Google rating – always shown next to quoted reviews. */
export function GoogleRating({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <Stars />
      <span>
        <strong className="font-extrabold">{company.google.rating}</strong> / 5 Googlessa · {company.google.count} arvostelua
      </span>
    </span>
  )
}

export function SectionHead({ eyebrow, title, children, id, className = '' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="display-lg mt-4">
        {title}
      </h2>
      {children ? <div className="lead mt-5 opacity-90">{children}</div> : null}
    </div>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}

/** Page header for subpages: dark band with eyebrow, H1 and lead. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-carbon text-foam">
      <div aria-hidden="true" className="absolute inset-y-0 right-[-8rem] hidden w-[28rem] -skew-x-[18deg] bg-soot lg:block" />
      <div aria-hidden="true" className="absolute inset-y-0 right-[13rem] hidden w-3 -skew-x-[18deg] bg-signal lg:block" />
      <Container className="relative py-14 sm:py-20">
        <p className="eyebrow text-mist">{eyebrow}</p>
        <h1 className="display-xl mt-5 max-w-4xl">{title}</h1>
        <div className="lead mt-6 max-w-2xl text-mist">{lead}</div>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </Container>
    </section>
  )
}

/** Closing call to action used at the end of pages. */
export function CtaBand({ title = 'Varaa pesuaika – soitto riittää.', text, location }: { title?: string; text?: ReactNode; location: string }) {
  return (
    <section aria-labelledby={`cta-${location}`} className="bg-signal text-carbon on-light">
      <Container className="grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id={`cta-${location}`} className="display-lg">
            {title}
          </h2>
          <p className="lead mt-4 max-w-2xl">
            {text ?? (
              <>
                Loay vastaa puhelimeen ja WhatsAppiin. Avoinna ma–pe 8–18 ja la 10–18, {company.street}, Joensuu.
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <CallButton location={location} className="btn btn-carbon" />
          <WhatsAppLink location={location} className="btn btn-line" />
        </div>
      </Container>
    </section>
  )
}
