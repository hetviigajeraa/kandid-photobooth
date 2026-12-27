/** Christmas-only decorations, drawn in the brand reds with a little pine green and gold. */
const red = '#a11516', green = '#2f5d46', gold = '#c9973f', cream = '#fff7f5', rose = '#e9a9b7'

const hidden = 'pointer-events-none'

export function Tree({ className = '' }: { className?: string }) {
  const lights = [[60, 38, gold], [48, 58, cream], [73, 62, red], [38, 86, red], [62, 90, gold], [84, 94, cream], [28, 118, gold], [52, 122, red], [76, 118, cream], [94, 124, gold]] as const
  return (
    <svg viewBox="0 0 120 170" className={`${hidden} ${className}`} aria-hidden="true">
      <rect x="52" y="136" width="16" height="22" fill="#6b4226" />
      <path d="M60 14 88 56H74l26 38H82l28 44H10l28-44H20l26-38H32z" fill={green} stroke={green} strokeWidth="6" strokeLinejoin="round" />
      <path d="M40 62q22 14 42 4M30 98q30 18 62 2" fill="none" stroke={gold} strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" />
      {lights.map(([x, y, c], i) => <circle key={i} className="twinkle-bulb" style={{ animationDelay: `${(i % 5) * 0.35}s` }} cx={x} cy={y} r="4.5" fill={c} />)}
      <path d="m60 0 4.5 9.5 10 1.2-7.4 7 2 10.3-9.1-5.2-9.1 5.2 2-10.3-7.4-7 10-1.2z" fill={gold} />
      <path d="M46 154h28l-4 14H50z" fill={red} />
    </svg>
  )
}

export function Gifts({ className = '' }: { className?: string }) {
  const box = (x: number, y: number, w: number, h: number, fill: string, ribbon: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={fill} stroke={red} strokeWidth="1.5" />
      <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={ribbon} />
      <rect x={x - 3} y={y} width={w + 6} height="9" rx="2" fill={fill} stroke={red} strokeWidth="1.5" />
      <path d={`M${x + w / 2} ${y}c-16-4-18-18-8-16s8 16 8 16 -2-14 8-16 8 12-8 16`} fill="none" stroke={ribbon} strokeWidth="4" strokeLinecap="round" />
    </g>
  )
  return (
    <svg viewBox="0 0 130 80" className={`${hidden} ${className}`} aria-hidden="true">
      {box(8, 36, 48, 42, red, cream)}
      {box(62, 48, 36, 30, rose, red)}
      {box(102, 60, 22, 18, green, gold)}
    </svg>
  )
}

export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={`${hidden} ${className}`} aria-hidden="true">
      <path d="M14 60C22 22 48 6 70 14c14 5 20 18 20 34-8-8-14-12-22-10l6 24z" fill={red} />
      <rect x="6" y="56" width="76" height="18" rx="9" fill="#fff" stroke={rose} strokeWidth="1.5" />
      <circle cx="90" cy="50" r="10" fill="#fff" stroke={rose} strokeWidth="1.5" />
    </svg>
  )
}
