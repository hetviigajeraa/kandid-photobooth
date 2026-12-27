import { Link, useLocation } from 'react-router-dom'
import { AtSign, Mail } from 'lucide-react'
import { business } from '../../data/site'
import { Sparkle } from '../illustrations'
import { isSnowy } from '../../data/seasons'
import { Gifts, Tree } from '../season/Christmas'

const columns = [
  { title: 'Explore', links: [['/', 'Home'], ['/studio', 'Studio'], ['/gallery', 'Gallery']] },
  { title: 'Events', links: [['/events', 'Events'], ['/experiences', 'Experiences'], ['/packages', 'Packages'], ['/contact', 'Contact']] },
]

export default function Footer() {
  useLocation() // re-render on navigation so admin edits show up
  return (
    <footer className="relative overflow-hidden bg-ink text-warm">
      <div className="scallop" style={{ ['--scallop' as string]: 'var(--color-red)' }} />
      <div className="wrap grid gap-12 pb-10 pt-24 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <img src="/logo/logo-cream.webp" alt="The Kandid Photobooth" className="w-48" loading="lazy" />
          {isSnowy && (
            <div className="mt-6 flex items-end gap-2">
              <Tree className="w-20" />
              <Gifts className="w-28" />
              <span className="font-script text-3xl text-blush">merry &amp; bright</span>
            </div>
          )}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-xs font-extrabold uppercase tracking-[.24em] text-blush [font-family:var(--font-sans)]">{c.title}</h2>
            <ul className="mt-5 grid gap-3">
              {c.links.map(([to, label]) => <li key={to}><Link to={to} className="font-display text-xl hover:italic hover:text-blush">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[.24em] text-blush [font-family:var(--font-sans)]">Say hello</h2>
          <ul className="mt-5 grid gap-4 text-sm">
            <li className="flex items-center gap-3"><AtSign size={17} aria-hidden="true" /><span><span className="sr-only">Instagram: </span>{business.instagram}</span></li>
            <li className="flex items-center gap-3"><Mail size={17} aria-hidden="true" /><span><span className="sr-only">Email: </span>{business.email}</span></li>
          </ul>
          <Link to="/contact#book" className="btn btn-cream mt-7">Book an experience</Link>
        </div>
      </div>
      <p aria-hidden="true" className="flex items-center justify-center gap-6 whitespace-nowrap border-y border-warm/15 py-4 font-script text-[clamp(2.5rem,8vw,7rem)] leading-none text-rose">
        <Sparkle className="h-6 w-6" />little moments, forever<Sparkle className="h-6 w-6" delay={1.2} />
      </p>
      <div className="wrap flex flex-wrap justify-between gap-3 py-6 text-xs text-warm/70">
        <p>© {new Date().getFullYear()} The Kandid Photobooth. All rights reserved.</p>
        <p>Photography shown is placeholder imagery. · <Link to="/admin" className="underline">Admin</Link></p>
      </div>
    </footer>
  )
}
