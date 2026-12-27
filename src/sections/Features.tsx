import { Reveal } from '../components/animations'
import { Sparkle } from '../components/illustrations'
import { features } from '../data/site'

export default function Features() {
  return (
    <section className="bg-warm pb-24" aria-labelledby="kandid-experience">
      <div className="wrap">
        <h2 id="kandid-experience" className="h-md max-w-2xl">Crafted for flattering light, tactile prints and effortless sharing.</h2>
        <ul className="mt-10 grid gap-8 border-t border-muted-rose pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={i * 0.08}>
                <Sparkle className="h-6 w-6 text-red" delay={i * 0.5} />
                <h3 className="mt-4 text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{f.copy}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
