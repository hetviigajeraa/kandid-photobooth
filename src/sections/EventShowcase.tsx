import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../components/buttons/Button'
import { Reveal } from '../components/animations'
import { Photo } from '../components/cards'
import { eventTypes } from '../data/site'

const layout = [
  ['md:col-span-7', 1.25],
  ['md:col-span-5 md:mt-24', 0.85],
  ['md:col-span-4', 0.8],
  ['md:col-span-4 md:mt-14', 0.8],
  ['md:col-span-4 md:mt-28', 0.8],
  ['md:col-span-10 md:col-start-2', 2.1],
] as const

export default function EventShowcase({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section bg-warm" aria-labelledby="events-showcase">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{heading ? 'Event experiences' : 'Pick your occasion'}</p>
            <h2 id="events-showcase" className="h-lg mt-4">Made for the <em className="text-red">good days.</em></h2>
          </div>
          {heading && <CTA to="/experiences" variant="outline">Discover all experiences</CTA>}
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-12">
          {eventTypes.map((e, i) => (
            <Reveal key={e.id} delay={(i % 3) * 0.1} className={layout[i][0]}>
              <article id={e.id} className="scroll-mt-28">
                <Link to={`/contact?event=${e.id}#book`} className="group block">
                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <Photo k={e.photo} w={1100} ratio={layout[i][1]} imgClass="transition-transform duration-[1.2s] group-hover:scale-108" />
                    <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-warm text-red transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </div>
                  <h3 className="h-md mt-5">{e.name}</h3>
                  <p className="font-script text-2xl text-red">{e.line}</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal">{e.copy}</p>
                  <span className="sr-only">Enquire about {e.name}</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
