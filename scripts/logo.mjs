// Builds web assets from the supplied "logo 1.png":
//  logo.webp       – the artwork exactly as supplied (re-encoded)
//  logo-ink.webp   – same artwork with the cream paper keyed out, for use on any light surface
//  logo-cream.webp – the keyed artwork in warm white, for dark / red surfaces
import sharp from 'sharp'

await sharp('logo 1.png').resize(1000).webp({ quality: 92 }).toFile('public/logo/logo.webp')

const { data, info } = await sharp('logo 1.png').removeAlpha().raw().toBuffer({ resolveWithObject: true })

async function key(rgb, out) {
  const buf = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const a = Math.max(0, Math.min(1, (192 - data[i + 1]) / 140))
    buf.set([...rgb, Math.round(a * 255)], j)
  }
  const png = await sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
  await sharp(png).trim().resize(900).webp({ quality: 92 }).toFile(out)
}

await key([161, 21, 22], 'public/logo/logo-ink.webp')
await key([255, 247, 245], 'public/logo/logo-cream.webp')
await sharp('logo 1.png').resize(128).png().toFile('public/favicon.png')
// small PNGs for the booking email (many inboxes cannot show webp)
for (const tone of ['ink', 'cream']) await sharp(`public/logo/logo-${tone}.webp`).resize(300).png({ palette: true }).toFile(`public/logo/email-${tone}.png`)
console.log('logo assets written')
