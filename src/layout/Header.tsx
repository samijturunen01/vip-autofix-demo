import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { PhoneLink } from '../core/media/links'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { Wordmark } from '../components/brand'
import { CallButton, WhatsAppLink } from '../components/ui'
import { company } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-2.5 text-[0.95rem] font-bold [font-variation-settings:'wdth'_86] tracking-[0.06em] uppercase transition-colors xl:px-3.5 ${
    isActive
      ? 'text-signal after:absolute after:inset-x-2.5 after:bottom-1.5 after:h-[4px] after:rounded-sm after:bg-signal xl:after:inset-x-3.5'
      : 'text-mist hover:text-foam'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-ash font-display text-[1.9rem] leading-none ${isActive ? 'text-signal' : 'text-foam hover:text-signal'}`

export function Header() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-ash bg-carbon text-foam">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <HomeLink className="-my-2 flex items-center py-2">
          <Wordmark alt="" className="h-7 w-auto sm:h-8" />
        </HomeLink>

        <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={desktopLink} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallButton location="header" className="btn btn-signal btn-sm hidden sm:inline-flex" label={site.business.phone} />
          <PhoneLink
            phone={site.business.phone}
            location="header_mobile"
            aria-label={`Soita ${site.business.phone}`}
            className="grid size-11 place-items-center rounded-lg bg-signal text-carbon sm:hidden"
          >
            <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          </PhoneLink>
          <button
            {...menu.buttonProps}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-[0.95rem] font-bold tracking-[0.06em] uppercase hover:bg-soot lg:hidden"
          >
            {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            {menu.open ? 'Sulje' : 'Valikko'}
          </button>
        </div>
      </div>

      <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-ash bg-night lg:hidden">
        <ul className="px-5 pt-2 sm:px-8">
          {nav.map((item) => (
            <li key={item.to}>
              <NavItemLink item={item} className={mobileLink} onClick={menu.close} />
            </li>
          ))}
        </ul>
        <div className="grid gap-3 px-5 pt-6 pb-8 sm:grid-cols-2 sm:px-8">
          <CallButton location="mobile_menu" className="btn btn-signal w-full" />
          <WhatsAppLink location="mobile_menu" className="btn btn-line w-full" />
          <p className="text-mist sm:col-span-2">
            Ma–pe 8–18 · La 10–18 · {company.street}, Joensuu
          </p>
        </div>
      </nav>
    </header>
  )
}
