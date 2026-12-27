export type FilterId = 'none' | 'bw' | 'glam' | 'warm' | 'golden' | 'vintage' | 'fade'

/** `css` previews the live video; `grabFrame` bakes the same look into captured pixels (works in every browser). */
export const filters: { id: FilterId; label: string; css: string }[] = [
  { id: 'none', label: 'Original', css: '' },
  { id: 'bw', label: 'Vintage B&W', css: 'grayscale contrast-115' },
  { id: 'glam', label: 'High-Key Glam', css: 'grayscale brightness-110 contrast-125' },
  { id: 'warm', label: 'Warm Film', css: 'sepia-[.22] saturate-[1.18]' },
  { id: 'golden', label: 'Golden Glow', css: 'brightness-105 saturate-[1.28] sepia-[.16]' },
  { id: 'vintage', label: 'Soft Sepia', css: 'sepia-[.55] contrast-105' },
  { id: 'fade', label: 'Retro Fade', css: 'contrast-90 brightness-105 saturate-[.82]' },
]

function applyFilter(ctx: CanvasRenderingContext2D, w: number, h: number, filter: FilterId) {
  if (filter === 'none') return
  const img = ctx.getImageData(0, 0, w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], g = d[i + 1], b = d[i + 2]
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b
    if (filter === 'bw') r = g = b = (l - 128) * 1.15 + 128
    else if (filter === 'glam') r = g = b = (l * 1.08 - 128) * 1.28 + 128
    else if (filter === 'vintage') {
      r = (r * 0.45 + (l * 1.2 + 14) * 0.55) * 0.95 + 16
      g = (g * 0.45 + (l * 1.04 + 6) * 0.55) * 0.95 + 11
      b = (b * 0.45 + l * 0.82 * 0.55) * 0.95 + 12
    } else if (filter === 'warm') {
      r = l + (r - l) * 1.18 + 14; g = l + (g - l) * 1.12 + 4; b = l + (b - l) * 1.05 - 12
    } else if (filter === 'golden') {
      r = (l + (r - l) * 1.28) * 1.06 + 16; g = (l + (g - l) * 1.28) * 1.06 + 7; b = (l + (b - l) * 1.28) * 1.06 - 14
    } else {
      r = (l + (r - l) * 0.82) * 0.9 + 28; g = (l + (g - l) * 0.82) * 0.9 + 27; b = (l + (b - l) * 0.82) * 0.9 + 28
    }
    d[i] = r; d[i + 1] = g; d[i + 2] = b // Uint8ClampedArray clamps
  }
  ctx.putImageData(img, 0, 0)
}

/** Copies a capture at up to 1600px, optionally mirrored, with the filter applied. */
export function grabFrame(source: CanvasImageSource, sw: number, sh: number, filter: FilterId, mirror: boolean): HTMLCanvasElement {
  const scale = Math.min(1, 1600 / Math.max(sw, sh))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(sw * scale)
  canvas.height = Math.round(sh * scale)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  if (mirror) { ctx.translate(canvas.width, 0); ctx.scale(-1, 1) }
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  applyFilter(ctx, canvas.width, canvas.height, filter)
  return canvas
}

/* ---------- Print layouts (A–K), sized at 300 dpi ---------- */
export interface Layout { id: string; size: '2×6' | '4×6'; name: string; w: number; h: number; slots: number }
export const layouts: Layout[] = [
  { id: 'A', size: '2×6', name: '3 Pose', w: 600, h: 1800, slots: 3 },
  { id: 'B', size: '2×6', name: '4 Pose', w: 600, h: 1800, slots: 4 },
  { id: 'C', size: '4×6', name: '4 Pose Grid', w: 1200, h: 1800, slots: 4 },
  { id: 'D', size: '4×6', name: '1 Pose', w: 1200, h: 1800, slots: 1 },
  { id: 'E', size: '4×6', name: '2 Pose', w: 1200, h: 1800, slots: 2 },
  { id: 'F', size: '4×6', name: 'Landscape', w: 1800, h: 1200, slots: 1 },
  { id: 'G', size: '4×6', name: '2 Side', w: 1800, h: 1200, slots: 2 },
  { id: 'H', size: '4×6', name: '4 Editorial', w: 1800, h: 1200, slots: 4 },
  { id: 'I', size: '4×6', name: '3 Left + Bottom', w: 1800, h: 1200, slots: 3 },
  { id: 'J', size: '4×6', name: '3 Top + Bottom', w: 1800, h: 1200, slots: 3 },
  { id: 'K', size: '4×6', name: '2 Left + Text', w: 1800, h: 1200, slots: 2 },
]

