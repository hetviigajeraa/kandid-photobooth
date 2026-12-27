import { season } from '../../data/seasons'
import { FairyLights } from './index'

const rainbow = ['#ff8f9c', '#ffb870', '#ffe27a', '#98d89e', '#86c5f4', '#a9a0ee', '#d39ce4']
const garlandTop = 'absolute inset-x-0 top-[5.5rem] lg:top-24'
const corner = 'pointer-events-none absolute right-0 top-20'

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" d="M20 50a20 20 0 0 1 4-40 28 28 0 0 1 52-6 24 24 0 0 1 36 18 16 16 0 0 1-2 28z" />
}

/** A string of hanging shapes along the top of the hero. */
function Garland({ shapes, colours }: { shapes: string[]; colours: string[] }) {
  return (
    <div className={`pointer-events-none flex justify-between overflow-hidden px-2 ${garlandTop}`} aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} className="sway flex shrink-0 flex-col items-center leading-none" style={{ animationDelay: `${(i % 7) * -0.8}s`, color: colours[i % colours.length] }}>
          <span className="w-px bg-current opacity-60" style={{ height: [14, 30, 20, 38][i % 4] }} />
          <span className="text-2xl">{shapes[i % shapes.length]}</span>
        </span>
      ))}
    </div>
  )
}

const bursts = [
  { left: '40%', top: '12%', size: 130, colour: '#a11516', delay: 0 },
  { left: '89%', top: '15%', size: 110, colour: '#c9973f', delay: 1.4 },
]

function Burst({ colour }: { colour: string }) {
  return (
    <g stroke={colour} fill={colour} strokeWidth="2.5" strokeLinecap="round">
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2, r = i % 2 ? 36 : 46
        return (
          <g key={i}>
            <line x1={50 + Math.cos(a) * 14} y1={50 + Math.sin(a) * 14} x2={50 + Math.cos(a) * r} y2={50 + Math.sin(a) * r} />
            <circle cx={50 + Math.cos(a) * (r + 3)} cy={50 + Math.sin(a) * (r + 3)} r="1.4" stroke="none" />
          </g>
        )
      })}
    </g>
  )
}

/** Decorative homepage scenery that matches the current season. */
export default function Scenery() {
  switch (season.id) {
    case 'christmas':
      return <FairyLights className={garlandTop} />
    case 'newyear':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {bursts.map((b) => (
            <svg key={b.left + b.top} viewBox="0 0 100 100" className="absolute" style={{ left: b.left, top: b.top, width: b.size, height: b.size }}>
              <g className="firework" style={{ animationDelay: `${b.delay}s` }}><Burst colour={b.colour} /></g>
            </svg>
          ))}
        </div>
      )
    case 'valentines':
      return <Garland shapes={['♥', '♡']} colours={['#b0123a', '#e0607f', '#f08da4']} />
    case 'spring':
      return <Garland shapes={['✿', '❀', '❦']} colours={['#d9628c', '#4f9060', '#e59a3a', '#9b79c9']} />
    case 'summer':
      return (
        <svg className={`${corner} !top-0 w-[45%] max-w-md`} viewBox="0 0 300 300" aria-hidden="true">
          <g style={{ transformOrigin: '260px 40px', animation: 'spin 60s linear infinite' }} stroke="#ffb020" strokeWidth="7" strokeLinecap="round" opacity=".7">
            {Array.from({ length: 18 }, (_, i) => <line key={i} x1="260" y1="150" x2="260" y2={i % 2 ? 200 : 235} transform={`rotate(${i * 20} 260 40)`} />)}
          </g>
          <circle cx="260" cy="40" r="95" fill="#ffc93c" opacity=".85" />
        </svg>
      )
    case 'monsoon':
      return (
        <svg className={`${corner} w-[70%] max-w-4xl`} viewBox="0 0 800 420" aria-hidden="true">
          <g fill="none" strokeWidth="17" opacity=".62">
            {rainbow.map((c, i) => <path key={c} stroke={c} d={`M${70 + i * 17} 420 A${330 - i * 17} ${330 - i * 17} 0 0 1 ${730 - i * 17} 420`} />)}
          </g>
          <Cloud x={520} y={70} s={1.5} />
          <Cloud x={250} y={90} />
          <Cloud x={700} y={330} s={1.1} />
        </svg>
      )
    case 'autumn':
      return <Garland shapes={['❦', '✦', '❧']} colours={['#b5471b', '#d98a1f', '#8f3a10', '#c9a227']} />
    default:
      return null
  }
}
