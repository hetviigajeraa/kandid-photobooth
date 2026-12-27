import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ImageUp, Mail, Trash2 } from 'lucide-react'
import Field from '../components/forms/Field'
import { business, galleryCategories, rupees, type GalleryCategory } from '../data/site'
import { seasons, SEASON_KEY } from '../data/seasons'
import * as store from '../utils/store'
import EmailPreview from '../components/admin/EmailPreview'

const tabs = ['Enquiries', 'Gallery', 'Contacts & season'] as const
const saved = (ok: boolean) => (ok ? 'Saved on this device.' : 'Could not save: browser storage is full or blocked.')
const card = 'rounded-3xl border border-muted-rose bg-white p-5 md:p-6'

const statuses = ['New', 'Replied', 'Booked', 'Closed'] as const
const reference = (e: store.Enquiry) => `KP-${new Date(e.received).getFullYear()}-${e.id.slice(-4)}`
const amount = (e: store.Enquiry) => Number(e.fields['Estimated total']?.replace(/\D/g, '') || 0)
const columns: [string, string][] = [
  ['Phone', 'WhatsApp / phone number'], ['Email', 'Email'], ['Event', 'Event type'], ['Date', 'Event date'],
  ['Venue', 'Venue name & city'], ['Print format', 'Photo print format'], ['Package', 'Package'], ['Total', 'Estimated total'], ['25% retainer', '25% retainer'],
]
const term = 'text-[.65rem] font-extrabold uppercase tracking-widest text-charcoal'

