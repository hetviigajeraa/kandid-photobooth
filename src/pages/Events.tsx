import { Link } from 'react-router-dom'
import CTA from '../components/buttons/Button'
import PageHero from '../components/cards/PageHero'
import { Photo, PhotoStrip } from '../components/cards'
import { PackageCards } from '../components/cards/Packages'
import { Parallax, Reveal } from '../components/animations'
import { BoothDrawing, Sparkle } from '../components/illustrations'
import FilmRibbon from '../components/gallery/FilmRibbon'
import Faq from '../components/forms/Faq'
import EventShowcase from '../sections/EventShowcase'
import HowItWorks from '../sections/HowItWorks'
import FinalCTA from '../sections/FinalCTA'
import { bookingSteps, eventFaqs } from '../data/site'
import { stripSets, type PhotoKey } from '../data/images'

const installs = [
  { v: 'curtain' as const, name: 'Your backdrop, our booth', copy: 'We set up in front of the backdrop or selfie point you arrange.' },
  { v: 'open' as const, name: 'The open-air set', copy: 'Camera and strobe light with room for everyone. Needs 8×8 ft.' },
  { v: 'kiosk' as const, name: 'Branded prints', copy: 'Your names or logo on every strip and postcard.' },
]

const features: { title: string; script: string; copy: string; photo?: PhotoKey; strips?: boolean }[] = [
  { title: 'Customised photostrips', script: 'designed for the day', copy: 'Names, dates, monograms or logos, laid out in a template that matches your invitations and décor.', strips: true },
  { title: 'Your selfie point', script: 'the scene setter', copy: 'We don’t provide physical backdrops. You or your decorator arrange it, and we light and frame it beautifully.', photo: 'weddingAisle' },
  { title: 'Props & accessories', script: 'instant confidence', copy: 'Fun tactile props with Classic Strips, and a Curated Studio Props add-on at ₹2,000.', photo: 'fruitParty' },
  { title: 'Digital galleries', script: 'find yourself later', copy: 'AirDrop, QR and SMS sharing at the booth, plus a curated live online gallery.', photo: 'friendsTable' },
  { title: 'Custom branding', script: 'unmistakably yours', copy: 'Templates designed in-house to match your invitation suite, monogram or brand identity.', photo: 'brandMic' },
]

export default function Events() {
  return (
    <>
      <PageHero eyebrow="Event experiences" title={['We bring', 'the fun.', <span className="text-red">You make the</span>, <em className="text-red">memories.</em>]}
        copy="Photobooth experiences delivered to your venue and styled around your occasion, from the first drape to the last print."
        art={
          <div className="relative mx-auto w-full max-w-md">
            <Photo k="toast" w={900} ratio={0.8} className="rounded-t-full border-8 border-warm" eager />
            <PhotoStrip keys={stripSets[3].slice(0, 3)} caption="party!" className="absolute -bottom-8 -left-4 w-[34%] -rotate-8" eager />
          </div>
        }>
        <CTA to="/contact#book">Plan your event</CTA>
        <CTA to="/packages" variant="outline">See packages</CTA>
      </PageHero>
      <EventShowcase heading={false} />

      <section className="bg-pale pb-24 pt-24" aria-labelledby="photography">
        <div className="wrap mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <h2 id="photography" className="h-lg">Event photography, <em className="text-red">unposed.</em></h2>
          <p className="lead">Studio DSLR capture and flattering strobe light, so every candid looks its best.</p>
        </div>
        <FilmRibbon keys={['weddingConfetti', 'festivalCrowd', 'toast', 'gathering', 'weddingWalk', 'expo', 'friendsSunset']} />
      </section>

      <section className="section bg-warm" aria-labelledby="installs">
        <div className="wrap">
          <Reveal><p className="eyebrow">Booth installation examples</p><h2 id="installs" className="h-lg mt-4">Built to <em className="text-red">suit the room.</em></h2></Reveal>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {installs.map((b, i) => (
              <li key={b.v}>
                <Reveal delay={i * 0.1}>
                  <div className="paper rounded-t-full bg-blush px-8 pb-6 pt-16"><BoothDrawing variant={b.v} className="mx-auto w-full text-red" /></div>
                  <h3 className="h-md mt-5">{b.name}</h3>
                  <p className="mt-2 text-sm text-charcoal">{b.copy}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-blush" aria-label="What makes it yours">
        <div className="wrap grid gap-20 md:gap-28">
          {features.map((f, i) => (
            <div key={f.title} className="grid items-center gap-10 md:grid-cols-2">
              <Parallax speed={25} className={i % 2 ? 'md:order-2' : ''}>
                {f.strips ? (
                  <div className="paper relative flex justify-center gap-5 rounded-[2rem] bg-warm py-10">
                    <PhotoStrip keys={stripSets[2].slice(0, 3)} caption="R & A" className="w-[32%] -rotate-4" />
                    <PhotoStrip keys={stripSets[3].slice(0, 3)} caption="turning 25" className="w-[32%] rotate-4" />
                  </div>
                ) : <Photo k={f.photo!} w={1000} ratio={1.25} className="rounded-[2rem]" />}
              </Parallax>
              <Reveal>
                <Sparkle className="h-7 w-7 text-red" />
                <p className="script mt-4">{f.script}</p>
                <h2 className="h-lg mt-2">{f.title}</h2>
                <p className="lead mt-5">{f.copy}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-warm" aria-labelledby="pkg">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <h2 id="pkg" className="h-lg">Package <em className="text-red">previews.</em></h2>
            <Link to="/packages" className="text-sm font-bold text-red underline underline-offset-4">Full package details</Link>
          </div>
          <PackageCards />
        </div>
      </section>

      <HowItWorks items={bookingSteps} title="How event bookings work." />

      <section className="section bg-pale" aria-labelledby="faq">
        <div className="wrap grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <h2 id="faq" className="h-lg">Good <em className="text-red">questions.</em></h2>
          <Faq items={eventFaqs} />
        </div>
      </section>

      <FinalCTA title="Got a date in mind?" copy="Tell us about the party." label="Send a booking enquiry" />
    </>
  )
}
