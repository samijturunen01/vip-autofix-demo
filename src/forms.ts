/**
 * VIP-Autofix form registry. One form: the booking / price request ("Varaa pesuaika").
 * apps-script/Site.js mirrors these fields (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const serviceOptions = [
  { value: 'ulkopesu', label: 'Ulkopesu' },
  { value: 'sisa-ja-ulkopesu', label: 'Sisä- ja ulkopesu' },
  { value: 'penkkien-pesu', label: 'Penkkien pesu' },
  { value: 'vahaus', label: 'Vahaus (takuu 1–2 v)' },
  { value: 'ceramic', label: 'Ceramic-pinnoite (takuu 3–5 v)' },
  { value: 'muu', label: 'En ole varma / muu asia' },
] as const

export const bookingForm: FormSpec = {
  id: 'booking',
  fields: [
    {
      name: 'palvelu',
      label: 'Mitä autollesi tehdään?',
      type: 'radio',
      required: true,
      options: serviceOptions,
      messages: { required: 'Valitse palvelu – tai ”En ole varma”, niin neuvotaan.' },
    },
    { name: 'auto', label: 'Auton merkki ja malli', type: 'text', required: true, minLength: 2, maxLength: 80, messages: { required: 'Kerro auton merkki ja malli.' } },
    { name: 'ajankohta', label: 'Toivottu päivä tai aika', type: 'text', maxLength: 100 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel', messages: { required: 'Anna puhelinnumero, jotta aika voidaan vahvistaa.' } },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
    { name: 'message', label: 'Lisätiedot', type: 'textarea', maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  booking: bookingForm,
}
