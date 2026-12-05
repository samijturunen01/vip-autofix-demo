/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Sources: the company's own Facebook page and Google Business Profile (docs/ASSET_PROVENANCE.md).
 * Licence plates are blurred in source-assets/original/ by scripts/project/prepare-photos.mjs.
 */
const F = 'source-assets/original/facebook/'
const wide = [480, 720, 960, 1280, 1600, 2048]
const mid = [480, 720, 960, 1280]
const tall = [400, 600, 800, 1100]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Authentic phone photos: a little higher quality than the default keeps the gloss. */
  quality: 82,
  images: {
    'corvette-etu': { file: F + 'corvette-halli-etu.jpg', widths: wide },
    'corvette-taka': { file: F + 'corvette-halli-taka.jpg', widths: mid },
    'toimitila-bmw': { file: F + 'toimitila-bmw-julkisivu.jpg', widths: wide },
    'toimitila-ford': { file: F + 'toimitila-ford-julkisivu.jpg', widths: mid },
    'toimitila-skoda': { file: F + 'toimitila-skoda.jpg', widths: [480, 720, 960] },
    'kilpi-taka': { file: F + 'kilpi-ford-taka.jpg', widths: [480, 720, 960] },
    'kilpi-etu': { file: F + 'kilpi-ford-etu.jpg', widths: tall },
    'sisatila-mercedes': { file: F + 'sisatila-mercedes-s.jpg', widths: wide },
    'sisatila-mercedes-taka': { file: F + 'sisatila-mercedes-s-taka.jpg', widths: [400, 600, 819] },
    'sisatila-range-rover': { file: F + 'sisatila-range-rover.jpg', widths: tall },
    'sisatila-sprinter': { file: F + 'sisatila-sprinter.jpg', widths: mid },
    'sisatila-penkit': { file: F + 'sisatila-penkit.jpg', widths: tall },
    'sisatila-tesla': { file: 'source-assets/original/google/sisatila-tesla.jpg', widths: [400, 655] },
    'mercedes-s': { file: F + 'mercedes-s-halli.jpg', widths: mid },
    'range-rover': { file: F + 'range-rover-halli.jpg', widths: mid },
    sprinter: { file: F + 'sprinter-halli.jpg', widths: tall },
    'kia-sorento': { file: F + 'kia-sorento-halli.jpg', widths: tall },
    'opel-corsa': { file: F + 'opel-corsa-halli.jpg', widths: mid },
    'toyota-yaris': { file: F + 'toyota-yaris-halli.jpg', widths: mid },
  },
}
