import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from '../../data/site'
import { photos, src, stripSets } from '../../data/images'
import { Photo, PhotoStrip } from '../cards'
import { useDialog } from '../../hooks/useDialog'

function Tile({ item }: { item: GalleryItem }) {
  return item.photo
    ? <Photo k={item.photo} w={800} ratio={item.ratio} imgClass="transition duration-1000 group-hover:scale-110 group-hover:sepia-[.3]" />
    : <div className="paper bg-blush px-[18%] py-8"><PhotoStrip keys={stripSets[item.strip!]} className="-rotate-3 transition-transform duration-700 group-hover:rotate-1 group-hover:scale-105" /></div>
}

export default function GalleryGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<GalleryCategory | 'All'>('All')
  const [index, setIndex] = useState<number | null>(null)
  const items = gallery.filter((g) => filter === 'All' || g.category === filter).slice(0, filter === 'All' ? limit : undefined)
  const current = index === null ? null : items[index]
  const ref = useDialog<HTMLDivElement>(index !== null, () => setIndex(null))
  const go = (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length))

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div className="-mx-5 flex gap-2.5 overflow-x-auto px-5 py-3 md:flex-wrap" role="group" aria-label="Filter gallery by category">
        {(['All', ...galleryCategories] as const).map((c) => (
          <button key={c} className="neu-btn shrink-0 rounded-full px-5 py-2.5 text-xs font-bold" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <ul className="mt-8 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        {items.map((item, i) => (
          <motion.li key={item.id} className="mb-3 break-inside-avoid md:mb-5" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}>
            <button onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden rounded-2xl text-left" aria-label={`View ${item.title}, ${item.category}`}>
              <Tile item={item} />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-12 text-warm opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span><span className="block text-[.6rem] font-extrabold uppercase tracking-[.2em]">{item.category}</span><span className="font-display text-lg">{item.title}</span></span>
                <Expand size={17} aria-hidden="true" />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={`${current.title}, image ${index! + 1} of ${items.length}`} className="fixed inset-0 z-[80] flex flex-col bg-ink/96 p-4 text-warm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-widest">{index! + 1} / {items.length}</p>
              <button onClick={() => setIndex(null)} aria-label="Close viewer" className="grid h-12 w-12 place-items-center rounded-full border border-warm/40 hover:bg-warm hover:text-ink"><X /></button>
            </div>
            <motion.figure key={current.id} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
              {current.photo
                ? <img src={src(current.photo, 1600)} alt={photos[current.photo].alt} className="min-h-0 max-w-full flex-1 object-contain" />
                : <div className="w-[min(70vw,24svh)]"><PhotoStrip keys={stripSets[current.strip!]} eager className="text-ink" /></div>}
              <figcaption className="text-center"><span className="font-display text-2xl">{current.title}</span><span className="ml-3 font-script text-2xl text-blush">{current.category}</span></figcaption>
            </motion.figure>
            <div className="flex justify-center gap-4 pt-4">
              <button onClick={() => go(-1)} aria-label="Previous image" className="grid h-12 w-12 place-items-center rounded-full border border-warm/40 hover:bg-warm hover:text-ink"><ChevronLeft /></button>
              <button onClick={() => go(1)} aria-label="Next image" className="grid h-12 w-12 place-items-center rounded-full border border-warm/40 hover:bg-warm hover:text-ink"><ChevronRight /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