function Enquiries() {
  const [list, setList] = useState(store.getEnquiries)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [mailing, setMailing] = useState<store.Enquiry>()
  const closeMail = useCallback(() => setMailing(undefined), [])
  const update = (next: store.Enquiry[]) => { store.saveEnquiries(next); setList(next) }
  if (!list.length) return <p className={`${card} lead !max-w-none`}>No enquiries yet. Send a test one from the <Link to="/contact#book" className="font-bold text-red underline">booking form</Link>.</p>

  const booked = list.filter((e) => e.status === 'Booked')
  const stats = [
    ['Enquiries', list.length],
    ['New', list.filter((e) => e.status === 'New').length],
    ['Booked', booked.length],
    ['Booked value', rupees(booked.reduce((n, e) => n + amount(e), 0))],
  ]
  const shown = list.filter((e) => (filter === 'All' || e.status === filter) && `${reference(e)} ${Object.values(e.fields).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="grid gap-5">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([k, v]) => <div key={k} className={card}><dt className={term}>{k}</dt><dd className="mt-2 font-display text-3xl">{v}</dd></div>)}
      </dl>
      <div className="flex flex-wrap items-center gap-3">
        <input type="search" className="field !w-full !py-2.5 text-sm sm:!w-72" aria-label="Search enquiries" placeholder="Search name, phone, venue or ID" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {['All', ...statuses].map((s) => <button key={s} className="neu-btn rounded-full px-4 py-2 text-xs font-bold" aria-pressed={filter === s} onClick={() => setFilter(s)}>{s}</button>)}
        </div>
      </div>
      {mailing && <EmailPreview fields={mailing.fields} reference={reference(mailing)} onClose={closeMail} />}
      {!shown.length && <p className={card}>No enquiries match.</p>}
      <ul className="grid gap-4">
        {shown.map((e) => (
          <li key={e.id} className={card}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className={term}>{reference(e)} · {e.kind} · {new Date(e.received).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                <h3 className="mt-1 text-xl">{e.fields.Name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <select aria-label={`Status for ${e.fields.Name}`} className="field !w-auto !py-2 text-sm" value={e.status} onChange={(ev) => update(list.map((x) => (x.id === e.id ? { ...x, status: ev.target.value as store.Enquiry['status'] } : x)))}>
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button className="neu-btn grid h-10 w-10 place-items-center rounded-full" aria-label={`Delete enquiry from ${e.fields.Name}`} onClick={() => window.confirm(`Delete the enquiry from ${e.fields.Name}? This cannot be undone.`) && update(list.filter((x) => x.id !== e.id))}><Trash2 size={16} /></button>
              </div>
            </div>
            <dl className="mt-4 grid gap-3 border-t border-rose pt-4 text-sm sm:grid-cols-3">
              {(e.kind === 'Booking' ? columns : Object.keys(e.fields).filter((k) => k !== 'Name').map((k): [string, string] => [k, k])).map(([label, key]) => (
                <div key={key}><dt className={term}>{label}</dt><dd className="break-words">{e.fields[key] || '—'}</dd></div>
              ))}
            </dl>
            {e.kind === 'Booking' && e.status === 'Booked' && (
              <button className="btn btn-primary mt-4 !px-4" onClick={() => setMailing(e)}><Mail size={15} />Booking email</button>
            )}
            {e.kind === 'Booking' && (
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-bold text-red">More details</summary>
                <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                  {Object.entries(e.fields).filter(([k, v]) => v && k !== 'Name' && !columns.some(([, key]) => key === k)).map(([k, v]) => <div key={k}><dt className={term}>{k}</dt><dd className="break-words">{v}</dd></div>)}
                </dl>
              </details>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
function GalleryAdmin() {
  const [list, setList] = useState(store.getUploads)
  const [category, setCategory] = useState<GalleryCategory>('Weddings')
  const [hide, setHide] = useState(store.getHideSamples)
  const [note, setNote] = useState('')

  const add = async (files: FileList | null) => {
    if (!files?.length) return
    setNote('Adding…')
    let next = store.getUploads()
    for (const [i, file] of Array.from(files).entries()) {
      try {
        const item = { id: `u${Date.now()}-${i}`, title: file.name.replace(/\.\w+$/, ''), category, data: await store.compress(file) }
        if (!store.saveUploads([item, ...next])) { setNote('Browser storage is full. Remove some photos first.'); break }
        next = [item, ...next]
        setNote('Photos added to the gallery.')
      } catch {
        setNote(`${file.name} could not be read as an image.`)
      }
    }
    setList(next)
  }

  return (
    <div className="grid gap-5">
      <div className={`${card} flex flex-wrap items-end gap-4`}>
        <div className="w-56"><Field label="Category" name="upload-category" value={category} onValue={(v) => v && setCategory(v as GalleryCategory)} options={galleryCategories} /></div>
        <label className="btn btn-primary cursor-pointer focus-within:outline-2">
          <ImageUp size={16} aria-hidden="true" />Upload photos
          <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { add(e.target.files); e.target.value = '' }} />
        </label>
        <label className="flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" className="h-4 w-4 accent-red" checked={hide} onChange={(e) => { store.setHideSamples(e.target.checked); setHide(e.target.checked) }} />
          Hide the sample photos
        </label>
        <p role="status" className="w-full text-sm font-semibold text-red">{note}</p>
      </div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {list.map((u) => (
          <li key={u.id} className="overflow-hidden rounded-2xl bg-white">
            <img src={u.data} alt={u.title} className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-3 text-xs">
              <span className="truncate"><strong>{u.category}</strong> · {u.title}</span>
              <button aria-label={`Remove ${u.title}`} className="p-2 text-red" onClick={() => { if (!window.confirm(`Remove "${u.title}" from the gallery?`)) return; const next = list.filter((x) => x.id !== u.id); store.saveUploads(next); setList(next) }}><Trash2 size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const contactLabels = { email: 'Email', phone: 'Phone', instagram: 'Instagram', area: 'Based in', hours: 'Response time' } as const

function Settings() {
  const [data, setData] = useState({ ...business })
  const [note, setNote] = useState('')
  const [choice, setChoice] = useState(() => { try { return localStorage.getItem(SEASON_KEY) ?? 'auto' } catch { return 'auto' } })

  const pick = (v: string) => {
    setChoice(v)
    try {
      if (v === 'auto') localStorage.removeItem(SEASON_KEY)
      else localStorage.setItem(SEASON_KEY, v)
      window.location.assign('/admin?tab=settings')
    } catch { /* storage unavailable */ }
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <form onSubmit={(e) => { e.preventDefault(); setNote(saved(store.saveBusiness(data))) }} className={`${card} grid gap-4`}>
        <h3 className="text-xl">Contact details</h3>
        {(Object.keys(contactLabels) as (keyof typeof contactLabels)[]).map((k) => <Field key={k} label={contactLabels[k]} name={`biz-${k}`} value={data[k]} onValue={(v) => setData((d) => ({ ...d, [k]: v }))} />)}
        <div className="flex items-center gap-3"><button className="btn btn-primary">Save</button><p role="status" className="text-sm font-semibold text-red">{note}</p></div>
      </form>
      <fieldset className={card}>
        <legend className="sr-only">Seasonal theme</legend>
        <h3 className="text-xl">Seasonal theme</h3>
        <p className="mt-1 text-sm text-charcoal">Automatic follows the date. Choosing one reloads the page.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {['auto', ...seasons.map((s) => s.id), 'none'].map((id) => (
            <button key={id} type="button" className="neu-btn rounded-full px-4 py-2.5 text-xs font-bold capitalize" aria-pressed={choice === id} onClick={() => pick(id)}>
              {id === 'auto' ? 'Automatic' : id === 'none' ? 'No theme' : id === 'newyear' ? 'New Year' : id}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

export default function Admin() {
  const [tab, setTab] = useState<(typeof tabs)[number]>(() => (window.location.search.includes('tab=settings') ? 'Contacts & season' : 'Enquiries'))
  return (
    <div className="min-h-screen bg-pale pb-24 pt-32">
      <div className="wrap">
        <p className="eyebrow">Admin</p>
        <h1 className="h-lg mt-3">Behind the <em className="text-red">counter.</em></h1>
        <p className="mt-5 rounded-2xl border border-red bg-white p-4 text-sm"><strong>Preview only.</strong> There is no login, and everything is saved in this browser alone. Visitors’ enquiries won’t reach you, and your changes aren’t visible to anyone else.</p>
        <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Admin sections">
          {tabs.map((t) => <button key={t} className="neu-btn rounded-full px-5 py-2.5 text-xs font-bold" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}
        </div>
        <div className="mt-8">
          {tab === 'Enquiries' && <Enquiries />}
          {tab === 'Gallery' && <GalleryAdmin />}
          {tab === 'Contacts & season' && <Settings />}
        </div>
      </div>
    </div>
  )
}
