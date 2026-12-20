import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const LOGO = 'public/images/brand/ak-logo.png'
const OUT = 'public'
mkdirSync(`${OUT}/images/brand`, { recursive: true })

const BG = '#0B0B0F'

// Square icons: logo fills the canvas (it already has a dark background),
// with a small safe-area inset so edges stay crisp.
async function squareIcon(size, file, padRatio = 0.06) {
  const inner = Math.round(size * (1 - padRatio * 2))
  const logo = await sharp(LOGO).resize(inner, inner, { fit: 'cover' }).png().toBuffer()
  const pad = Math.round((size - inner) / 2)
  await sharp({
    create: { width: size, height: size, channels: 4, background: BG },
  })
    .composite([{ input: logo, left: pad, top: pad }])
    .png()
    .toFile(`${OUT}/${file}`)
  console.log('✓', file)
}

await squareIcon(16, 'favicon-16x16.png', 0)
await squareIcon(32, 'favicon-32x32.png', 0)
await squareIcon(48, 'favicon.ico', 0)
await squareIcon(180, 'apple-touch-icon.png', 0.08)
await squareIcon(192, 'android-chrome-192x192.png', 0.08)
await squareIcon(512, 'android-chrome-512x512.png', 0.08)

// ---------- OG image: 1200x630 ----------
const logoSize = 340
const logo = await sharp(LOGO)
  .resize(logoSize, logoSize, { fit: 'cover' })
  .png()
  .toBuffer()

const textSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
  </defs>
  <text x="470" y="265" font-family="Arial, Helvetica, sans-serif" font-size="76" font-weight="bold" fill="#F8F8FC" letter-spacing="-1">Ahmed Khairy</text>
  <text x="474" y="335" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="600" fill="url(#g)" letter-spacing="4">FRONTEND DEVELOPER</text>
  <rect x="474" y="380" width="120" height="4" rx="2" fill="url(#g)"/>
  <text x="474" y="450" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#A0A0B5">Modern, responsive digital experiences</text>
</svg>`

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: BG },
})
  .composite([
    { input: logo, left: 80, top: (630 - logoSize) / 2 },
    { input: Buffer.from(textSvg), left: 0, top: 0 },
  ])
  .png()
  .toFile(`${OUT}/images/brand/og-image.png`)
console.log('✓ og-image.png')
