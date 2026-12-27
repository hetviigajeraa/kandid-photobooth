import { motion } from 'motion/react'

type P = { className?: string; delay?: number }

/** Hand-drawn line art: paths draw themselves when scrolled into view. */
function Doodle({ paths, viewBox, className, delay = 0, width = 2.2 }: P & { paths: string[]; viewBox: string; width?: number }) {
  return (
    <motion.svg viewBox={viewBox} className={className} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {paths.map((d, i) => (
        <motion.path key={i} d={d} variants={{
          hide: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.2, delay: delay + i * 0.12, ease: 'easeInOut' }, opacity: { duration: 0.1, delay: delay + i * 0.12 } } },
        }} />
      ))}
    </motion.svg>
  )
}

export const CameraDoodle = (p: P) => <Doodle {...p} viewBox="0 0 140 110" paths={[
  'M14 36c-4 1-6 4-6 8l2 48c0 5 3 8 8 8l104-2c5 0 9-3 9-8l-2-47c0-5-3-8-8-8l-27 1-8-15c-1-2-3-3-5-3l-33 1c-3 0-4 1-5 3l-8 14z',
  'M70 42c16-1 27 11 27 25s-11 25-26 25-27-10-27-25 11-24 26-25z',
  'M71 53c8 0 14 6 14 14s-6 14-14 14-14-6-14-14 6-14 14-14z',
  'M108 47h8', 'M20 36v-8h16v7',
]} />

export const FlashDoodle = (p: P) => <Doodle {...p} viewBox="0 0 100 100" paths={[
  'M50 6l8 22 21-12-9 23 24 5-22 11 16 18-24-3 2 24-16-18-14 20-1-24-23 7 15-19L5 49l24-8-13-21 23 9z',
]} />

export const FilmRoll = (p: P) => <Doodle {...p} viewBox="0 0 140 100" paths={[
  'M14 18h42v70H14z', 'M24 18V8h22v10', 'M14 28h42', 'M14 78h42',
  'M56 34c28-3 48 6 78 1v42c-28 6-50-5-78 0',
  'M66 40v5m16-4v5m16-3v5m16-5v5M66 66v5m16-4v5m16-3v5m16-5v5',
]} />

export const Bow = (p: P) => <Doodle {...p} viewBox="0 0 160 110" paths={[
  'M76 36C58 8 22 4 18 22s26 30 58 18', 'M86 36c18-28 54-32 58-14s-26 30-58 18',
  'M74 32c4-4 11-4 14 0s2 11-2 13-10 2-12-1-3-9 0-12z',
  'M75 45C66 66 52 80 34 94l15 0 1 12c14-16 24-34 31-60', 'M87 45c9 21 22 36 40 49l-15 1-2 11C97 90 87 72 81 46',
]} />

export const Arrow = (p: P) => <Doodle {...p} viewBox="0 0 120 70" paths={['M6 14c28 40 62 46 104 24', 'M94 30l17 7-8 18']} />

export const Squiggle = (p: P) => <Doodle {...p} viewBox="0 0 200 24" width={2.4} paths={['M4 14c16-14 28-10 34 0s20 12 32 0 24-12 34 0 22 12 34 0 26-14 58-2']} />

export function Sparkle({ className = '', delay = 0 }: P) {
  return (
    <svg viewBox="0 0 24 24" className={`twinkle ${className}`} style={{ animationDelay: `${delay}s` }} fill="currentColor" aria-hidden="true">
      <path d="M12 0c1 7.5 4.5 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12C7.500 11 11 7.500 12 0z" />
    </svg>
  )
}

/** Line drawings of booth installation styles. */
export function BoothDrawing({ variant, className }: { variant: 'curtain' | 'open' | 'kiosk'; className?: string }) {
  const paths = {
    curtain: ['M30 180V30h140v150', 'M24 30h152l-8-14H32z', 'M42 40c8 40-6 90 4 136m18-136c-7 50 8 90-2 136m20-136c6 44-6 92 4 136', 'M42 40h46v136H42', 'M102 48h56v62h-56z', 'M130 66a13 13 0 1 0 .1 0', 'M108 130h44v14h-44z', 'M12 180h176'],
    open: ['M28 24h144v132H28z', 'M28 24c18 18 30 18 48 0 18 18 30 18 48 0 18 18 30 18 48 0', 'M20 180V16m160 164V16', 'M84 108h40v28H84z', 'M104 114a8 8 0 1 0 .1 0', 'M104 136v44m-18 0 18-20 18 20', 'M146 60a14 14 0 1 0 .1 0', 'M146 88v92', 'M12 180h176'],
    kiosk: ['M64 18h72v100H64z', 'M74 32h52v62H74z', 'M100 46a12 12 0 1 0 .1 0', 'M86 106h28', 'M82 118l-8 62h52l-8-62', 'M88 140h24', 'M22 60h28v36H22z', 'M150 76l30-8v34l-30-6z', 'M12 180h176'],
  }[variant]
  return <Doodle viewBox="0 0 200 190" className={className} paths={paths} width={2} />
}
