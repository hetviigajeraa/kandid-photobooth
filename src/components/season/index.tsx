import { useMemo, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { season } from '../../data/seasons'

const KEY = 'kandid-effects-off'
const read = () => { try { return localStorage.getItem(KEY) === '1' } catch { return false } }

/** Falling (or rising) seasonal particles, with a pause button. Plays for everyone, including reduced-motion browsers. */
export function SeasonEffects() {
  const [off, setOff] = useState(read)
  const flakes = useMemo(() => Array.from({ length: window.innerWidth < 640 ? 18 : season.effect === 'rain' || season.effect === 'confetti' ? 48 : 40 }, (_, i) => ({
    char: season.particle[i % season.particle.length],
    style: {
      left: `${Math.random() * 100}%`,
      fontSize: `${0.6 + Math.random() * 1.1}rem`,
      opacity: season.effect === 'rain' ? 0.3 + Math.random() * 0.35 : 0.5 + Math.random() * 0.5,
      animationDuration: season.effect === 'rain' ? `${0.8 + Math.random() * 0.8}s` : `${9 + Math.random() * 12}s`,
      animationDelay: `${-Math.random() * 20}s`,
      '--drop': (season.effect === 'confetti' ? ['#e0a21b', '#d6336c', '#5b1e7e', '#1c9c9c'] : ['#7fb0e6', '#a99be8', '#6cc4c0', '#e59ac0'])[i % 4],
      '--sway': `${Math.random() * 90 - 45}px`,
    } as CSSProperties,
  })), [])

  if (!season.particle.length) return null
  const toggle = () => {
    setOff(!off)
    try { localStorage.setItem(KEY, off ? '0' : '1') } catch { /* storage unavailable */ }
  }
  return (
    <>
      {!off && (
        <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
          {flakes.map((f, i) => <span key={i} className={`particle particle-${season.effect} ${season.rises ? 'particle-rise' : ''}`} style={f.style}>{f.char}</span>)}
        </div>
      )}
      <button onClick={toggle} className="neu-btn fixed bottom-3 right-3 z-40 grid h-9 w-9 place-items-center rounded-full" aria-label={`${off ? 'Play' : 'Pause'} ${season.effect}`} title={`${off ? 'Play' : 'Pause'} ${season.effect}`}>
        {off ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      </button>
    </>
  )
}

/** A swag of fairy lights for the top of the Christmas / winter hero. */
export function FairyLights({ className = '' }: { className?: string }) {
  const colours = ['#a11516', '#e8b04b', '#2f5d46', '#fff7f5']
  return (
    <svg className={`pointer-events-none ${className}`} width="100%" height="46" aria-hidden="true">
      <defs>
        <pattern id="lights" width="240" height="46" patternUnits="userSpaceOnUse">
          <path d="M0 4 Q120 46 240 4" fill="none" stroke="#2f5d46" strokeWidth="1.5" />
          {[30, 75, 120, 165, 210].map((x, i) => {
            const t = x / 240, y = 4 + 84 * t * (1 - t)
            return (
              <g key={x} className="twinkle-bulb" style={{ animationDelay: `${i * 0.35}s` }}>
                <rect x={x - 3} y={y} width="6" height="5" fill="#292323" />
                <ellipse cx={x} cy={y + 12} rx="5.5" ry="8" fill={colours[i % colours.length]} stroke="#a11516" strokeWidth=".8" />
              </g>
            )
          })}
        </pattern>
      </defs>
      <rect width="100%" height="46" fill="url(#lights)" />
    </svg>
  )
}
