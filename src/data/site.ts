import type { PhotoKey } from './images'

export const business = {
  email: 'hello@kandidphotobooth.com',
  phone: '+91 9372129762',
  instagram: 'The Kandid Photobooth',
  area: 'Mumbai · serving Maharashtra & Gujarat',
  hours: 'Availability confirmed within 24 hours',
}
export const whatsapp = (text: string) => `https://wa.me/${business.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`

export const terms = { hours: 4, retainer: 0.25, balanceDays: 14, extraHour: 2000, maxExtraHours: 8 }
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/studio', label: 'Studio' },
  { to: '/events', label: 'Events' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/gallery', label: 'Gallery' },
]

export interface EventType { id: string; name: string; line: string; copy: string; photo: PhotoKey }
export const eventTypes: EventType[] = [
  { id: 'weddings', name: 'Weddings', line: 'Sangeet, Haldi, Reception.', copy: 'Big fat Indian weddings deserve strips with your names and date on them, one for every guest to take home.', photo: 'weddingConfetti' },
  { id: 'birthdays', name: 'Birthdays', line: 'Another lap around the sun.', copy: 'Birthdays and anniversaries with curated props and a print for every guest to pocket.', photo: 'cake' },
  { id: 'college', name: 'College Fests', line: 'The whole batch, one frame.', copy: 'A high-energy corner for campus fests and farewells, with templates carrying your fest identity.', photo: 'festivalCrowd' },
  { id: 'corporate', name: 'Corporate Galas', line: 'Teams, unbuttoned.', copy: 'Summits, galas and launches with branded print templates and instant digital sharing.', photo: 'corporateGroup' },
  { id: 'private', name: 'Private Parties', line: 'Your living room, but iconic.', copy: 'Intimate celebrations and reunions, set up right at your venue’s selfie point.', photo: 'toast' },
  { id: 'clubs', name: 'Club & Rooftop Nights', line: 'Glam after dark.', copy: 'Rooftop parties and club nights with the Glam B&W look and strips in seconds.', photo: 'expo' },
]
export const bookingEventTypes = ['Wedding (Sangeet / Haldi / Reception)', 'College Fest / Farewell', 'Corporate Event / Summit', 'Club Night / Rooftop Party', 'Birthday Party', 'Anniversary', 'Private Party']
export const printFormats = ['Strip (classic 2×6 strips)', 'Frame (4×6 postcard prints)', 'Blackbook (memory keepsake book)']
export const startTimes = ['9:00 AM', '11:00 AM', '2:00 PM', '5:00 PM', '6:30 PM', '7:30 PM', '8:30 PM']
export interface Experience { id: string; name: string; tag: string; copy: string; photo: PhotoKey; size: string; vibe: string; poses: string; best: string }
export const experiences: Experience[] = [
  { id: 'strip', name: 'Classic 2×6 Strip', tag: 'The icon', copy: 'The 3 or 4 pose vertical photo strip with a custom footer carrying your names, date or logo.', photo: 'faceLaugh', size: '2×6 and 6×2', vibe: 'Classic & playful', poses: '2, 3 or 4', best: 'Haldi, Mehendi, birthdays, campus fests' },
  { id: 'collage', name: '4×6 Multi-Pose Collage', tag: 'Fit the whole gang', copy: 'Grid, row and L-shaped layouts for groups, fests and memory books.', photo: 'friendsView', size: '4×6', vibe: 'Social & lively', poses: '3 or 4', best: 'Weddings, Sangeet, club parties' },
  { id: 'duo', name: '4×6 Editorial Duo', tag: 'Magazine energy', copy: 'Bold two-pose postcards with generous space for custom monograms and event branding.', photo: 'cameraFlatlay', size: '4×6', vibe: 'Editorial', poses: '2', best: 'Receptions, brand events' },
  { id: 'portrait', name: '4×6 Grand Portrait', tag: 'One frame, full glory', copy: 'A full-frame single-pose portrait in vertical or landscape.', photo: 'weddingWalk', size: '4×6', vibe: 'Statement', poses: '1', best: 'Receptions, flagship galas' },
  { id: 'glam', name: 'Glam B&W', tag: 'Soft, bright, black and white', copy: 'The high-key black and white filter that flatters everyone in the frame.', photo: 'stageLights', size: '4×6 packages', vibe: 'Studio glow', poses: 'Per package', best: 'Parties, rooftop nights' },
  { id: 'digital', name: 'Instant Digital Sharing', tag: 'Straight to the phone', copy: 'AirDrop, QR code and SMS sharing from the booth, plus a curated live online gallery.', photo: 'expo', size: 'Digital', vibe: 'Quick & shareable', poses: 'Every capture', best: 'Every booking' },
  { id: 'blackbook', name: 'Guest Memory Book', tag: 'The Blackbook', copy: 'A keepsake book where guests leave their print and a note beside it.', photo: 'corporateHall', size: 'Add-on', vibe: 'Sentimental', poses: 'Whole event', best: 'Weddings, farewells' },
]

