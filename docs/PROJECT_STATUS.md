# PROJECT STATUS – VIP-Autofix

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | VIP-Autofix (toiminimi, Y-tunnus 2371555-1), owner Loay Suliman, Lukkotie 3 B, 80100 Joensuu |
| Original website | https://vipautofixjoensuu.blogspot.com/ (Blogger, 3 posts from 2017 – never linked) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/vip-autofix-demo |
| Live demo | https://samijturunen01.github.io/vip-autofix-demo/ |
| Starter | Hades Design Technical Starter v2.3.2, initialised 2026-12-05 |

## Project-specific requirements and user instructions

- Start prompt: "Read `C:\VERKKOSIVUT\Prompt.md` and follow its instructions. Target website:
  VIP-AUTO FIX. Build the Apollo package." No package module (standard Apollo).

## Conversion strategy

Owner-run car wash / detailing hall. Primary goal: a phone call (or WhatsApp) to book a wash time.
Secondary: booking request form, Facebook "Varaa nyt", price list views, directions. The biggest
barrier was no prices online (a review says so) – solved with the price board on home, services
and /hinnasto. Details: docs/CONVERSION_STRATEGY.md, docs/CONVERSION_MEASUREMENT.md.

## Brand kit

- **Logo colours** (measured from `source-assets/facebook-raw/vipautofix-fb-037.jpg`, the company's
  2024 poster; mean of all yellow / black pixels): yellow **#FAF013**, black **#231F1D**. The wordmark is
  yellow on black (also on the hall sign) → dark base.
- **Colour tokens** (`src/styles/index.css` @theme):
  `signal` #FAF013 (logo yellow) · `signal-deep` #D9CF00 (derived, hover) · `signal-ink` #5C5600
  (derived, text-safe yellow hue) · `carbon` #231F1D (logo black) · `night` #161311, `soot` #2F2A27,
  `ash` #4A443F (derived carbon steps) · `mist` #C9C2B6 (secondary text on dark) · `hall` #F5F3EC,
  `foam` #FBFAF6, `line` #DDD8CA (light grounds tinted toward the yellow – the bright wash hall) ·
  `steel` #57514B (secondary text on light).
- **Fonts:** Anton (display) echoes the condensed, heavy Impact-style lettering of the "VIP-autofix"
  wordmark; Archivo Variable with the width axis (body + condensed heavy caps) echoes the
  "AMMATTITAIDOLLA" line above the wordmark on the poster.
- **Motifs:** (1) the yellow "AMMATTITAIDOLLA / VIP-autofix" plate the company fits on finished cars
  (`PlateBadge`, `.plate`); (2) the hyphen of "VIP-autofix" as the eyebrow marker; (3) dotted price
  leaders from the poster/sign (`.leader`); (4) the yellow/black hazard stripe and skewed panels.
- **Logo:** traced from the poster with potrace (`public/brand/vip-autofix-wordmark*.svg`), not
  redrawn. Favicon = "VIP" of the wordmark on black; theme-color #FAF013; OG image shows the logo.
- **Brand in the wild:** black-and-yellow price sign and "VIP-autofix" sign on a grey building with
  a yellow facade panel; bright white wash hall with blue hose reels; yellow plates on finished cars;
  2017 materials used blue + yellow (outdated).
- **Voice:** short, warm, direct; owner replies with emoji hearts; uses "VIP-Autofix palvelee",
  "Tervetuloa uudet ja vanhat asiakkaat!", slogan "Ammattitaidolla". Site addresses the customer
  with *sinä*, refers to the company by name and to the owner as "Loay".

## Creative direction

- Concept **"Kilpi & kiilto"** (plate and shine): the yellow plate and the gloss of a freshly washed
  car in a bright hall, framed by the black-and-yellow of the company's own signage.
