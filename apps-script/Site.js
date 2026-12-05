/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * VIP-Autofix: mirrors the booking form (src/forms.ts → bookingForm). The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'booking',
  name: 'VIP-Autofix',
  senderName: 'VIP-Autofix – verkkosivujen ajanvaraus',
  subjectPrefix: 'Uusi aikapyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#FAF013',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'palvelu',
      label: 'Palvelu',
      required: true,
      max: 200,
      options: {
        ulkopesu: 'Ulkopesu',
        'sisa-ja-ulkopesu': 'Sisä- ja ulkopesu',
        'penkkien-pesu': 'Penkkien pesu',
        vahaus: 'Vahaus (takuu 1–2 v)',
        ceramic: 'Ceramic-pinnoite (takuu 3–5 v)',
        muu: 'En ole varma / muu asia',
      },
    },
    { key: 'auto', label: 'Auton merkki ja malli', required: true, min: 2, max: 80 },
    { key: 'ajankohta', label: 'Toivottu päivä tai aika', max: 100 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
    { key: 'message', label: 'Lisätiedot', max: 2000, type: 'long' },
  ],
}
