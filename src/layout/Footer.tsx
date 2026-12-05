import { Link } from 'react-router'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { HomeLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { Wordmark } from '../components/brand'
import { company, whatsappHref } from '../data/company'

const links = [
  { to: '/palvelut/autopesu-ja-sisapuhdistus', label: 'Autopesu ja sisäpuhdistus' },
  { to: '/palvelut/vahaus-ja-ceramic-pinnoite', label: 'Vahaus ja Ceramic-pinnoite' },
  { to: '/hinnasto', label: 'Hinnasto' },
  { to: '/tyonaytteet', label: 'Työnäytteet' },
  { to: '/yritys', label: 'Yritys' },
  { to: '/yhteystiedot', label: 'Yhteystiedot' },
]

export function Footer() {
  return (
    <footer className="bg-night pb-24 text-mist lg:pb-0">
      <div aria-hidden="true" className="h-2 bg-[repeating-linear-gradient(-60deg,var(--color-signal)_0_18px,var(--color-carbon)_18px_36px)]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <HomeLink className="inline-block">
            <Wordmark alt="" className="h-10 w-auto" />
          </HomeLink>
          <p className="mt-4 text-[0.82rem] font-extrabold tracking-[0.16em] text-foam uppercase [font-variation-settings:'wdth'_80]">
            {company.tagline} · Joensuu
          </p>
          <p className="mt-4 max-w-xs">Autopesu, vahaus ja Ceramic-pinnoitus Joensuun Lukkotiellä.</p>
        </div>
        <div>
          <h2 className="text-[0.82rem] font-extrabold tracking-[0.16em] text-foam uppercase">Ota yhteyttä</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <PhoneLink phone={site.business.phone} location="footer" className="text-link text-foam" />
            </li>
            <li>
              <ExternalLink href={whatsappHref} className="text-link text-foam">
                WhatsApp
              </ExternalLink>
            </li>
            <li>
              <EmailLink email={site.business.email} location="footer" className="text-link break-all text-foam" />
            </li>
            <li>
              <ExternalLink href={company.facebook} className="text-link text-foam">
                Facebook
              </ExternalLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-[0.82rem] font-extrabold tracking-[0.16em] text-foam uppercase">Aukioloajat</h2>
          <dl className="mt-4 space-y-1">
            {company.hours.map((h) => (
              <div key={h.short} className="flex gap-3">
                <dt className="w-16 font-bold text-foam">{h.short}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4">
            {company.street}
            <br />
            {company.city}
          </p>
        </div>
        <nav aria-label="Alatunnisteen linkit">
          <h2 className="text-[0.82rem] font-extrabold tracking-[0.16em] text-foam uppercase">Sivusto</h2>
          <ul className="mt-4 space-y-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-foam hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-ash">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-[0.92rem] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            © VIP-Autofix · Y-tunnus {site.business.businessId}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="underline underline-offset-4 hover:text-foam" />
            <DemoNotice className="text-mist">– Hades Designin konsepti VIP-Autofixille, ei yrityksen virallinen verkkosivusto.</DemoNotice>
          </div>
        </div>
      </div>
    </footer>
  )
}
