/**
 * Generates the favicon and the Open Graph share image from the traced wordmark
 * (public/brand/vip-autofix-wordmark.svg) and the company's own hero photo.
 */
import fs from 'node:fs'
import sharp from 'sharp'

const wordmark = fs.readFileSync('public/brand/vip-autofix-wordmark.svg', 'utf8')
const d = wordmark.match(/ d="([^"]+)"/)[1]

// Favicon: "VIP" of the wordmark, yellow on the logo black.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><clipPath id="v"><rect width="868" height="732"/></clipPath></defs><rect width="64" height="64" rx="12" fill="#231F1D"/><g transform="translate(9.5 13) scale(0.0519)"><path clip-path="url(#v)" fill="#FAF013" fill-rule="evenodd" d="${d}"/></g></svg>\n`
fs.writeFileSync('public/favicon.svg', favicon)

// Open Graph 1200 × 630.
const W = 1200
const H = 630
const photo = await sharp('source-assets/original/facebook/corvette-halli-etu.jpg').resize(760, H, { fit: 'cover', position: 'attention' }).toBuffer()
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <polygon points="0,0 560,0 430,${H} 0,${H}" fill="#231F1D"/>
  <polygon points="560,0 584,0 454,${H} 430,${H}" fill="#FAF013"/>
  <svg x="60" y="150" width="440" height="104" viewBox="0 0 3090 732"><path fill="#FAF013" fill-rule="evenodd" d="${d}"/></svg>
  <text x="62" y="118" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="24" letter-spacing="4" fill="#C9C2B6">AMMATTITAIDOLLA</text>
  <text x="62" y="330" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="38" fill="#FBFAF6">Autopesu, vahaus ja</text>
  <text x="62" y="378" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="38" fill="#FBFAF6">Ceramic-pinnoitus</text>
  <text x="62" y="426" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="38" fill="#FBFAF6">Joensuussa</text>
  <text x="62" y="530" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="26" fill="#FAF013">Lukkotie 3 B · 044 299 1442</text>
</svg>`
await sharp({ create: { width: W, height: H, channels: 3, background: '#231F1D' } })
  .composite([
    { input: photo, left: W - 760, top: 0 },
    { input: Buffer.from(overlay), left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og-vip-autofix.jpg')
console.log('favicon.svg + og-vip-autofix.jpg written')
