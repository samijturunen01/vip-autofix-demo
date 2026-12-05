import { ExternalLink } from '../core/media/links'
import { company, reviews } from '../data/company'
import { GoogleRating, Stars } from './ui'

/**
 * Genuine Google reviews, quoted word for word, next to the true overall rating, the check date
 * and a link to all reviews (Master Prompt §6). Never in structured data.
 */
export function Reviews({ limit = reviews.length, headingId = 'arvostelut' }: { limit?: number; headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="bg-carbon text-foam">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-mist">Asiakkaiden sanoin</p>
            <h2 id={headingId} className="display-lg mt-4">
              ”Puhdas, kiiltävä auto!”
            </h2>
          </div>
          <div className="card-dark p-5">
            <GoogleRating className="text-lg" />
            <p className="mt-2 text-[0.92rem] text-mist">Tilanne tarkistettu {company.google.checked}</p>
          </div>
        </div>

        <ul className="mt-12 columns-1 gap-5 md:columns-2 xl:columns-3">
          {reviews.slice(0, limit).map((r) => (
            <li key={r.name} data-reveal="" className="card-dark mb-5 break-inside-avoid p-6">
              <figure>
                <div className="flex items-center justify-between gap-3">
                  <Stars count={r.stars} />
                  <span className="text-[0.8rem] font-bold tracking-[0.12em] text-mist uppercase">Google-arvostelu</span>
                </div>
                <span className="sr-only">{r.stars} tähteä viidestä.</span>
                <blockquote className="mt-4 text-[1.08rem] leading-relaxed">
                  {r.text.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-4 text-[0.95rem] text-mist">
                  <strong className="text-foam">{r.name}</strong> · {r.when}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-3xl text-[0.95rem] text-mist">
          Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista. Valitut lainaukset ovat 5 tähden arvosteluja; kokonaisarvio{' '}
          {company.google.rating}/5 perustuu kaikkiin {company.google.count} arvosteluun.{' '}
          <ExternalLink href={company.google.reviewsUrl} className="text-link text-foam">
            Lue kaikki arvostelut Googlessa
          </ExternalLink>
        </p>
      </div>
    </section>
  )
}
