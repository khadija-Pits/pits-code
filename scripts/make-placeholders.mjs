// Generates neutral WebP placeholders at the final image paths.
// Replace a placeholder by dropping the real file at the same path (same name,
// any size with a similar aspect ratio). Existing files are never overwritten
// unless you pass --force.
//
//   npm run images:placeholders
//   npm run images:placeholders -- --force

import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('public/images')
const force = process.argv.includes('--force')

/** [relative path, width, height, label] */
const manifest = [
  // Shared
  ['shared/hero-cleanroom.webp', 900, 700, 'Hero – cleanroom technician'],
  ['shared/request-help.webp', 900, 700, 'Request Help – lab photo'],
  ['shared/dashboard.webp', 800, 518, 'Customer dashboard screenshot'],
  ['shared/verify-your-data.webp', 800, 520, 'Verify your data'],

  // Service cards (home + service pages)
  ['services/hard-drive-recovery.webp', 600, 400, 'Hard Drive Recovery'],
  ['services/ssd-data-recovery.webp', 600, 400, 'SSD Data Recovery'],
  ['services/raid-data-recovery.webp', 600, 400, 'RAID Data Recovery'],
  ['services/apple-data-recovery.webp', 600, 400, 'Apple Data Recovery'],
  ['services/usb-flash-drive-recovery.webp', 600, 400, 'USB Flash Drive Recovery'],
  ['services/external-hard-drive-recovery.webp', 600, 400, 'External Hard Drive Recovery'],
  ['services/laptop-data-recovery.webp', 600, 400, 'Laptop Data Recovery'],
  ['services/nas-data-recovery.webp', 600, 400, 'NAS Data Recovery'],

  // Hard Drive Recovery page
  ['services/hard-drive-recovery/hero.webp', 900, 700, 'Hard drive – hero'],
  ['services/hard-drive-recovery/expert.webp', 700, 500, 'Open hard drive'],
  ['services/hard-drive-recovery/type-sata.webp', 400, 300, 'SATA drive'],
  ['services/hard-drive-recovery/type-sas.webp', 400, 300, 'SAS drive'],
  ['services/hard-drive-recovery/type-helium.webp', 400, 300, 'Helium drive'],
  ['services/hard-drive-recovery/type-hybrid.webp', 400, 300, 'Hybrid drive'],
  ['services/hard-drive-recovery/cleanroom-poster.webp', 960, 540, 'Cleanroom video poster'],

  // About page
  ['locations/hero.webp', 900, 700, 'Locations – hero'],
  ['about/hero.webp', 900, 700, 'About – team in cleanroom'],
  ['about/who-we-are-poster.webp', 1280, 720, 'Who We Are video poster'],
  ['about/approach.webp', 700, 500, 'Lab microscope'],
  ['about/expertise-poster.webp', 960, 540, 'Recovery in action video poster'],
  ['about/legit.webp', 800, 534, 'Hard drive evaluation in the lab'],
  ['about/locations-map.webp', 1140, 425, 'US map of lab locations'],

  // Blog cards
  ['blog/post-1.webp', 600, 400, 'Blog post 1'],
  ['blog/post-2.webp', 600, 400, 'Blog post 2'],
  ['blog/post-3.webp', 600, 400, 'Blog post 3'],
  ['blog/common-hard-drive-problems.webp', 600, 400, 'Blog – common HDD problems'],
  ['blog/fire-damaged-hard-drive.webp', 600, 400, 'Blog – fire damaged HDD'],
  ['blog/hard-drive-grinding.webp', 600, 400, 'Blog – grinding HDD'],

  // Video testimonial thumbnails
  ...Array.from({ length: 9 }, (_, i) => [
    `stories/story-${i + 1}.webp`,
    640,
    360,
    `Client story ${i + 1}`,
  ]),
]

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

let made = 0
for (const [rel, w, h, label] of manifest) {
  const out = path.join(root, rel)
  if (!force && fs.existsSync(out)) continue
  fs.mkdirSync(path.dirname(out), { recursive: true })
  const fs1 = Math.round(Math.min(w, h) / 14)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="#E3E3E3"/>
    <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#c9c9c9" stroke-width="2" stroke-dasharray="10 8"/>
    <text x="50%" y="48%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fs1}" font-weight="700" fill="#54595F">${escape(label)}</text>
    <text x="50%" y="${48 + 100 / 12}%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(fs1 * 0.7)}" fill="#8a8f95">${w} × ${h} · placeholder</text>
  </svg>`
  await sharp(Buffer.from(svg)).webp({ quality: 70 }).toFile(out)
  made++
}

console.log(`Placeholders: ${made} created, ${manifest.length - made} kept.`)