type Box = [x: number, y: number, w: number, h: number]

function boxes({ id, w, h }: Layout): Box[] {
  const pad = Math.round(Math.min(w, h) * 0.055)
  const foot = Math.round(h * 0.14)
  const gap = Math.round(pad * 0.65)
  const fullW = w - pad * 2, fullH = h - pad * 2 - foot
  const halfW = (fullW - gap) / 2, halfH = (fullH - gap) / 2
  const right = pad + halfW + gap, lower = pad + halfH + gap
  const rows = (n: number): Box[] => Array.from({ length: n }, (_, i) => { const sh = (fullH - gap * (n - 1)) / n; return [pad, pad + i * (sh + gap), fullW, sh] })
  const quad: Box[] = [[pad, pad, halfW, halfH], [right, pad, halfW, halfH], [pad, lower, halfW, halfH], [right, lower, halfW, halfH]]
  switch (id) {
    case 'A': return rows(3)
    case 'B': return rows(4)
    case 'C': return quad
    case 'D': case 'F': return [[pad, pad, fullW, fullH]]
    case 'E': return rows(2)
    case 'G': return [[pad, pad, halfW, fullH], [right, pad, halfW, fullH]]
    case 'H': {
      const topH = (fullH - gap) * 0.56, botH = (fullH - gap) * 0.44, botW = (fullW - gap * 2) / 3
      return [[pad, pad, (fullW - gap) * 0.48, topH], ...[0, 1, 2].map((i): Box => [pad + i * (botW + gap), pad + topH + gap, botW, botH])]
    }
    case 'I': return [quad[0], quad[2], quad[3]]
    case 'J': return [quad[0], quad[1], quad[2]]
    default: return [quad[0], quad[2]]
  }
}

/* ---------- Styling options ---------- */
export const frames = [
  { id: 'cream', label: 'Warm Cream', base: '#FAF4EB', ink: '#a11516' },
  { id: 'white', label: 'White', base: '#ffffff', ink: '#a11516' },
  { id: 'blush', label: 'Blush Pink', base: '#F8E1E7', ink: '#a11516' },
  { id: 'red', label: 'Vintage Red', base: '#a11516', ink: '#fff7f5' },
  { id: 'black', label: 'Classic Black', base: '#181A16', ink: '#FAF4EB' },
  { id: 'olive', label: 'Deep Olive', base: '#2C3E1A', ink: '#FAF4EB' },
  { id: 'lavender', label: 'Soft Lavender', base: '#EFE3F4', ink: '#1F2C13' },
  { id: 'marigold', label: 'Marigold Gold', base: '#EAA221', ink: '#1F2C13' },
  { id: 'navy', label: 'Midnight Navy', base: '#1A2639', ink: '#FAF4EB' },
  { id: 'sage', label: 'Sage Mint', base: '#E6ECDD', ink: '#1F2C13' },
]
export const textures = ['Clean', 'Ink Dots', 'Fine Stripes', 'Grid', 'Confetti', 'Snow'] as const
export const corners = ['Sharp', 'Rounded', 'Border', 'Scallop'] as const
export const fonts = [
  { id: 'Script', family: '"Pinyon Script", cursive', weight: '400', scale: 1.5 },
  { id: 'Serif', family: '"Fraunces", serif', weight: '600', scale: 1 },
  { id: 'Modern', family: 'Manrope, sans-serif', weight: '700', scale: 0.95 },
  { id: 'Typewriter', family: '"Courier New", monospace', weight: '700', scale: 0.9 },
] as const
export const touches = ['None', 'Stars', 'Hearts', 'Stars + Hearts', 'Sparkles'] as const

