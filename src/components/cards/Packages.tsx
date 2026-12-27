import { Check, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { addOns, included, packages, rupees, terms } from '../../data/site'
import { Reveal } from '../animations'
import { Sparkle } from '../illustrations'

export function PackageCards() {
  return (
    <>
      <p className="lead !max-w-none mb-8">Every booking includes {included.join(', ').toLowerCase()}.</p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {packages.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <article className={`relative flex h-full flex-col rounded-[2rem] border p-7 transition-transform duration-500 hover:-translate-y-2 ${p.featured ? 'border-red bg-red text-warm' : 'border-muted-rose bg-white'}`}>
              {p.featured && <Sparkle className="absolute right-6 top-6 h-6 w-6 text-blush" />}
              <p className={`text-xs font-extrabold uppercase tracking-[.2em] ${p.featured ? 'text-blush' : 'text-red'}`}>{p.featured ? 'Most popular' : `${terms.hours} hours`}</p>
              <h3 className="h-md mt-5">{p.name}</h3>
              <p className="mt-1 text-xs font-bold opacity-80">{p.line}</p>
              <p className="mt-5 font-display text-4xl">{rupees(p.price)}</p>
              <p className="mt-3 text-sm opacity-90">{p.copy}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Print layouts">
                {p.layouts.map((l) => <li key={l} className="rounded-full border border-current/40 px-2.5 py-1 text-[.68rem] font-bold">{l}</li>)}
              </ul>
              <ul className="my-6 grid gap-2.5 border-t border-current/20 pt-5 text-sm">
                {p.includes.map((x) => <li key={x} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{x}</li>)}
              </ul>
              <Link to={`/contact?package=${p.id}#book`} className={`btn mt-auto !px-4 ${p.featured ? 'btn-cream' : 'btn-outline'}`}>Check your date</Link>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  )
}

export function AddOns() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl border border-muted-rose bg-muted-rose md:grid-cols-3">
      {addOns.map((a) => (
        <li key={a.name} className="group bg-warm p-6 transition-colors hover:bg-pale">
          <h3 className="flex items-center justify-between text-xl">{a.name}<Plus size={18} className="text-red transition-transform group-hover:rotate-90" aria-hidden="true" /></h3>
          <p className="mt-2 text-sm text-charcoal">{a.copy}</p>
        </li>
      ))}
    </ul>
  )
}
