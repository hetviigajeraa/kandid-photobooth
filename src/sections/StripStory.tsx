import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../animations/gsap'
import { Photo } from '../components/cards'
import { Bow, CameraDoodle, Sparkle } from '../components/illustrations'
import type { PhotoKey } from '../data/images'

const frames: PhotoKey[] = ['faceLaugh', 'friendsTable', 'faceHat', 'weddingConfetti']
const scenes: { k: PhotoKey; label: string; pos: string; from: [number, number]; r: number }[] = [
  { k: 'weddingWalk', label: 'weddings', pos: 'left-[2%] top-[16%] md:left-[7%]', from: [-260, 60], r: -7 },
  { k: 'festivalCrowd', label: 'festivals', pos: 'right-[2%] top-[18%] md:right-[8%]', from: [260, -40], r: 6 },
  { k: 'cake', label: 'birthdays', pos: 'left-[3%] bottom-[5%] md:left-[18%]', from: [-220, 120], r: 5 },
  { k: 'corporateGroup', label: 'at work', pos: 'right-[3%] bottom-[7%] md:right-[17%]', from: [220, 120], r: -5 },
]

/** Signature interaction: the strip develops as you scroll, then joins a wall of event memories.
 *  Uses a sticky stage with scrubbed tweens, so native scrolling is never hijacked. */
export default function StripStory() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom bottom', scrub: 0.5 } })
    tl.from('.story-strip', { y: 220, rotate: -10, opacity: 0, duration: 1 })
    gsap.utils.toArray<HTMLElement>('.story-frame').forEach((f) => {
      tl.fromTo(f, { opacity: 0, filter: 'brightness(2.2) sepia(1) blur(8px)' }, { opacity: 1, filter: 'brightness(1) sepia(0.15) blur(0px)', duration: 0.8 })
    })
    tl.from('.story-deco', { scale: 0, rotate: -90, stagger: 0.12, duration: 0.5, ease: 'back.out(2)' })
      .from('.story-caption', { opacity: 0, y: 12, duration: 0.4 }, '<')
      .to('.story-intro', { opacity: 0, y: -40, duration: 0.5 }, '+=0.3')
      .to('.story-strip', { scale: 0.78, rotate: 4, duration: 1.2, ease: 'power2.inOut' }, '<')
    gsap.utils.toArray<HTMLElement>('.story-scene').forEach((el, i) => {
      tl.from(el, { x: scenes[i].from[0], y: scenes[i].from[1], opacity: 0, rotate: scenes[i].r * 4, duration: 1 }, i ? '<0.15' : '<0.2')
    })
    tl.from('.story-outro', { opacity: 0, y: 30, duration: 0.6 }, '-=0.4').to({}, { duration: 0.6 })
  }, { scope: root })

  return (
    <section ref={root} className="relative bg-pale h-[330vh]" aria-label="From the studio to the event: a photostrip develops">
      <div className="paper flex min-h-[100svh] items-center justify-center overflow-hidden sticky top-0 h-[100svh]">
        <div className="story-intro absolute inset-x-0 top-[12%] text-center">
          <p className="eyebrow">Watch it develop</p>
        </div>

        {scenes.map((s) => (
          <figure key={s.k} className={`story-scene absolute w-[29%] max-w-60 bg-white p-2 pb-1 shadow-xl md:w-[19%] ${s.pos}`} style={{ rotate: `${s.r}deg` }}>
            <Photo k={s.k} w={460} ratio={1} />
            <figcaption className="py-1 text-center font-script text-2xl text-red">{s.label}</figcaption>
          </figure>
        ))}

        <div className="relative z-10 mt-28 w-[min(44vw,14rem,23svh)] min-w-32">
          <div className="story-strip strip relative">
            <div className="grid gap-2">
              {frames.map((k) => (
                <div key={k} className="neu-inset aspect-[4/3]">
                  <Photo k={k} w={440} ratio={4 / 3} eager className="story-frame h-full !bg-transparent" />
                </div>
              ))}
            </div>
            <p className="story-caption py-2 text-center font-script text-[1.7rem] text-red">made kandid</p>
          </div>
          <Bow className="story-deco absolute -top-9 left-1/2 w-24 -translate-x-1/2 text-red" />
          <span className="story-deco absolute -left-10 top-[30%] text-red"><Sparkle className="h-8 w-8" /></span>
          <span className="story-deco absolute -right-8 top-[12%] text-red"><Sparkle className="h-5 w-5" delay={1} /></span>
          <CameraDoodle className="story-deco absolute -right-16 bottom-6 w-20 rotate-12 text-red" />
        </div>

        <p className="story-outro absolute inset-x-5 top-[11%] z-20 text-center font-display text-[clamp(1.5rem,3.4vw,2.9rem)] leading-tight">
          One strip, <em className="text-red">every kind of night.</em>
        </p>
      </div>
    </section>
  )
}
