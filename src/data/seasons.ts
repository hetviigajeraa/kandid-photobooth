/**
 * Seasonal themes, picked from the visitor's date. Edit the dates or wording here.
 * Preview any theme by adding ?season=christmas (or newyear, valentines, spring, summer, monsoon, autumn, none) to the address.
 */
export type SeasonId = 'christmas' | 'newyear' | 'valentines' | 'spring' | 'summer' | 'monsoon' | 'autumn' | 'none'

export interface Season {
  id: SeasonId
  /** [month, day] inclusive; a range may wrap past New Year */
  from: [number, number]
  to: [number, number]
  phrase: string
  badge: string
  particle: string[]
  effect: string
  rises?: boolean
}

export const seasons: Season[] = [
  { id: 'christmas', from: [12, 1], to: [12, 26], phrase: 'Merry little moments, forever.', badge: 'Now taking holiday party enquiries', particle: ['❄', '❅', '❆', '•'], effect: 'snow' },
  { id: 'newyear', from: [12, 27], to: [1, 31], phrase: 'New year, new little moments.', badge: 'Ringing in the new year? Let’s celebrate', particle: [], effect: '' },
  { id: 'valentines', from: [2, 1], to: [2, 14], phrase: 'Little moments, with love.', badge: 'Strips for your favourite person', particle: ['♥', '♡'], effect: 'hearts', rises: true },
  { id: 'spring', from: [2, 15], to: [3, 31], phrase: 'Little moments, in bloom.', badge: 'Hello, wedding and garden party days', particle: ['✿', '❀'], effect: 'petals' },
  { id: 'summer', from: [4, 1], to: [5, 31], phrase: 'Sunny little moments, forever.', badge: 'Summer parties, say cheese', particle: ['✦', '✧', '☼'], effect: 'sunshine', rises: true },
  { id: 'monsoon', from: [6, 1], to: [9, 30], phrase: 'Rainy little moments, forever.', badge: 'Rain outside? Bring the fun indoors', particle: [''], effect: 'rain' },
  { id: 'autumn', from: [10, 1], to: [11, 30], phrase: 'Golden little moments, forever.', badge: 'Festive season dates: enquire early', particle: ['❦', '❧', '✦'], effect: 'leaves' },
]

const plain: Season = { id: 'none', from: [0, 0], to: [0, 0], phrase: 'Little moments, forever.', badge: '', particle: [], effect: '' }

export function seasonFor(date: Date): Season {
  const d = (date.getMonth() + 1) * 100 + date.getDate()
  return seasons.find(({ from, to }) => {
    const a = from[0] * 100 + from[1], b = to[0] * 100 + to[1]
    return a <= b ? d >= a && d <= b : d >= a || d <= b
  }) ?? plain
}

export const SEASON_KEY = 'kandid-season'
const stored = () => { try { return localStorage.getItem(SEASON_KEY) } catch { return null } }
const forced = new URLSearchParams(window.location.search).get('season') ?? stored()
export const season: Season = forced === 'none' ? plain : seasons.find((s) => s.id === forced) ?? seasonFor(new Date())
export const isSnowy = season.id === 'christmas'
