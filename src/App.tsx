import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Navbar from './components/navigation/Navbar'
import Footer from './components/footer/Footer'
import Home from './pages/Home'
import { SeasonEffects } from './components/season'
import { isSnowy } from './data/seasons'
import { ScrollTrigger } from './animations/gsap'

const Studio = lazy(() => import('./pages/Studio'))
const Events = lazy(() => import('./pages/Events'))
const Experiences = lazy(() => import('./pages/Experiences'))
const Packages = lazy(() => import('./pages/Packages'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const Admin = lazy(() => import('./pages/Admin'))

const titles: Record<string, string> = { '/studio': 'The Studio', '/events': 'Events', '/experiences': 'Experiences', '/packages': 'Packages', '/gallery': 'Gallery', '/contact': 'Contact & Booking', '/admin': 'Admin' }

/** Runs once a page has mounted: sets scroll position (or jumps to #hash) and re-measures scroll triggers. */
function PageReady() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    document.title = titles[pathname] ? `${titles[pathname]} · The Kandid Photobooth` : 'The Kandid Photobooth'
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    }, 60)
    return () => clearTimeout(t)
  }, [hash, pathname])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-red px-5 py-3 text-warm focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <Navbar />
      {location.pathname !== '/admin' && <SeasonEffects />}
      {isSnowy && <div className="candy-stripe" aria-hidden="true" />}
      <main id="main" className="min-h-screen">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
            <Suspense fallback={<div className="grid min-h-screen place-items-center bg-blush"><p className="script">developing…</p></div>}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/studio" element={<Studio />} />
                <Route path="/events" element={<Events />} />
                <Route path="/experiences" element={<Experiences />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="*" element={<Home />} />
              </Routes>
              <PageReady />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
