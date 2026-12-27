import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../animations/gsap'
import { Photo } from '../cards'
import type { PhotoKey } from '../../data/images'

const defaults: PhotoKey[] = ['friendsView', 'weddingAisle', 'partyPineapples', 'tableFlowers', 'stageLights', 'weddingChairs', 'gardenParty', 'cameraFlatlay']

/** A strip of film that travels sideways as the page scrolls. */
export default function FilmRibbon({ keys = defaults }: { keys?: PhotoKey[] }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
        const track = root.current!.firstElementChild as HTMLElement
    gsap.to(track, { x: () => -(track.scrollWidth - root.current!.clientWidth), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } })
  }, { scope: root })
  return (
    <div ref={root} className="overflow-hidden">
      <div className="flex w-max gap-3 border-y-[14px] border-dashed border-ink/80 bg-ink py-3">
        {keys.map((k) => <Photo key={k} k={k} w={700} ratio={1.35} className="w-64 shrink-0 rounded-sm md:w-96" imgClass="transition duration-700 hover:scale-110" />)}
      </div>
    </div>
  )
}
