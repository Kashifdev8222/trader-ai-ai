/**
 * Compress public/ images (webp) to web-friendly sizes.
 * Usage: node scripts/compress-images.mjs
 */
import sharp from 'sharp'
import { renameSync, statSync } from 'fs'

const JOBS = [
  // [path, maxWidth, quality]
  ['public/TRADER AI THUMBNAIL 3.webp', 1280, 72],
  ['public/Trade AI.webp', 900, 75],
  ['public/Theaitrader-logo.webp', 512, 80],
  ['public/trader-ai-logo-official.webp', 512, 80],
  ['public/Trader-ai-img-2-794x1024_11zon.webp', 800, 75],
  ['public/traderai-responsive-device.webp', 800, 75],
]

for (const [path, width, quality] of JOBS) {
  const before = statSync(path).size
  const tmp = path + '.tmp'
  await sharp(path)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(tmp)
  const after = statSync(tmp).size
  renameSync(tmp, path)
  console.log(`${path}: ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB (${Math.round((1 - after / before) * 100)}% smaller)`)
}
console.log('done')
