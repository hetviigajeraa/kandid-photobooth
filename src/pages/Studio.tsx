import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Camera, CameraOff, Download, ImageUp, RotateCcw, Sparkles, Square, Timer, Video } from 'lucide-react'
import { useCamera } from '../components/photobooth/useCamera'
import { corners, filters, fonts, frames, grabFrame, layouts, loadStripFonts, renderStrip, textures, toPdf, touches, type FilterId, type StripOptions } from '../components/photobooth/strip'
import { Sparkle } from '../components/illustrations'
import { src, type PhotoKey } from '../data/images'
import { isSnowy } from '../data/seasons'

const demoPoses: PhotoKey[] = ['faceLaugh', 'faceHat', 'faceBlush', 'faceBeanie']

type Raw = { el: HTMLCanvasElement | HTMLImageElement; mirror: boolean }

const loadImage = (url: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = url
})

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function Panel({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <section className="neu rounded-3xl p-5">
      <h2 className="mb-4 flex items-baseline gap-3 text-xl"><span className="font-sans text-xs font-extrabold text-red">{step}</span>{title}</h2>
      {children}
    </section>
  )
}

function Choice<T extends string>({ label, options, value, onPick }: { label: string; options: readonly T[]; value: T; onPick: (v: T) => void }) {
  return (
    <div className="mt-4 first:mt-0" role="group" aria-label={label}>
      <p className="mb-2 text-xs font-bold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => <button key={o} className="neu-btn rounded-full px-3 py-2 text-xs font-bold" aria-pressed={value === o} onClick={() => onPick(o)}>{o}</button>)}
      </div>
    </div>
  )
}

