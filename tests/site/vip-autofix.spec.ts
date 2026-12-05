/**
 * VIP-Autofix customer-specific checks: conversion paths, verified facts, the signature intro,
 * the gallery viewer, the booking form (demo) and the click-to-load map.
 */
import { expect, test } from '@playwright/test'
import { ready, trackErrors, url } from '../starter/helpers'

test('home: H1, primary call CTA and price link are visible in the first screen', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await ready(page)
  const h1 = page.locator('h1')
  await expect(h1).toContainText('Autopesu, vahaus ja Ceramic-pinnoitus Joensuussa')
  await expect(h1).toBeInViewport()
  const call = page.locator('#main a[href="tel:+358442991442"]').first()
  await expect(call).toBeInViewport()
  await expect(page.locator('#main a[href$="/hinnasto"]').first()).toBeVisible()
  expect(errors).toEqual([])
})

test('the signature intro never hides the H1 or the call CTA and does not replay internally', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('#main a[href^="tel:"]').first()).toBeVisible()
  await ready(page)
  await page.locator('#main a[href$="/hinnasto"]').first().click()
  await expect(page).toHaveURL(/\/hinnasto$/)
  await page.locator('[data-home-link]').first().click()
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/)
})

test('prices page shows the price board with the verified wash prices', async ({ page }) => {
  await page.goto(url('/hinnasto'))
  for (const text of ['Ulkopesu', 'Sisä- ja ulkopesu', 'Penkkien pesu', 'Takuu 5 vuotta']) await expect(page.getByText(text).first()).toBeVisible()
  await expect(page.getByText('25 €').first()).toBeVisible()
})

test('reviews show the true Google rating, the source and a link to all reviews', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.getByText('89 arvostelua').first()).toBeVisible()
  await expect(page.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista')).toBeVisible()
  await expect(page.locator('a[href*="search.google.com/local/reviews"]')).toHaveCount(1)
})

test('gallery filters and opens the full-screen viewer', async ({ page }) => {
  await page.goto(url('/tyonaytteet'))
  await ready(page)
  await page.getByRole('button', { name: 'Pakettiautot' }).click()
  const items = page.locator('#main ul button[aria-label^="Avaa kuva"]')
  await expect(items).toHaveCount(2)
  await items.first().click()
  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})

test('booking form: demo submission sends nothing and says so', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) requests.push(r.url())
  })
  const form = page.locator('form[data-form="booking"]')
  await form.getByText('Sisä- ja ulkopesu').click()
  await form.getByLabel('Auton merkki ja malli').fill('Toyota Corolla')
  await form.getByLabel('Nimi').fill('Testi Asiakas')
  await form.getByLabel('Puhelinnumero').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('map loads from Google only after the visitor asks; directions link is present', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await expect(page.locator('a[href*="google.com/maps/dir/"]').first()).toBeVisible()
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(1)
})

test('no page links to or loads from the old blog site', async ({ page }) => {
  for (const path of ['/', '/palvelut', '/hinnasto', '/tyonaytteet', '/yritys', '/yhteystiedot']) {
    await page.goto(url(path))
    expect(await page.content()).not.toContain('blogspot')
  }
})
