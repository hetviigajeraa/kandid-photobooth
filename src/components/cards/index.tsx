import { photos, src, type PhotoKey } from '../../data/images'

export function Photo({ k, w = 800, ratio, className = '', imgClass = '', eager }: { k: PhotoKey; w?: number; ratio?: number; className?: string; imgClass?: string; eager?: boolean }) {
  return (
    <div className={`overflow-hidden bg-rose ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img src={src(k, w, ratio)} srcSet={photos[k].id.startsWith('data:') ? undefined : `${src(k, Math.round(w / 2), ratio)} ${Math.round(w / 2)}w, ${src(k, w, ratio)} ${w}w`}
        sizes={`(max-width: 640px) 90vw, ${Math.round(w / 2)}px`} alt={photos[k].alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
        className={`h-full w-full object-cover ${imgClass}`} />
    </div>
  )
}

export function PhotoStrip({ keys, caption = 'little moments', className = '', mono, eager }: { keys: PhotoKey[]; caption?: string; className?: string; mono?: boolean; eager?: boolean }) {
  return (
    <figure className={`strip ${className}`}>
      <div className="grid gap-[2.5cqw]" style={{ containerType: 'inline-size' }}>
        <div className="grid gap-[4cqw]">
          {keys.map((k) => <Photo key={k} k={k} w={440} ratio={4 / 3} eager={eager} imgClass={mono ? 'grayscale contrast-110' : 'sepia-[.2]'} />)}
        </div>
        <figcaption className="py-[3cqw] text-center font-script text-red" style={{ fontSize: '13cqw', lineHeight: 1 }}>{caption}</figcaption>
      </div>
    </figure>
  )
}
