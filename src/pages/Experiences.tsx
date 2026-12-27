import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/cards/PageHero'
import { Photo } from '../components/cards'
import { Reveal } from '../components/animations'
import { CameraDoodle } from '../components/illustrations'
import FinalCTA from '../sections/FinalCTA'
import { experiences } from '../data/site'

const rows = [['Print size', 'size'], ['Poses', 'poses'], ['Feel', 'vibe'], ['Lovely for', 'best']] as const

export default function Experiences() {
  return (
    <>
      <PageHero eyebrow="Experiences" title={['Pick your', <em className="text-red">kind of print.</em>]} script="strips, postcards & keepsakes"
        copy="One open-air studio booth, many ways to take the moment home. Browse the formats, compare them, then tell us which feels like you."
        art={<CameraDoodle className="mx-auto hidden w-full max-w-sm -rotate-6 text-red lg:block" />} />

      <section className="section bg-warm" aria-label="Photobooth experiences">
        <div className="wrap grid gap-20 md:gap-28">
          {experiences.map((e, i) => (
            <article key={e.id} className="grid items-center gap-8 md:grid-cols-12">
              <Reveal className={`md:col-span-6 ${i % 2 ? 'md:order-2 md:col-start-7' : ''}`}>
                <div className="group overflow-hidden rounded-[2rem]">
                  <Photo k={e.photo} w={1100} ratio={i % 3 === 0 ? 1.1 : 1.35} imgClass="transition-transform duration-[1.2s] group-hover:scale-110" />
                </div>
              </Reveal>
              <Reveal delay={0.1} className={`md:col-span-5 ${i % 2 ? 'md:col-start-1 md:row-start-1' : 'md:col-start-8'}`}>
                <p className="font-display text-6xl italic text-muted-rose">0{i + 1}</p>
                <h2 className="mt-2 text-[clamp(2rem,3.6vw,3.2rem)]">{e.name}</h2>
                <p className="script mt-2 !text-3xl">{e.tag}</p>
                <p className="lead mt-4">{e.copy}</p>
                <Link to={`/contact#book`} className="btn btn-outline mt-7">Enquire about this <ArrowRight size={15} /></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-pale" aria-labelledby="compare">
        <div className="wrap">
          <h2 id="compare" className="h-lg">Side by <em className="text-red">side.</em></h2>
          <p className="lead mt-4">A quick guide. Print layouts depend on the package you choose.</p>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-muted-rose bg-white" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="bg-red text-warm">
                <tr><th scope="col" className="sticky left-0 bg-red p-4">Experience</th>{rows.map(([h]) => <th key={h} scope="col" className="p-4">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-rose">
                {experiences.map((e) => (
                  <tr key={e.id} className="hover:bg-pale">
                    <th scope="row" className="sticky left-0 bg-white p-4 font-display text-lg font-medium">{e.name}</th>
                    {rows.map(([h, k]) => <td key={h} className="p-4 text-charcoal">{e[k]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <FinalCTA title="Not sure which one?" copy="We’ll help you choose." label="Talk to us" />
    </>
  )
}
