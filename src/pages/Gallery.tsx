import PageHero from '../components/cards/PageHero'
import { FilmRoll } from '../components/illustrations'
import GalleryGrid from '../components/gallery/GalleryGrid'
import FinalCTA from '../sections/FinalCTA'

export default function Gallery() {
  return (
    <>
      <PageHero eyebrow="The gallery" title={['Proof of', <em className="text-red">a good time.</em>]} script="strips, smiles & behind the scenes"
        copy="A mood board of the moments we love to capture. The images here are illustrative samples until our own event albums are added."
        art={<FilmRoll className="mx-auto hidden w-full max-w-md -rotate-6 text-red lg:block" />} />
      <section className="bg-warm py-14 md:py-20" aria-label="Photo gallery"><div className="wrap"><GalleryGrid /></div></section>
      <FinalCTA title="Your night could be next." />
    </>
  )
}