export interface Package { id: string; name: string; line: string; price: number; copy: string; layouts: string[]; includes: string[]; featured?: boolean }
export const packages: Package[] = [
  { id: 'classic', name: 'Classic Strips', line: '2×6 & 6×2 · 2, 3 or 4 pose', price: 16000, copy: 'Ideal for Haldi, Mehendi, birthdays and campus fests.', layouts: ['2 Pose', '3 Pose', '4 Pose', '2 Pose Wide'], includes: ['Unlimited instant 2×6 & 6×2 prints', 'Setup at your venue selfie point / backdrop', 'Fun curated tactile props', 'Digital live gallery & QR sharing'] },
  { id: 'signature', name: 'Signature Grid', line: '4×6 collages · 3 or 4 pose', price: 18000, featured: true, copy: 'Ideal for grand weddings, Sangeet nights and club parties.', layouts: ['4 Pose Grid', '4 Pose Row', '3 Pose L-Grid', '3 Pose Top'], includes: ['Unlimited 4×6 collage prints', 'Bespoke custom print template design', 'Studio lighting tuned to your selfie point', 'Glam B&W filter option', 'Friendly, styled on-site booth host'] },
  { id: 'duo', name: 'Editorial Duo', line: '4×6 editorial · 2 pose', price: 19000, copy: 'Postcards with generous space for monograms and event branding.', layouts: ['2 Pose Tall', '2 Pose Wide', 'Left + Text'], includes: ['Unlimited 4×6 two-pose editorial prints', 'Everything in Signature Grid', 'Custom print template & monogram design', 'Dedicated editorial framing & host'] },
  { id: 'portrait', name: 'Grand Portrait', line: '4×6 full-frame · 1 pose', price: 21000, copy: 'Full-frame portraits for receptions and flagship galas.', layouts: ['1 Pose Portrait', '1 Pose Wide'], includes: ['Unlimited 4×6 full-frame prints', 'Everything in Signature Grid', 'Custom print template & monogram design', 'Priority date booking & dedicated on-site host'] },
]

export const extras = [
  { id: 'book', name: 'Guest Memory Book', price: 4500 },
  { id: 'props', name: 'Curated Studio Props', price: 2000 },
  { id: 'hour', name: 'Extra Coverage Hour', price: terms.extraHour },
]
export const addOns = [
  { name: 'Guest Memory Book', copy: '+₹4,500. A keepsake book of prints and notes.' },
  { name: 'Curated Studio Props', copy: '+₹2,000. A hand-picked prop collection.' },
  { name: 'Extra Coverage Hour', copy: '+₹2,000 per hour beyond the included four.' },
]
export const included = ['4 hours of coverage', 'Unlimited instant prints for your layout', 'Setup and breakdown', 'Curated live online gallery']

export const features = [
  { title: 'Studio-grade light & optics', copy: 'DSLR capture with flattering strobe lighting tuned for every guest.' },
  { title: 'Lightning-fast prints', copy: 'Dry-to-the-touch 2×6 strips or 4×6 postcards in 8 seconds.' },
  { title: 'Instant digital sharing', copy: 'AirDrop, QR code scan and SMS sharing straight from the booth.' },
  { title: 'Bespoke custom templates', copy: 'Personalised typography, names, dates and event branding.' },
]

export const steps = [
  { n: '01', title: 'Choose your experience', copy: 'Open the online studio, or pick the print package that suits your event.' },
  { n: '02', title: 'Make it yours', copy: 'Layouts, filters, frames and templates with your names, dates or logo.' },
  { n: '03', title: 'Take home the memories', copy: 'Download your print, or watch guests leave with theirs in hand.' },
]

export const bookingSteps = [
  { n: '01', title: 'Check your date', copy: 'Share the date, venue and package. We confirm availability within 24 hours.' },
  { n: '02', title: 'Lock it in', copy: 'A 25% retainer and signed agreement hold your date.' },
  { n: '03', title: 'Settle up', copy: 'The balance is due 14 days before your celebration.' },
  { n: '04', title: 'Booth day', copy: 'We arrive 1 hour early to set up, light and test print.' },
]