export interface StripOptions {
  layout: Layout
  shots: (HTMLCanvasElement | null)[]
  frame: string
  custom: string
  texture: (typeof textures)[number]
  corner: (typeof corners)[number]
  font: (typeof fonts)[number]['id']
  touch: (typeof touches)[number]
  title: string
  subtitle: string
}

export async function loadStripFonts() {
  await Promise.all(['400 100px "Pinyon Script"', '600 60px "Fraunces"', '700 30px Manrope'].map((f) => document.fonts.load(f))).catch(() => undefined)
}

function colours(o: StripOptions) {
  const f = frames.find((x) => x.id === o.frame)
  if (f) return f
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(o.custom.slice(i, i + 2), 16))
  return { base: o.custom, ink: (r * 299 + g * 587 + b * 114) / 1000 >= 128 ? '#292323' : '#FAF4EB' }
}

function fit(ctx: CanvasRenderingContext2D, text: string, font: (size: number) => string, size: number, max: number, x: number, y: number) {
  ctx.font = font(size)
  const w = ctx.measureText(text).width
  if (w > max) ctx.font = font(Math.floor(size * (max / w)))
  ctx.fillText(text, x, y)
}

/** Draws the full-resolution print. The on-screen preview and the downloads are this same canvas. */
export function renderStrip(canvas: HTMLCanvasElement, o: StripOptions) {
  const { w, h, id } = o.layout
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const { base, ink } = colours(o)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  ctx.save()
  ctx.fillStyle = ink
  if (o.texture === 'Ink Dots') {
    ctx.globalAlpha = 0.15
    for (let x = 24; x < w; x += 36) for (let y = 24; y < h; y += 36) { ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill() }
  } else if (o.texture === 'Fine Stripes' || o.texture === 'Grid') {
    ctx.globalAlpha = 0.1
    const step = o.texture === 'Grid' ? 44 : 28
    for (let x = 0; x < w; x += step) ctx.fillRect(x, 0, 3, h)
    if (o.texture === 'Grid') for (let y = 0; y < h; y += step) ctx.fillRect(0, y, w, 3)
  } else if (o.texture === 'Confetti' || o.texture === 'Snow') {
    const snow = o.texture === 'Snow'
    ctx.globalAlpha = snow ? 0.8 : 0.45
    for (let i = 0; i < 140; i++) {
      ctx.fillStyle = snow ? ink : ['#EAA221', '#F28C38', '#C8A4D4'][i % 3]
      ctx.beginPath(); ctx.arc((i * 193 + 20) % w, (i * 271 + (i % 7) * 53) % h, 3 + (i % 5) * 1.5, 0, Math.PI * 2); ctx.fill()
    }
  }
  ctx.restore()

  boxes(o.layout).forEach(([x, y, bw, bh], i) => {
    const shot = o.shots[i]
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(x, y, bw, bh, o.corner === 'Rounded' ? Math.min(bw, bh) * 0.07 : 0)
    ctx.clip()
    if (shot) {
      const scale = Math.max(bw / shot.width, bh / shot.height)
      const sw = bw / scale, sh = bh / scale
      ctx.drawImage(shot, (shot.width - sw) / 2, (shot.height - sh) / 2, sw, sh, x, y, bw, bh)
    } else {
      ctx.fillStyle = '#f5d5dc'
      ctx.fillRect(x, y, bw, bh)
      ctx.fillStyle = '#a11516'
      ctx.textAlign = 'center'
      ctx.font = `400 ${Math.min(bw, bh) * 0.22}px "Pinyon Script", cursive`
      ctx.fillText(`pose ${i + 1}`, x + bw / 2, y + bh / 2)
    }
    ctx.restore()
    if (o.corner === 'Border') { ctx.strokeStyle = ink; ctx.lineWidth = 4; ctx.strokeRect(x - 8, y - 8, bw + 16, bh + 16) }
    if (o.corner === 'Scallop') {
      ctx.fillStyle = base
      const r = 11, nx = Math.round(bw / 24), ny = Math.round(bh / 24)
      for (let k = 0; k <= nx; k++) for (const yy of [y, y + bh]) { ctx.beginPath(); ctx.arc(x + (bw / nx) * k, yy, r, 0, Math.PI * 2); ctx.fill() }
      for (let k = 0; k <= ny; k++) for (const xx of [x, x + bw]) { ctx.beginPath(); ctx.arc(xx, y + (bh / ny) * k, r, 0, Math.PI * 2); ctx.fill() }
    }
  })

  const font = fonts.find((f) => f.id === o.font)!
  const title = o.title || 'Kandid Photobooth'
  const face = (s: number) => `${font.weight} ${s}px ${font.family}`
  const small = (s: number) => `700 ${s}px Manrope, sans-serif`
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  // editorial callout beside the layouts that leave an open corner
  if (id === 'H' || id === 'I' || id === 'K') {
    const cx = w * 0.745, cy = id === 'H' ? h * 0.24 : id === 'I' ? h * 0.23 : h * 0.43
    fit(ctx, title, face, 70 * font.scale, w * 0.42, cx, cy)
    fit(ctx, o.subtitle, small, 28, w * 0.42, cx, cy + 90)
  }
  const wide = w > 600
  const footer = h - Math.round(h * 0.078)
  fit(ctx, title, face, (wide ? 52 : 40) * font.scale, w * 0.86, w / 2, footer - 18)
  fit(ctx, o.subtitle, small, wide ? 26 : 20, w * 0.86, w / 2, footer + (h > 1500 ? 48 : 40))

  if (o.touch !== 'None') {
    const symbols = o.touch === 'Stars' ? ['✦'] : o.touch === 'Hearts' ? ['♥'] : o.touch === 'Sparkles' ? ['✧', '✦'] : ['✦', '♥']
    ctx.font = '46px serif'
    ;[[0.08, 0.025], [0.92, 0.03], [0.03, 0.48], [0.97, 0.52], [0.07, 0.93], [0.93, 0.93]].forEach(([px, py], i) => {
      ctx.fillStyle = i % 2 ? '#EAA221' : ink
      ctx.fillText(symbols[i % symbols.length], w * px, h * py)
    })
  }
  ctx.textBaseline = 'alphabetic'
}

/** A single-page PDF at true print size, with the canvas embedded as a JPEG. */
export function toPdf(canvas: HTMLCanvasElement): Blob {
  const jpeg = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', 0.95).split(',')[1]), (c) => c.charCodeAt(0))
  const pw = (canvas.width / 300) * 72, ph = (canvas.height / 300) * 72
  const draw = `q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`
  const enc = new TextEncoder()
  const parts: Uint8Array[] = []
  const offsets: number[] = []
  let length = 0
  const push = (x: string | Uint8Array) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); length += b.length }
  const obj = (body: () => void) => { offsets.push(length); push(`${offsets.length} 0 obj\n`); body(); push('\nendobj\n') }
  push('%PDF-1.4\n')
  obj(() => push('<< /Type /Catalog /Pages 2 0 R >>'))
  obj(() => push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'))
  obj(() => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /I 4 0 R >> >> /Contents 5 0 R >>`))
  obj(() => { push(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`); push(jpeg); push('\nendstream') })
  obj(() => push(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`))
  const xref = length
  push(`xref\n0 6\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`)
  return new Blob(parts as BlobPart[], { type: 'application/pdf' })
}
