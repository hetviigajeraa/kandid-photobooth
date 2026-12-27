/**
 * Preview "database" for the admin page: everything lives in this browser's localStorage.
 * Swap these functions for real API calls (e.g. Supabase) to make the admin live.
 */
import { business, gallery, type GalleryCategory, type GalleryItem } from '../data/site'
import { photos, type PhotoKey } from '../data/images'

export interface Enquiry { id: string; kind: 'Booking' | 'Message'; received: string; status: 'New' | 'Replied' | 'Booked' | 'Closed'; fields: Record<string, string> }
export interface Upload { id: string; title: string; category: GalleryCategory; data: string }
export type Business = typeof business

const KEYS = { enquiries: 'kandid-enquiries', uploads: 'kandid-uploads', business: 'kandid-business', hideSamples: 'kandid-hide-samples' }

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/** Returns false when the browser refuses to store (full or blocked). */
function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

const samples: GalleryItem[] = [...gallery]

/** Copies saved edits onto the site's data so every page shows them. */
export function applyOverrides() {
  Object.assign(business, read<Partial<Business>>(KEYS.business, {}))
  const uploads = read<Upload[]>(KEYS.uploads, [])
  const mine: GalleryItem[] = uploads.map((u) => {
    ;(photos as Record<string, { id: string; alt: string }>)[u.id] = { id: u.data, alt: u.title }
    return { id: u.id, title: u.title, category: u.category, photo: u.id as PhotoKey, ratio: 1 }
  })
  gallery.splice(0, gallery.length, ...mine, ...(read(KEYS.hideSamples, false) ? [] : samples))
}

export const getEnquiries = () => read<Enquiry[]>(KEYS.enquiries, [])
export const saveEnquiries = (list: Enquiry[]) => write(KEYS.enquiries, list)
export const addEnquiry = (kind: Enquiry['kind'], fields: Record<string, string>) =>
  saveEnquiries([{ id: `e${Date.now()}`, kind, received: new Date().toISOString(), status: 'New', fields }, ...getEnquiries()])

export const getUploads = () => read<Upload[]>(KEYS.uploads, [])
export const saveUploads = (list: Upload[]) => { const ok = write(KEYS.uploads, list); applyOverrides(); return ok }
export const getHideSamples = () => read(KEYS.hideSamples, false)
export const setHideSamples = (v: boolean) => { write(KEYS.hideSamples, v); applyOverrides() }

export const saveBusiness = (b: Business) => { const ok = write(KEYS.business, b); applyOverrides(); return ok }

/** Shrinks an uploaded picture so it fits in browser storage. */
export async function compress(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 1100 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', 0.78)
}

applyOverrides()
