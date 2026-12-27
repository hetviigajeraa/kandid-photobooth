import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/animations'
import { Photo, PhotoStrip } from '../components/cards'
import { stripSets } from '../data/images'

export default function ExperienceSelector() {
  return (
    <section className="section bg-warm" aria-labelledby="two-ways">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Two ways to experience Kandid</p>
          <h2 id="two-ways" className="h-lg mt-4 max-w-3xl">On your screen, or <em className="text-red">in the room.</em></h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link to="/studio" className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-pale">
              <div className="paper relative h-80 overflow-hidden md:h-96">
                <PhotoStrip keys={stripSets[1]} className="absolute left-[14%] top-10 w-[30%] -rotate-6 transition-transform duration-700 group-hover:-translate-y-4 group-hover:-rotate-10" />
                <PhotoStrip keys={stripSets[0]} caption="besties" mono className="absolute right-[16%] top-20 w-[30%] rotate-6 transition-transform duration-700 group-hover:translate-y-[-2.5rem] group-hover:rotate-3" />
              </div>
              <div className="flex flex-1 flex-col border-t border-muted-rose p-8 md:p-10">
                <h3 className="h-md uppercase">The Digital Studio</h3>
                <p className="script mt-3 !text-3xl">Your camera. Your people. Your photostrip.</p>
                <p className="lead mt-4">An online photobooth that runs in your browser. Count down, pose, pick a filter, add your words and download the strip. No account needed.</p>
                <span className="btn btn-primary mt-8 self-start">Create a strip <ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/events" className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-red text-warm">
              <div className="grid h-80 grid-cols-[1.5fr_1fr] gap-1.5 md:h-96">
                <Photo k="gardenParty" w={800} className="h-full" imgClass="transition-transform duration-1000 group-hover:scale-110" />
                <div className="grid min-h-0 grid-rows-2 gap-1.5">
                  <Photo k="toast" w={500} className="min-h-0" imgClass="transition-transform duration-1000 group-hover:scale-110" />
                  <Photo k="confettiNight" w={500} className="min-h-0" imgClass="transition-transform duration-1000 group-hover:scale-110" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <h3 className="h-md uppercase">Event Experiences</h3>
                <p className="mt-3 font-script text-3xl text-blush">Good times deserve a proper photobooth.</p>
                <p className="mt-4 max-w-xl leading-relaxed text-warm/90">An open-air studio booth for weddings, fests, club nights and galas, with props and prints designed around your day.</p>
                <span className="btn btn-cream mt-8 self-start">Explore events <ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
