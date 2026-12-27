import { Link } from 'react-router-dom'
import { Reveal } from '../components/animations'
import { PackageCards } from '../components/cards/Packages'
import { addOns } from '../data/site'

export default function PackagePreview() {
  return (
    <section className="section bg-warm" aria-labelledby="packages-preview">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Event packages</p>
          <h2 id="packages-preview" className="h-lg mt-4 mb-14">Choose your <em className="text-red">kind of booth.</em></h2>
        </Reveal>
        <PackageCards />
        <Reveal className="mt-10 flex flex-wrap items-center gap-3">
          <span className="script !text-3xl">add a little extra:</span>
          {addOns.map((a) => <span key={a.name} className="rounded-full border border-muted-rose bg-white px-4 py-2 text-xs font-bold">{a.name}</span>)}
          <Link to="/packages" className="ml-auto text-sm font-bold text-red underline underline-offset-4">Compare packages</Link>
        </Reveal>
      </div>
    </section>
  )
}
