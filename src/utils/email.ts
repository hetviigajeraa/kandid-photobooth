/**
 * The "you're booked" email. Email apps ignore stylesheets and modern layout, so this is
 * deliberately old-fashioned: tables and inline styles, 600px wide.
 */
import { business, whatsapp } from '../data/site'
import { photos, type PhotoKey } from '../data/images'

const red = '#651612', deep = '#450f0d', cream = '#f2eae0', ink = '#8a1f1a', text = '#3a2a27', gold = '#d8b48a'
const display = "'Italiana','Playfair Display',Didot,Georgia,serif"
const script = "'Lobster Two','Playfair Display',Georgia,serif"
const sans = "'Manrope',Helvetica,Arial,sans-serif"

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Placeholder photography, toned to a warm black and white to match the design. */
function photo(key: PhotoKey, w: number, h: number) {
  const id: string = photos[key].id
  return `https://images.unsplash.com/photo-${id}?w=${w * 2}&h=${h * 2}&fit=crop&crop=faces,center&sat=-100&sepia=30&fm=jpg&q=70`
}

const img = (src: string, w: number, h: number | null, alt: string, style = '') =>
  `<img src="${src}" width="${w}"${h ? ` height="${h}"` : ''} alt="${esc(alt)}" style="display:block;border:0;margin:0 auto;max-width:100%;height:auto;${style}">`

const row = (bg: string, content: string, pad = '40px 40px') =>
  `<tr><td align="center" bgcolor="${bg}" style="background:${bg};padding:${pad};">${content}</td></tr>`

const eyebrow = (s: string, colour = ink) => `<p style="margin:0 0 16px;font:700 10px/1.6 ${sans};letter-spacing:4px;text-transform:uppercase;color:${colour};">${s}</p>`
const line = (s: string, font: string, size: number, colour: string, extra = '') => `<p style="margin:0;font-family:${font};font-size:${size}px;line-height:1.2;color:${colour};${extra}">${s}</p>`
const para = (s: string, colour = text) => `<p style="margin:14px 0 0;font:400 14px/1.7 ${sans};color:${colour};">${s}</p>`

