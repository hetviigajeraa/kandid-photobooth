import { motion } from 'motion/react'
import CTA from '../components/buttons/Button'
import { Lines, Parallax } from '../components/animations'
import { Photo, PhotoStrip } from '../components/cards'
import { Arrow, CameraDoodle, FlashDoodle, Sparkle } from '../components/illustrations'
import { stripSets } from '../data/images'
import { isSnowy, season } from '../data/seasons'
import { Gifts, SantaHat, Tree } from '../components/season/Christmas'
import Scenery from '../components/season/Scenery'
import { Link } from 'react-router-dom'

const enter = (delay: number, rotate: number) => ({
  initial: { opacity: 0, y: 80, rotate: rotate * 2.5 },
  animate: { opacity: 1, y: 0, rotate },
  transition: { delay, duration: 1.1, ease: [0.16, 1, 0.3, 1] as const },
})

export default function Hero() {
  return (
    <section className="paper relative overflow-hidden bg-blush pb-20 pt-28 lg:min-h-[100svh] lg:pb-24 lg:pt-36" aria-labelledby="hero-title">
      <Scenery />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-6">
        <div className="relative z-10 pt-6">
          {season.badge && <Link to="/contact#book" className="mb-5 inline-flex rounded-full bg-red px-4 py-2 text-xs font-bold text-warm hover:bg-ink">{season.badge}</Link>}
          <motion.p className="script -rotate-3" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.9 }}>{season.phrase}</motion.p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2.7rem,6.6vw,5.9rem)] uppercase leading-[.98]">
            <Lines delay={0.1} lines={[
              <>Not just</>,
              <>photos.</>,
              <span className="text-red">Memories,</span>,
              <span className="text-[.74em] italic text-red">made kandid.</span>,
            ]} />
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.8 }}>
            <p className="lead mt-7 !max-w-md">Real moments, timeless prints. Studio lighting, instant custom strips and easy sharing for weddings, fests and galas across Maharashtra & Gujarat.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTA to="/studio">Enter the studio</CTA>
              <CTA to="/events" variant="outline">Explore events</CTA>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[min(34rem,calc((100svh_-_11rem)*0.8))] max-lg:max-w-[30rem]">
          <Parallax speed={30} className="absolute right-0 top-0 w-[72%]">
            <motion.div {...enter(0.25, 3)} className="rounded-t-full border border-red/60 p-2.5">
              <Photo k="weddingConfetti" w={900} ratio={0.74} className="rounded-t-full" eager />
            </motion.div>
          </Parallax>
          <Parallax speed={80} className="absolute left-0 top-[12%] z-10 w-[34%]">
            <motion.div {...enter(0.45, -8)}><div className="float" style={{ ['--r' as string]: '0deg' }}><PhotoStrip keys={stripSets[0]} eager /></div></motion.div>
          </Parallax>
          <Parallax speed={120} className="absolute bottom-0 right-[3%] z-20 w-[29%]">
            <motion.div {...enter(0.65, 9)}><div className="float" style={{ animationDelay: '-3s' }}><PhotoStrip keys={stripSets[1].slice(0, 3)} caption="so kandid" mono eager /></div></motion.div>
          </Parallax>
          <motion.div {...enter(0.8, -4)} className="absolute -bottom-6 left-[20%] z-10 w-[40%] bg-white p-2.5 pb-10 shadow-2xl">
            <Photo k="toast" w={460} ratio={1.1} eager />
            <p className="absolute inset-x-0 bottom-1.5 text-center font-script text-2xl text-red">cheers to us</p>
          </motion.div>
          {isSnowy && (
            <>
              <SantaHat className="absolute -top-[3%] right-[46%] z-30 w-[24%] -rotate-[18deg]" />
              <Tree className="absolute -bottom-8 -left-[9%] z-30 w-[24%]" />
              <Gifts className="absolute -bottom-16 left-[8%] z-30 w-[22%]" />
            </>
          )}
          <CameraDoodle delay={1} className="absolute -top-8 left-[2%] w-[24%] -rotate-12 text-red" />
          <FlashDoodle delay={1.5} className="absolute -right-3 top-[46%] z-30 w-16 text-red" />
          <Sparkle className="absolute left-[30%] top-[6%] h-7 w-7 text-red" />
          <Sparkle className="absolute -left-2 bottom-[18%] h-5 w-5 text-red" delay={1.4} />
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-[44%] hidden items-end gap-2 text-red xl:flex" aria-hidden="true">
        <span className="font-script text-3xl">scroll, it develops</span>
        <Arrow delay={1.6} className="w-16 rotate-45" />
      </div>
    </section>
  )
}
