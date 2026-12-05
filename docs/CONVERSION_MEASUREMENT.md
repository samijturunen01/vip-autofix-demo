# Conversion measurement – VIP-Autofix

No analytics, pixels or cookies are active in the demo. The starter's `track()` calls are already
in place (safe no-ops) and can be connected to an approved, consent-based tool in production.

## Metrics

| Level | Metric |
|---|---|
| Primary (micro-conversion) | `phone_click` (all locations) + `booking_link_click` (WhatsApp, Facebook Varaa nyt) |
| Qualified inquiry | `form_submit_success` of the booking form (production only) |
| Engagement | Hinnasto page views, `cta_click` (location/label), `directions_click`, `map_load`, gallery use |
| Business outcome | Booked washes and packages – only measurable by the owner (calendar / till); never inferred from clicks |

## Event definitions (already implemented)

| Event | Where | Parameters |
|---|---|---|
| `phone_click` | Header, hero, mobile bar, CTA bands, contact cards, footer | `location` |
| `booking_link_click` | WhatsApp links, Facebook "Varaa nyt" link | `location`, `label` |
| `cta_click` | Price, services and gallery links | `location`, `label` |
| `directions_click` | Reittiohjeet / Avaa Google Mapsissa | `location`, `label` |
| `map_load` | Click-to-load map | – |
| `form_start`, `form_validation_error`, `form_submit_success` | Booking form | form id only |

No personal data is sent with events (starter sanitiser).

## Implementation requirements (production)

1. Customer approval of a tool (GA4 or a privacy-friendly alternative) and a consent banner.
2. `integrations.analytics` is a Zeus add-on in the starter; for Apollo, add it only if purchased.
3. Update the privacy notice when analytics is activated.

## Baseline

No baseline exists: the old site is a 2017 blog without analytics. **No lab speed baseline was
measured for the demo** (Master Prompt §15). Google Business Profile insights (calls, direction
requests) can serve as the before/after reference.

## Future optimisation

Hero headline and CTA wording, the price presentation (alk. vs. fixed prices), the share of WhatsApp
vs. phone, form completion rate.
