import { useEffect, useRef, useState } from 'react'
import { Camera } from 'lucide-react'
import CTA from '../components/buttons/Button'
import { Reveal } from '../components/animations'
import { Photo } from '../components/cards'
import { filters, type FilterId } from '../components/photobooth/strip'
import type { PhotoKey } from '../data/images'

const poses: PhotoKey[] = ['faceBlush', 'faceLaugh', 'faceHat', 'facePink']
const borders = ['#ffffff', '#f9cfd9', '#a11516', '#292323']

export default function StudioPreview() {
  const [filter, setFilter] = useState<FilterId>('vintage')
  const [layout, setLayout] = useState(3)
  const [border, setBorder] = useState(borders[0])
  const [count, setCount] = useState<number | null>(null)
  const [shot, setShot] = useState(0)
  const timer = useRef<number>(undefined)
  useEffect(() => () => clearInterval(timer.current), [])
  const css = filters.find((f) => f.id === filter)!.css

  const press = () => {
    if (count !== null) return
    let n = 3
    setCount(n)
    timer.current = window.setInterval(() => {
      n -= 1
      if (n > 0) return setCount(n)
      clearInterval(timer.current)
      setCount(null)
      setShot((s) => (s + 1) % poses.length)
    }, 700)
  }

  return (
    <section className="section bg-blush" aria-labelledby="studio-preview">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[.75fr_1.25fr]">
        <Reveal>
          <p className="eyebrow">The studio preview</p>
          <h2 id="studio-preview" className="h-lg mt-4">A booth that fits <em className="text-red">in your pocket.</em></h2>
          <p className="lead mt-6">Play with the controls: change the filter, the layout and the border, then press the shutter. The full studio uses your own camera.</p>
          <div className="mt-8"><CTA to="/studio">Try the studio</CTA></div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="neu grid gap-5 rounded-[2.2rem] p-4 sm:grid-cols-[1fr_9.5rem] sm:p-6">
            <div>
              <div className="neu-inset rounded-3xl p-3">
                <div className="relative overflow-hidden rounded-2xl">
                  <Photo k={poses[shot]} w={900} ratio={4 / 3} imgClass={css} />
                  <span className="absolute left-3 top-3 rounded-full bg-warm/85 px-3 py-1 text-[.65rem] font-extrabold uppercase tracking-widest">Demo preview</span>
                  {count !== null && <span key={count} className="absolute inset-0 grid place-items-center bg-ink/25 font-display text-8xl text-white" aria-live="assertive">{count}</span>}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
                  {filters.map((f) => <button key={f.id} className="neu-btn rounded-full px-3.5 py-2 text-xs font-bold" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>)}
                </div>
                <button onClick={press} className="neu-btn grid h-18 w-18 place-items-center rounded-full" aria-label="Press shutter to see the countdown">
                  <span className="grid h-13 w-13 place-items-center rounded-full bg-red text-warm"><Camera size={20} /></span>
                </button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-6 text-xs font-bold">
                <div className="flex items-center gap-2" role="group" aria-label="Layout">Layout
                  {[2, 3, 4].map((n) => <button key={n} className="neu-btn h-9 w-9 rounded-xl" aria-pressed={layout === n} aria-label={`${n} photos`} onClick={() => setLayout(n)}>{n}</button>)}
                </div>
                <div className="flex items-center gap-2" role="group" aria-label="Border colour">Border
                  {borders.map((c) => <button key={c} aria-label={`Border ${c}`} aria-pressed={border === c} onClick={() => setBorder(c)} className="neu-btn grid h-9 w-9 place-items-center rounded-full"><span className="h-5 w-5 rounded-full border border-ink/20" style={{ background: c }} /></button>)}
                </div>
              </div>
            </div>
            <div className="mx-auto w-36 self-center p-2.5 shadow-xl transition-colors duration-500 sm:w-full" style={{ background: border }}>
              <div className="grid gap-1.5">
                {Array.from({ length: layout }, (_, i) => <Photo key={i} k={poses[(shot + i) % poses.length]} w={300} ratio={4 / 3} imgClass={css} />)}
              </div>
              <p className="py-2 text-center font-script text-2xl" style={{ color: border === '#a11516' || border === '#292323' ? '#fff7f5' : '#a11516' }}>kandid</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
