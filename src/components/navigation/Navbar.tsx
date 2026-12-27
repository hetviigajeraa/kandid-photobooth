import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/site'
import { useDialog } from '../../hooks/useDialog'
import { Sparkle } from '../illustrations'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const menuRef = useDialog<HTMLDivElement>(menu, () => setMenu(false))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setMenu(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-500 ${scrolled ? 'bg-warm/92 shadow-[0_8px_30px_-18px_rgb(110_30_45/.45)] backdrop-blur-md' : 'bg-transparent'}`}>
        <nav aria-label="Main" className={`wrap flex items-center justify-between gap-4 transition-all duration-500 ${scrolled ? 'h-[4.5rem]' : 'h-24'}`}>
          <Link to="/" aria-label="The Kandid Photobooth, home" className="shrink-0">
            <img src="/logo/logo-ink.webp" alt="The Kandid Photobooth" className={`w-auto transition-all duration-500 ${scrolled ? 'h-16' : 'h-[5.25rem]'}`} />
          </Link>
          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className="relative block py-2 text-[.8rem] font-bold tracking-wide hover:text-red">
                  {({ isActive }) => <>
                    <span className={isActive ? 'text-red' : ''}>{l.label}</span>
                    {isActive && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 -ml-1.5 text-red"><Sparkle className="h-3 w-3" /></motion.span>}
                  </>}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/contact#book" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">Book an experience</Link>
            <button className="neu-btn grid h-11 w-11 place-items-center rounded-full lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}><Menu size={19} /></button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu" className="paper fixed inset-0 flex h-dvh flex-col overflow-y-auto bg-blush px-6 pb-8 pt-5 lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }} animate={{ clipPath: 'circle(160% at 92% 6%)' }} exit={{ clipPath: 'circle(0% at 92% 6%)' }} transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}>
            <div className="flex items-center justify-between">
              <img src="/logo/logo-ink.webp" alt="" className="h-20 w-auto" />
              <button className="neu-btn grid h-11 w-11 place-items-center rounded-full" onClick={() => setMenu(false)} aria-label="Close menu"><X size={19} /></button>
            </div>
            <ul className="my-auto py-6">
              {[...navLinks, { to: '/packages', label: 'Packages' }, { to: '/contact', label: 'Contact' }].map((l, i) => (
                <motion.li key={l.to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }} className="border-b border-red/20">
                  <NavLink to={l.to} end className={({ isActive }) => `flex items-center justify-between py-2.5 font-display text-3xl ${isActive ? 'italic text-red' : ''}`} onClick={() => setMenu(false)}>
                    {l.label}<span className="font-sans text-xs text-red">0{i + 1}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <Link to="/contact#book" className="btn btn-primary" onClick={() => setMenu(false)}>Book an experience</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