- **Hero composition** (chosen with Prompt §4 "Choosing the hero composition", rebuilt 2026-12-05):
  - *Inventory:* ≈240 own photos (Facebook, Google) – many glossy finished cars and interiors in a
    bright hall, plus the yellow facade; phone photos up to 2048 px, many 960 px; no single
    showpiece clearly outranks the rest.
  - *Material in the hero:* yes – strong, authentic, shows the result the customer buys.
  - *Strongest material:* the volume and variety of finished work (sports car, luxury interior, SUV,
    van, the Ford with the yellow plate).
  - *Candidates:* (A) text on one side, one Corvette photo on the other – the first version;
    (B) oversized headline first, then a strip of five finished cars; (C) typography-led hero with
    photos in the next section.
  - *Chosen: B.* A lost because one car shows one job, not the everyday range, and the single large
    phone photo shows its softness; C lost because it hides strong material. B keeps the H1, value
    proposition, call button and price link in the first screen; on phones the strip follows the
    buttons as a swipeable row. Only the first strip photo is the priority image.
- **Signature moment "Kiiltoviiva":** a band of yellow-white light travels along the strip photo by
  photo (≈1.2 s), and the yellow plate drops onto the strip's top-left corner (clip + transform, no
  fade, so contrast never drops). Decorative layers only; html.intro, cleared after 1.6 s; nothing
  replays on internal navigation; reduced motion → final state.
- Light "hall wall" sections carry the dark price board like the real sign on the wall.

## Current phase

Phase 14 – handover (deployed). Hero rebuilt 2026-12-05 under the updated §4 hero rules.

## Completed

- Research (blog, Google profile incl. 89 reviews, Facebook ~240 photos, poster, hall sign).
- Pages: Etusivu, Palvelut, Autopesu ja sisäpuhdistus, Vahaus ja Ceramic-pinnoite, Hinnasto,
  Työnäytteet (filters + dialog viewer), Yritys, Yhteystiedot (booking form, click-to-load map,
  directions), Tietosuojaseloste, 404.
- Booking form `booking` (demo transport) mirrored in `apps-script/Site.js`.
- Mobile call bar (Soita ja varaa + WhatsApp).
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY,
  CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visually inspected).
- `npm run validate` green; `verify:deploy` OK.

## Remaining (production, after the customer's decision)

- Confirm prices, VAT, payment methods, warranty terms, "Vuodesta 1995", registered name,
  move year, tyre change / repair services (docs/CONTENT_SOURCES.md → Needs confirmation).
- Refresh Google reviews and rating before launch.
- Apps Script + invisible Turnstile (`npm run turnstile -- create`), privacy retention decision and
  approval of the tietosuojaseloste, domain/DNS by the owner, production SEO.

## Design decisions

- All prices shown as "alk." because the sources differ.
- "Vuodesta 1995" not shown (conflicts with the 2016 registration until clarified).
- No competitor content, no third-party brand logos ("Lacroe" on the sign is unidentified).
- Only 5★ Finnish-original reviews quoted; the true 4,6/89 rating always beside them.

## Known issues

- Facebook CDN source URLs in ASSET_PROVENANCE expire (the files are kept locally).

## Asset permissions

All photos are the company's own (Facebook page posts, Google Business uploads) – authorised by
Master Prompt §8. Plates blurred. See docs/ASSET_PROVENANCE.md.

## Testing status

`npm run validate` (lint, typecheck, 134 unit tests, build, check-dist 0 errors/0 warnings,
secret scan, 127 Playwright tests incl. axe, cursor, responsive 360–1440, production preview) –
passing on 2026-12-05. Customer tests: `tests/site/vip-autofix.spec.ts`.

## Deployment status

See the table at the top; deploy via GitHub Actions (`DEPLOY_ENABLED=true` on this repository only).

## Next recommended action

Present the demo and the PDF report to the owner; collect the confirmations listed above.

## Scripts specific to this project

- `node scripts/project/prepare-photos.mjs` – copies chosen raw photos and blurs plates.
- `node scripts/project/brand-assets.mjs` – favicon and OG image from the traced wordmark.
- `npm run images` – responsive WebP/JPEG set.
