import type { ReactNode } from 'react'
import { Lines, Reveal } from '../animations'
import { Sparkle } from '../illustrations'
import { isSnowy } from '../../data/seasons'
import { FairyLights } from '../season'

export default function PageHero({ eyebrow, title, script, copy, children, art }: { eyebrow: string; title: ReactNode[]; script?: string; copy: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <header className="paper relative overflow-hidden bg-blush pb-16 pt-32 md:pb-24 md:pt-40">
      {isSnowy && <FairyLights className="absolute inset-x-0 top-[5.5rem] lg:top-24" />}
      <div className={`wrap relative grid items-center gap-12 ${art ? 'lg:grid-cols-[1.2fr_.8fr]' : ''}`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h-xl mt-5 uppercase"><Lines lines={title} delay={0.1} /></h1>
          <Reveal delay={0.4}>
            {script && <p className="script mt-4">{script}</p>}
            <p className="lead mt-5">{copy}</p>
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </Reveal>
        </div>
        {art}
      </div>
      <Sparkle className="absolute right-[6%] top-28 h-8 w-8 text-red" />
      <Sparkle className="absolute right-[12%] top-48 h-4 w-4 text-red" delay={1} />
    </header>
  )
}