export default function Studio() {
  const { videoRef, state, start, stop } = useCamera()
  const [layoutId, setLayoutId] = useState('A')
  const layout = layouts.find((l) => l.id === layoutId)!
  const count = layout.slots
  const [seconds, setSeconds] = useState(3)
  const [filter, setFilter] = useState<FilterId>('vintage')
  const [style, setStyle] = useState<Pick<StripOptions, 'frame' | 'custom' | 'texture' | 'corner' | 'font' | 'touch'>>({ frame: isSnowy ? 'red' : 'cream', custom: '#f9cfd9', texture: isSnowy ? 'Snow' : 'Clean', corner: 'Sharp', font: 'Script', touch: 'None' })
  const set = (patch: Partial<typeof style>) => setStyle((s) => ({ ...s, ...patch }))
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState(() => `MUMBAI • ${new Date().getFullYear()}`)
  const [raws, setRaws] = useState<(Raw | null)[]>([null, null, null, null])
  const [tick, setTick] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [flash, setFlash] = useState(0)
  const [status, setStatus] = useState('')
  const preview = useRef<HTMLCanvasElement>(null)
  const run = useRef(0)
  const fileInput = useRef<HTMLInputElement>(null)

  const taken = raws.slice(0, count).filter(Boolean).length
  const complete = taken === count
  const live = state === 'live'

  // Filters are re-applied from the untouched captures, so changing filter after shooting works.
  const cache = useRef(new Map<Raw, Partial<Record<FilterId, HTMLCanvasElement>>>())
  const filtered = (raw: Raw | null) => {
    if (!raw) return null
    const entry = cache.current.get(raw) ?? {}
    cache.current.set(raw, entry)
    const w = raw.el instanceof HTMLImageElement ? raw.el.naturalWidth : raw.el.width
    const h = raw.el instanceof HTMLImageElement ? raw.el.naturalHeight : raw.el.height
    return (entry[filter] ??= grabFrame(raw.el, w, h, filter, raw.mirror))
  }

  useEffect(() => {
    let cancelled = false
    const draw = () => {
      if (cancelled || !preview.current) return
      renderStrip(preview.current, { layout, shots: raws.slice(0, count).map(filtered), title, subtitle, ...style })
    }
    draw()
    loadStripFonts().then(draw)
    return () => { cancelled = true }
  })

  const cancel = () => { run.current++; setTick(null); setBusy(false) }
  useEffect(() => () => { run.current++ }, [])

  const countdown = async (id: number) => {
    for (let n = seconds; n > 0; n--) {
      setTick(n)
      await wait(1000)
      if (id !== run.current) return false
    }
    setTick(null)
    return true
  }

  const capture = async (indexes: number[]) => {
    const video = videoRef.current
    if (!video || !live) return
    const id = ++run.current
    setBusy(true)
    for (const i of indexes) {
      setStatus(`Get ready for photo ${i + 1} of ${count}`)
      if (!(await countdown(id)) || !video.videoWidth) break
      const el = document.createElement('canvas')
      el.width = video.videoWidth
      el.height = video.videoHeight
      el.getContext('2d')!.drawImage(video, 0, 0)
      setFlash((f) => f + 1)
      setRaws((r) => r.map((x, j) => (j === i ? { el, mirror: true } : x)))
      setStatus(`Photo ${i + 1} captured`)
      await wait(700)
      if (id !== run.current) return
    }
    if (id === run.current) { setBusy(false); setTick(null) }
  }

  const shoot = () => {
    const all = Array.from({ length: count }, (_, i) => i)
    const empty = all.filter((i) => !raws[i])
    if (!empty.length) setRaws([null, null, null, null])
    capture(empty.length ? empty : all)
  }

  const loadDemo = async () => {
    cancel()
    setStatus('Loading demo photos')
    try {
      const imgs = await Promise.all(demoPoses.map((k) => loadImage(src(k, 1200, 4 / 3))))
      setRaws(imgs.map((el) => ({ el, mirror: false })))
      setStatus('Demo strip ready. Try the filters and customisation.')
    } catch {
      setStatus('Demo photos could not load. Check your connection, or upload your own.')
    }
  }

  const upload = async (files: FileList | null) => {
    if (!files?.length) return
    cancel()
    const urls = Array.from(files).slice(0, count).map((f) => URL.createObjectURL(f))
    try {
      const imgs = await Promise.all(urls.map(loadImage))
      setRaws((prev) => {
        const next = [...prev]
        let slot = 0
        for (const el of imgs) {
          const free = next.findIndex((x, i) => !x && i < count)
          next[free >= 0 ? free : slot++ % count] = { el, mirror: false }
        }
        return next
      })
      setStatus('Photos added')
    } catch {
      setStatus('That file could not be read as an image.')
    } finally {
      urls.forEach((u) => URL.revokeObjectURL(u))
    }
  }

  const save = (blob: Blob | null, ext: string) => {
    if (!blob) return setStatus('Export failed, please try again.')
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Kandid-Photobooth-${layout.id}.${ext}`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
    setStatus(`Your ${ext.toUpperCase()} has been downloaded`)
  }
  const downloadJpg = () => preview.current?.toBlob((b) => save(b, 'jpg'), 'image/jpeg', 0.95)
  const downloadPdf = () => preview.current && save(toPdf(preview.current), 'pdf')
  const filterCss = filters.find((f) => f.id === filter)!.css

  return (
    <div className="bg-blush pb-24 pt-28 md:pt-32">
      <div className="wrap">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The digital studio</p>
            <h1 className="mt-2 text-[clamp(2.1rem,4vw,3.25rem)]">Step behind <em className="text-red">the curtain.</em></h1>
          </div>
          <p className="lead !max-w-sm !text-sm">Start your camera, pose for the countdown, then make it yours. No account, and your photos never leave this device.</p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[17rem_minmax(0,1fr)_19rem]">
          {/* camera */}
          <div className="neu rounded-[2.2rem] p-4 md:p-6 lg:col-start-1 xl:col-start-2 xl:row-start-1">
            <div className="neu-inset mx-auto rounded-3xl p-3 lg:max-w-[max(22rem,calc((100svh_-_24rem)*1.333))]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
                <video ref={videoRef} playsInline muted className={`h-full w-full -scale-x-100 object-cover ${filterCss} ${live ? '' : 'invisible'}`} aria-label="Live camera preview" />
                {!live && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center text-warm">
                    {state === 'denied' || state === 'unavailable' ? <CameraOff size={34} aria-hidden="true" /> : <Camera size={34} aria-hidden="true" />}
                    <p className="font-display text-xl md:text-2xl">
                      {state === 'requesting' ? 'Waiting for camera permission…' : state === 'denied' ? 'Camera access was blocked' : state === 'unavailable' ? 'No camera available' : 'The booth is ready when you are'}
                    </p>
                    <p className="max-w-sm text-xs text-warm/75 md:text-sm">
                      {state === 'denied' ? 'Allow the camera in your browser’s address bar and try again, or carry on with demo or uploaded photos.' : state === 'unavailable' ? 'You can still build a strip with demo photos or your own pictures.' : 'Your browser will ask for permission first.'}
                    </p>
                    {state !== 'requesting' && (
                      <div className="mt-1 flex flex-wrap justify-center gap-2">
                        <button className="btn btn-cream !min-h-10 !px-4" onClick={start}><Video size={15} />{state === 'idle' ? 'Start camera' : 'Try again'}</button>
                        {(state === 'denied' || state === 'unavailable') && <button className="btn btn-cream !min-h-10 !px-4" onClick={loadDemo}>Use demo</button>}
                      </div>
                    )}
                  </div>
                )}
                {tick !== null && (
                  <motion.span key={`tick-${tick}`} initial={{ scale: 1.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0 grid place-items-center font-display text-[7rem] text-white drop-shadow-lg" aria-hidden="true">{tick}</motion.span>
                )}
                {flash > 0 && <motion.div key={`flash-${flash}`} className="pointer-events-none absolute inset-0 bg-white" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.45 }} />}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <button className="neu-btn justify-self-start rounded-full px-4 py-3 text-xs font-bold" onClick={() => { cancel(); if (live) stop(); else start() }}>
                {live ? 'Stop camera' : 'Start camera'}
              </button>
              <button className="neu-btn grid h-24 w-24 place-items-center rounded-full" disabled={!live} onClick={busy ? cancel : shoot} aria-label={busy ? 'Cancel capture' : `Take ${count} photos`}>
                <span className="grid h-[4.2rem] w-[4.2rem] place-items-center rounded-full bg-red text-warm shadow-[inset_0_3px_8px_rgb(255_255_255/.3),inset_0_-5px_10px_rgb(0_0_0/.3)]">
                  {busy ? <Square size={22} fill="currentColor" /> : <Camera size={26} />}
                </span>
              </button>
              <button className="neu-btn justify-self-end rounded-full px-4 py-3 text-xs font-bold" onClick={() => { cancel(); setRaws([null, null, null, null]) }}>
                <RotateCcw size={13} className="mr-1.5 inline" />Reset
              </button>
            </div>
            <p className="mt-4 min-h-5 text-center text-sm font-semibold text-red" role="status">{status || (live ? 'Press the shutter to start the sequence' : 'Start the camera to enable the shutter')}</p>

            {taken > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {raws.slice(0, count).map((r, i) => r && (
                  <button key={i} className="neu-btn rounded-full px-3 py-1.5 text-xs font-bold" disabled={!live || busy} onClick={() => capture([i])}>Retake {i + 1}</button>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap justify-center gap-3 border-t border-muted-rose pt-5">
              <button className="neu-btn rounded-full px-4 py-2.5 text-xs font-bold" onClick={loadDemo}><Sparkles size={14} className="mr-2 inline" />Try demo photos</button>
              <button className="neu-btn rounded-full px-4 py-2.5 text-xs font-bold" onClick={() => fileInput.current?.click()}><ImageUp size={14} className="mr-2 inline" />Upload photos</button>
              <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={(e) => { upload(e.target.files); e.target.value = '' }} />
            </div>
          </div>

          {/* result */}
          <aside className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:col-start-3" aria-label="Photostrip preview">
            <div className="neu-inset relative rounded-3xl p-6">
              <p className="eyebrow mb-4 text-center">{layout.size} print · {taken}/{count}</p>
              <motion.div key={complete ? 'done' : 'draft'} initial={complete ? { clipPath: 'inset(0 0 100% 0)', filter: 'brightness(1.6) sepia(1)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)', filter: 'brightness(1) sepia(0)' }} transition={{ duration: 2, ease: 'easeOut' }}>
                <canvas ref={preview} className="mx-auto block max-h-[60svh] w-auto max-w-full shadow-2xl" role="img" aria-label={`Photostrip preview with ${taken} of ${count} photos`} />
              </motion.div>
              <Sparkle className="absolute right-4 top-4 h-5 w-5 text-red" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="btn btn-primary !px-3" onClick={downloadJpg} disabled={!complete || busy}><Download size={16} />JPG</button>
              <button className="btn btn-outline !px-3" onClick={downloadPdf} disabled={!complete || busy}><Download size={16} />Print PDF</button>
            </div>
            {!complete && <p className="mt-2 text-center text-xs text-charcoal">Fill all {count} frames to download.</p>}
          </aside>

          {/* settings */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-start-1 xl:row-start-1 xl:grid-cols-1">
            <Panel step="01" title="Layout">
              <label className="text-xs font-bold">Print size & pose layout
                <select className="field mt-1 !py-2.5" value={layoutId} disabled={busy} onChange={(e) => setLayoutId(e.target.value)}>
                  {layouts.map((l) => <option key={l.id} value={l.id}>{l.size} · Layout {l.id} · {l.name}</option>)}
                </select>
              </label>
              <div className="mt-4 flex items-center gap-2" role="group" aria-label="Countdown length">
                <Timer size={16} className="text-red" aria-hidden="true" />
                {[3, 5, 10].map((s) => <button key={s} className="neu-btn flex-1 rounded-full py-2 text-xs font-bold" aria-pressed={seconds === s} disabled={busy} onClick={() => setSeconds(s)}>{s}s</button>)}
              </div>
            </Panel>
            <Panel step="02" title="Look & filter">
              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Filter">
                {filters.map((f) => <button key={f.id} className="neu-btn rounded-full px-2 py-2.5 text-xs font-bold" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>)}
              </div>
            </Panel>
            <Panel step="03" title="Frame & paper">
              <div className="flex flex-wrap gap-3" role="group" aria-label="Frame colour">
                {frames.map((b) => (
                  <button key={b.id} className="neu-btn grid h-10 w-10 place-items-center rounded-full" aria-pressed={style.frame === b.id} aria-label={b.label} title={b.label} onClick={() => set({ frame: b.id })}>
                    <span className="h-6 w-6 rounded-full border border-ink/20" style={{ background: b.base }} />
                  </button>
                ))}
                <label className="flex items-center gap-2 text-xs font-bold">Custom<input type="color" className="h-10 w-10 cursor-pointer rounded-full" value={style.custom} onChange={(e) => set({ custom: e.target.value, frame: 'custom' })} /></label>
              </div>
              <Choice label="Paper texture" options={textures.filter((t) => isSnowy || t !== 'Snow')} value={style.texture} onPick={(texture) => set({ texture })} />
              <Choice label="Photo corners" options={corners} value={style.corner} onPick={(corner) => set({ corner })} />
              <Choice label="Finishing touch" options={touches} value={style.touch} onPick={(touch) => set({ touch })} />
            </Panel>
            <Panel step="04" title="Your words">
              <Choice label="Caption font" options={fonts.map((f) => f.id)} value={style.font} onPick={(font) => set({ font })} />
              <div className="mt-4 grid gap-3 text-xs font-bold">
                <label>Title / couple / event<input className="field mt-1 !py-2.5 font-normal" value={title} maxLength={32} placeholder="Kandid Photobooth" onChange={(e) => setTitle(e.target.value)} /></label>
                <label>Date / subtitle<input className="field mt-1 !py-2.5 font-normal" value={subtitle} maxLength={40} onChange={(e) => setSubtitle(e.target.value)} /></label>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  )
}
