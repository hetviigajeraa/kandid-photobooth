import { Parallax, Reveal } from '../components/animations'
import { Photo } from '../components/cards'
import { Bow, CameraDoodle, Squiggle } from '../components/illustrations'

export default function BrandStory() {
  return (
    <section className="section overflow-hidden bg-warm" aria-labelledby="story">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto h-[26rem] w-full max-w-lg md:h-[34rem]">
          <Parallax speed={30} className="absolute left-0 top-0 w-[68%]"><Photo k="cameraFlatlay" w={800} ratio={0.8} className="border-[10px] border-white shadow-2xl" /></Parallax>
          <Parallax speed={90} className="absolute bottom-0 right-0 w-[56%]"><Photo k="friendsSunset" w={700} ratio={0.85} className="border-[10px] border-white shadow-2xl" /></Parallax>
          <CameraDoodle className="absolute right-4 top-6 w-32 rotate-12 text-red" />
          <Bow className="absolute bottom-8 left-6 w-28 -rotate-12 text-red" />
        </div>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 id="story" className="h-lg mt-4">The best photos happen <em className="text-red">between the poses.</em></h2>
          <Squiggle className="mt-5 w-44 text-red" />
          <p className="lead mt-6">The snort-laugh. The friend who photobombs. The grandparent who steals the feather boa. Those are the ones that end up on the fridge for years.</p>
          <p className="lead mt-4">Kandid is built around that moment: a little curtain, a countdown and permission to be completely yourself, followed by something real to take home.</p>
          <p className="script mt-8 -rotate-2">stay kandid</p>
        </Reveal>
      </div>
    </section>
  )
}
