/**
 * PROJECT WIRING: layout, 404 page and route id → page component.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { About } from '../pages/About'
import { Contact } from '../pages/Contact'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Prices } from '../pages/Prices'
import { Privacy } from '../pages/Privacy'
import { ServiceCoating, ServiceWash } from '../pages/ServicePage'
import { Services } from '../pages/Services'
import { Work } from '../pages/Work'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
export const pages: Record<string, ComponentType> = {
  home: Home,
  services: Services,
  'service-wash': ServiceWash,
  'service-coating': ServiceCoating,
  prices: Prices,
  work: Work,
  about: About,
  contact: Contact,
  privacy: Privacy,
}
