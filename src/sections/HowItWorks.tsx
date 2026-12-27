import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../animations/gsap'
import { Reveal } from '../components/animations'
import { CameraDoodle, FilmRoll, FlashDoodle } from '../components/illustrations'
import { steps } from '../data/site'

const art = [CameraDoodle, FlashDoodle, FilmRoll]

export default function HowItWorks({ items = steps, title = 'Three steps, zero fuss.' }: { items?: typeof steps; title?: string }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
        gsap.fromTo('.timeline-fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center 45%', scrub: true } })
  }, { scope: root })

  return (
    <section ref={root} className="section bg-red text-warm" aria-labelledby="how">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow !text-blush">How it works</p>
          <h2 id="how" className="h-lg mt-4">{title}</h2>
        </Reveal>
        <div className="relative mt-16">
          <div className="absolute inset-x-0 top-0 hidden h-px bg-warm/25 md:block"><div className="timeline-fill h-full origin-left bg-blush" /></div>
          <ol className={`grid gap-12 md:gap-8 ${items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
            {items.map((s, i) => {
              const Art = art[i % 3]
              return (
                <li key={s.n} className="border-t border-warm/25 pt-8 md:border-0">
                  <Reveal delay={i * 0.15}>
                    <div className="flex h-24 items-end justify-between">
                      <span className="font-display text-7xl italic text-blush">{s.n}</span>
                      <Art delay={0.3 + i * 0.2} className="h-20 w-24 text-blush" />
                    </div>
                    <h3 className="h-md mt-6">{s.title}</h3>
                    <p className="mt-3 max-w-xs leading-relaxed text-warm/85">{s.copy}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