export const eventFaqs = [
  { q: 'Which cities do you serve?', a: 'We are based in Mumbai and work across Maharashtra (Mumbai, Pune, Alibaug, Lonavala) and Gujarat (Ahmedabad, Surat, Vadodara, Rajkot and GIFT City Gandhinagar). Outstation destination weddings and campus fests are welcome.' },
  { q: 'Do you provide a physical backdrop?', a: 'No. You or your decorator arrange the backdrop or selfie point, and we set up our open-air booth, strobe lighting and props in front of it.' },
  { q: 'How much space do you need?', a: 'A level 8×8 ft floor area in front of the backdrop, with at least 8 ft of ceiling clearance.' },
  { q: 'What is the setup timeline?', a: 'Our team arrives 1 hour before your booth start time for setup, lighting and test prints, at no extra charge to your coverage hours.' },
  { q: 'What power do you need?', a: 'One standard dedicated three-pin power outlet within 15 feet of the booth.' },
  { q: 'How do deposits and date holds work?', a: 'A 25% retainer and signed agreement lock in your date. The balance is due 14 days before your celebration.' },
  { q: 'Are there extra charges?', a: 'Package prices cover 4 hours. Travel outside city limits or add-ons may apply.' },
]

export const contactFaqs = [
  { q: 'Is the online studio free to try?', a: 'Yes, with no account. Photos are processed in your browser and are not uploaded.' },
  ...eventFaqs,
]
export type GalleryCategory = 'Photostrips' | 'Weddings' | 'Birthdays' | 'College Events' | 'Corporate' | 'Behind the Scenes'
export const galleryCategories: GalleryCategory[] = ['Photostrips', 'Weddings', 'Birthdays', 'College Events', 'Corporate', 'Behind the Scenes']

export type GalleryItem = { id: string; title: string; category: GalleryCategory } & ({ photo: PhotoKey; ratio: number; strip?: never } | { strip: number; photo?: never; ratio?: never })
export const gallery: GalleryItem[] = [
  { id: 'g1', title: 'Confetti exit', category: 'Weddings', photo: 'weddingConfetti', ratio: 0.8 },
  { id: 'g2', title: 'Four frames of laughing', category: 'Photostrips', strip: 0 },
  { id: 'g3', title: 'The whole crowd', category: 'College Events', photo: 'festivalCrowd', ratio: 1.4 },
  { id: 'g4', title: 'Make a wish', category: 'Birthdays', photo: 'cake', ratio: 1 },
  { id: 'g5', title: 'Kit check', category: 'Behind the Scenes', photo: 'lenses', ratio: 0.75 },
  { id: 'g6', title: 'Offsite crew', category: 'Corporate', photo: 'corporateGroup', ratio: 1.3 },
  { id: 'g7', title: 'Walking into forever', category: 'Weddings', photo: 'weddingWalk', ratio: 0.72 },
  { id: 'g8', title: 'Wedding day strip', category: 'Photostrips', strip: 2 },
  { id: 'g9', title: 'Balloon ceiling', category: 'Birthdays', photo: 'balloons', ratio: 0.8 },
  { id: 'g10', title: 'Under the stage lights', category: 'College Events', photo: 'stageLights', ratio: 1 },
  { id: 'g11', title: 'Prints on the table', category: 'Behind the Scenes', photo: 'cameraFlatlay', ratio: 1.25 },
  { id: 'g12', title: 'Rings & petals', category: 'Weddings', photo: 'weddingHands', ratio: 1.2 },
  { id: 'g13', title: 'Party portraits', category: 'Photostrips', strip: 1 },
  { id: 'g14', title: 'Main hall', category: 'Corporate', photo: 'corporateHall', ratio: 1.5 },
  { id: 'g15', title: 'Cheers', category: 'Birthdays', photo: 'toast', ratio: 0.85 },
  { id: 'g16', title: 'Arms around everyone', category: 'College Events', photo: 'friendsSunset', ratio: 0.8 },
  { id: 'g17', title: 'Instant favourite', category: 'Behind the Scenes', photo: 'instantCamera', ratio: 1 },
  { id: 'g18', title: 'Birthday strip', category: 'Photostrips', strip: 3 },
  { id: 'g19', title: 'Launch night audience', category: 'Corporate', photo: 'conference', ratio: 1.3 },
]