function strip(keys: PhotoKey[]) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" bgcolor="#1c1413" style="background:#1c1413;">${keys
    .map((k, i) => `<tr><td style="padding:${i ? 0 : 8}px 8px 6px;">${img(photo(k, 132, 100), 132, 100, '')}</td></tr>`)
    .join('')}<tr><td align="center" style="padding:2px 0 8px;font:700 7px ${sans};letter-spacing:3px;color:${gold};">KANDID</td></tr></table>`
}

export interface BookingEmail { subject: string; to: string; html: string; plain: string }

export function bookingEmail(fields: Record<string, string>, reference: string, logos: { ink: string; cream: string }): BookingEmail {
  const name = (fields.Name || 'there').trim().split(/\s+/)[0]
  const date = fields['Event date']
    ? new Date(`${fields['Event date']}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''
  const details = ([
    ['Booking', reference],
    ['Event', fields['Event type']],
    ['Date', date],
    ['Start time', fields['Preferred start time']],
    ['Venue', fields['Venue name & city']],
    ['Package', fields.Package],
    ['Add-ons', fields['Add-ons']],
    ['Estimated total', fields['Estimated total']],
    ['25% retainer', fields['25% retainer']],
  ] as [string, string | undefined][]).filter((d): d is [string, string] => Boolean(d[1]))

  const subject = `You're booked, ${name}! ${date ? `See you on ${date}` : 'The Kandid Photobooth'}`
  const chat = whatsapp(`Hi Kandid Photobooth! This is ${fields.Name} about booking ${reference}.`)

  const steps = (['Step In', 'Strike A Pose', 'Keep The Memory'] as const).map((title, i) => {
    const keys: PhotoKey[][] = [['faceLaugh', 'faceHat', 'friendsTable'], ['facePink', 'faceBeanie', 'faceBlush'], ['friendsView', 'faceSmile', 'toast']]
    return `<td width="33%" align="center" valign="top" style="padding:0 4px;">${eyebrow(`0${i + 1}`, gold)}${line(title, script, 15, cream, 'font-style:italic;margin-bottom:14px;')}${strip(keys[i])}</td>`
  }).join('')

  const feature = (title: string, copy: string) =>
    `<td width="50%" align="center" valign="top" style="border:1px solid #ddcfc0;padding:26px 18px;">${line('&#10022;', display, 22, ink)}${line(title, script, 20, ink, 'font-style:italic;margin-top:8px;')}${para(copy)}</td>`

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Italiana&family=Lobster+Two:ital@1&family=Manrope:wght@400;700&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:#e9e0d4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e9e0d4" style="background:#e9e0d4;"><tr><td align="center" style="padding:20px 8px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
${row(cream, `${img(logos.ink, 200, null, 'The Kandid Photobooth')}
${line('&mdash;&mdash;&nbsp; &#10022; &nbsp;&mdash;&mdash;', display, 14, ink, 'margin:22px 0;')}
${line(`${esc(name)}, you're booked.`, script, 28, ink, 'font-style:italic;')}
${line('SEE YOU SOON', display, 46, red, 'letter-spacing:2px;margin:6px 0;')}
${line('for something more than a photograph.', script, 24, ink, 'font-style:italic;')}
${para('Your date is confirmed with The Kandid Photobooth, where spontaneous moments turn into keepsakes.')}`)}
${row(red, `<div style="border:1px solid ${gold};border-radius:220px 220px 0 0;padding:10px;max-width:400px;">${img(photo('friendsTable', 380, 440), 380, 440, 'Friends chatting and smiling together', 'border-radius:200px 200px 0 0;')}</div>
${eyebrow('The candid &#10022; The spontaneous &#10022; Everything in between', gold).replace('margin:0 0 16px', 'margin:20px 0 0')}`)}
${row(cream, `${eyebrow('I &mdash; Your booking')}${line('THE DETAILS', display, 32, red, 'margin-bottom:18px;')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddcfc0;padding:11px 0;font:700 10px ${sans};letter-spacing:2px;text-transform:uppercase;color:${ink};">${k}</td><td align="right" style="border-bottom:1px solid #ddcfc0;padding:11px 0 11px 12px;font:400 14px ${sans};color:${text};">${esc(v)}</td></tr>`)
    .join('')}</table>
${para('The balance is due 14 days before your celebration. Our team arrives 1 hour early to set up, so please have your backdrop or selfie point ready, with an 8&times;8 ft level space and a power outlet nearby.')}`)}
${row(red, `${eyebrow('II &mdash; The experience', gold)}${line('STEP IN.', display, 40, cream)}${line('Strike A Pose.', script, 30, cream, 'font-style:italic;')}${line('KEEP THE MEMORY.', display, 28, cream, 'margin-bottom:28px;')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${steps}</tr></table>
${eyebrow('Every click &#10022; Worth keeping', gold).replace('margin:0 0 16px', 'margin:28px 0 0')}`, '40px 20px')}
${row(cream, `${eyebrow('III &mdash; The details')}${line('Made For', script, 28, ink, 'font-style:italic;')}${line('YOUR MOMENTS.', display, 32, red, 'margin-bottom:24px;')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
<tr>${feature('Interactive', 'A fun, interactive photobooth experience.')}${feature('Keepsakes', 'Beautiful photo keepsakes.')}</tr>
<tr>${feature('Celebrations', 'Perfect for celebrations and special occasions.')}${feature('Remembered', 'An experience your guests will remember.')}</tr></table>`)}
${row(red, `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${cream}" style="background:${cream};"><tr><td align="center" style="padding:36px 24px;border:1px solid ${gold};">
${line("Let's Make Something", script, 26, ink, 'font-style:italic;')}${line('WORTH REMEMBERING.', display, 24, red)}
${para('Questions about your date, template or setup? Message us and we will sort it together.')}
<p style="margin:26px 0 0;"><a href="${chat}" style="display:inline-block;background:${red};color:${cream};font:700 11px ${sans};letter-spacing:3px;text-transform:uppercase;text-decoration:none;padding:16px 34px;">Chat with us</a></p></td></tr></table>`, '28px 24px')}
${row(deep, `${img(logos.cream, 130, null, 'The Kandid Photobooth')}
${line('&mdash;&mdash;&nbsp; &#10022; &nbsp;&mdash;&mdash;', display, 14, gold, 'margin:20px 0;')}
${para(`Instagram &middot; ${esc(business.instagram)}<br>${esc(business.email)}<br>${esc(business.phone)}`, cream)}
<p style="margin:18px 0 0;font:400 11px/1.7 ${sans};color:${gold};">&copy; ${new Date().getFullYear()} The Kandid Photobooth &middot; ${esc(business.area)}<br>You are receiving this because you booked with us.</p>`)}
</table></td></tr></table></body></html>`

  const plain = `${name}, you're booked!\n\n${details.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nThe balance is due 14 days before your celebration.\n\nThe Kandid Photobooth\n${business.email} | ${business.phone}`
  return { subject, to: fields.Email || '', html, plain }
}

/** While the site only runs on this computer, the logos have to travel inside the email itself. */
export async function emailLogos(): Promise<{ ink: string; cream: string }> {
  const local = /^(localhost|127\.|\[::1\])/.test(window.location.hostname)
  const load = async (tone: string) => {
    const url = `${window.location.origin}/logo/email-${tone}.png`
    if (!local) return url
    const blob = await (await fetch(url)).blob()
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => reject(reader.error)
      reader.readAsDataURL(blob)
    })
  }
  const [ink, cream] = await Promise.all([load('ink'), load('cream')])
  return { ink, cream }
}
