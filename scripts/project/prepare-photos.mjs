/**
 * Copies the chosen company photos from the git-ignored source-assets/facebook-raw/ to
 * source-assets/original/ with descriptive names, blurring licence plates first.
 * Run once after `npm run photos:unpack` (see docs/ASSET_PROVENANCE.md).
 */
import sharp from 'sharp'

const RAW = 'source-assets/facebook-raw/'
/** [source file, target, plate regions [x0, y0, x1, y1] in source pixels] */
const photos = [
  ['vipautofix-fb2-077.jpg', 'facebook/corvette-halli-etu.jpg', [[1960, 1020, 2048, 1240]]],
  ['vipautofix-fb2-076.jpg', 'facebook/corvette-halli-taka.jpg', [[430, 930, 560, 1090]]],
  ['vipautofix-fb-036.jpg', 'facebook/toimitila-bmw-julkisivu.jpg', []],
  ['vipautofix-fb2-013.jpg', 'facebook/toimitila-ford-julkisivu.jpg', []],
  ['vipautofix-fb-078.jpg', 'facebook/toimitila-skoda.jpg', []],
  ['vipautofix-fb-028.jpg', 'facebook/kilpi-ford-taka.jpg', []],
  ['vipautofix-fb-030.jpg', 'facebook/kilpi-ford-etu.jpg', []],
  ['vipautofix-fb-009.jpg', 'facebook/sisatila-mercedes-s.jpg', []],
  ['vipautofix-fb-010.jpg', 'facebook/sisatila-mercedes-s-taka.jpg', []],
  ['vipautofix-fb-062.jpg', 'facebook/sisatila-range-rover.jpg', []],
  ['vipautofix-fb-005.jpg', 'facebook/sisatila-sprinter.jpg', []],
  ['vipautofix-fb2-016.jpg', 'facebook/sisatila-penkit.jpg', []],
  ['vipautofix-fb-012.jpg', 'facebook/mercedes-s-halli.jpg', []],
  ['vipautofix-fb-064.jpg', 'facebook/range-rover-halli.jpg', [[1890, 650, 2048, 900]]],
  ['vipautofix-fb2-046.jpg', 'facebook/sprinter-halli.jpg', [[130, 1660, 420, 1890]]],
  ['vipautofix-fb-042.jpg', 'facebook/kia-sorento-halli.jpg', [[920, 1370, 1220, 1515]]],
  ['vipautofix-fb-019.jpg', 'facebook/opel-corsa-halli.jpg', [[1690, 400, 1800, 560]]],
  ['vipautofix-fb-034.jpg', 'facebook/toyota-yaris-halli.jpg', []],
]

for (const [src, target, regions] of photos) {
  const input = sharp(RAW + src)
  const meta = await input.metadata()
  const overlays = []
  for (const [x0, y0, x1, y1] of regions) {
    const left = Math.max(0, x0)
    const top = Math.max(0, y0)
    const width = Math.min(meta.width, x1) - left
    const height = Math.min(meta.height, y1) - top
    const patch = await sharp(RAW + src).extract({ left, top, width, height }).blur(28).toBuffer()
    overlays.push({ input: patch, left, top })
  }
  await sharp(RAW + src).composite(overlays).jpeg({ quality: 92, mozjpeg: true }).toFile('source-assets/original/' + target)
  console.log(target, meta.width + '×' + meta.height, regions.length ? `${regions.length} plate(s) blurred` : '')
}
