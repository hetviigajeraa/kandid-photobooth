import CTA from '../components/buttons/Button'
import { Reveal } from '../components/animations'
import GalleryGrid from '../components/gallery/GalleryGrid'
import FilmRibbon from '../components/gallery/FilmRibbon'

export default function FeaturedGallery() {
  return (
    <section className="section bg-pale" aria-labelledby="featured-gallery">
      <FilmRibbon />
      <div className="wrap mt-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">The gallery</p>
            <h2 id="featured-gallery" className="h-lg mt-4">Caught <em className="text-red">mid-laugh.</em></h2>
          </div>
          <CTA to="/gallery" variant="outline">Open the full gallery</CTA>
        </Reveal>
        <div className="mt-8"><GalleryGrid limit={8} /></div>
      </div>
    </section>
  )
}
