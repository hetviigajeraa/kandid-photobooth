import PageHero from '../components/cards/PageHero'
import { AddOns, PackageCards } from '../components/cards/Packages'
import { PhotoStrip } from '../components/cards'
import FinalCTA from '../sections/FinalCTA'
import { stripSets } from '../data/images'

const matrix: [string, string, string, string, string][] = [
  ['Price (4 hours)', '₹16,000', '₹18,000', '₹19,000', '₹21,000'],
  ['25% retainer', '₹4,000', '₹4,500', '₹4,750', '₹5,250'],
  ['Print size', '2×6 / 6×2', '4×6', '4×6', '4×6'],
  ['Poses', '2, 3 or 4', '3 or 4', '2', '1'],
  ['Unlimited prints', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Digital live gallery', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Custom template design', '—', 'Yes', 'Yes', 'Yes'],
  ['On-site booth host', '—', 'Yes', 'Yes', 'Yes'],
  ['Priority date booking', '—', '—', '—', 'Yes'],
]
export default function Packages() {
  return (
    <>
      <PageHero eyebrow="Packages" title={['Four ways', <em className="text-red">to celebrate.</em>]} script="starting at ₹16,000"
        copy="Every package covers 4 hours with unlimited instant prints, setup, breakdown and a live online gallery. Travel outside city limits or add-ons may apply."
        art={<div className="hidden justify-center gap-6 lg:flex"><PhotoStrip keys={stripSets[2].slice(0, 3)} caption="forever" className="w-40 -rotate-6" /><PhotoStrip keys={stripSets[0].slice(0, 3)} caption="yay" className="mt-10 w-40 rotate-6" /></div>} />
      <section className="section bg-warm" aria-label="Packages"><div className="wrap"><PackageCards /></div></section>

      <section className="section bg-pale" aria-labelledby="matrix">
        <div className="wrap">
          <h2 id="matrix" className="h-lg">What’s <em className="text-red">inside.</em></h2>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-muted-rose bg-white" tabIndex={0} role="region" aria-label="Package comparison">
            <table className="w-full min-w-[36rem] text-sm">
              <thead className="bg-ink text-warm">
                <tr><th scope="col" className="p-3 text-left md:p-4">Inclusion</th>{['Classic', 'Signature', 'Duo', 'Portrait'].map((h) => <th key={h} scope="col" className="p-2 text-xs md:p-4 md:text-sm">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-rose">
                {matrix.map(([name, ...levels]) => (
                  <tr key={name}><th scope="row" className="p-3 text-left font-semibold md:p-4">{name}</th>{levels.map((l, i) => <td key={i} className="p-2 text-center md:p-4">{l}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-charcoal">A 25% retainer and signed agreement lock your date; the balance is due 14 days before.</p>
        </div>
      </section>

      <section className="section bg-warm" aria-labelledby="addons">
        <div className="wrap"><h2 id="addons" className="h-lg mb-10">Add a little <em className="text-red">extra.</em></h2><AddOns /></div>
      </section>
      <FinalCTA title="Let’s build your booth." copy="Tell us the date and the vibe." label="Check your date" />
    </>
  )
}
