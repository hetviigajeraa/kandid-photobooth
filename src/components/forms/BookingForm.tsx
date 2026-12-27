import { useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, MessageCircle, Minus, Plus } from 'lucide-react'
import Field from './Field'
import { Bow, Sparkle } from '../illustrations'
import { bookingEventTypes, eventTypes, extras, packages, printFormats, rupees, startTimes, terms, whatsapp } from '../../data/site'
import { isEmail, isPhone, today } from '../../utils/validate'
import { addEnquiry } from '../../utils/store'

const empty = { name: '', email: '', phone: '', eventType: '', format: '', couple: '', organisation: '', date: '', time: '', location: '', guests: '', pack: '', notes: '' }
type Data = typeof empty
type Key = keyof Data

const stepNames = ['Your event', 'Package', 'About you', 'Review']
const optionalKeys: Key[] = ['couple', 'organisation', 'guests', 'notes']
const labels: Record<Key, string> = {
  name: 'Full name', email: 'Email', phone: 'WhatsApp / phone number', eventType: 'Event type', format: 'Photo print format', couple: 'Couple’s names', organisation: 'College / company name',
  date: 'Event date', time: 'Preferred start time', location: 'Venue name & city', guests: 'Expected guest count', pack: 'Package', notes: 'Additional requirements',
}
const presets: Record<string, string> = { weddings: bookingEventTypes[0], college: bookingEventTypes[1], corporate: bookingEventTypes[2], clubs: bookingEventTypes[3], birthdays: bookingEventTypes[4], private: bookingEventTypes[6] }
const packLabel = (id: string) => { const p = packages.find((x) => x.id === id); return p ? `${p.name} (${rupees(p.price)})` : '' }

export default function BookingForm() {
  const [params] = useSearchParams()
  const [data, setData] = useState<Data>(() => {
    const event = eventTypes.find((e) => e.id === params.get('event'))
    return { ...empty, eventType: event ? presets[event.id] : '', pack: packLabel(params.get('package') ?? '') }
  })
  const [chosen, setChosen] = useState<string[]>([])
  const [hours, setHours] = useState(1)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({})
  const [done, setDone] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const showCouple = data.eventType.startsWith('Wedding') || data.eventType === 'Anniversary'
  const showOrg = /College|Corporate/.test(data.eventType)

  const stepKeys: Key[][] = [
    ['eventType', ...(showCouple ? ['couple' as const] : []), ...(showOrg ? ['organisation' as const] : []), 'date', 'time', 'location', 'guests'],
    ['pack', 'format', 'notes'],
    ['name', 'email', 'phone'],
  ]

  const pack = packages.find((p) => packLabel(p.id) === data.pack)
  const lines = [
    ...(pack ? [{ label: `${pack.name} (${terms.hours} hrs)`, price: pack.price }] : []),
    ...extras.filter((x) => chosen.includes(x.id)).map((x) => x.id === 'hour' ? { label: `${x.name} × ${hours}`, price: x.price * hours } : { label: x.name, price: x.price }),
  ]
  const total = lines.reduce((n, l) => n + l.price, 0)
  const retainer = Math.round(total * terms.retainer)

  const check = (k: Key): string => {
    const v = data[k].trim()
    if (!v) return optionalKeys.includes(k) ? '' : `Please add your ${labels[k].toLowerCase()}.`
    if (k === 'email' && !isEmail(v)) return 'That email doesn’t look right.'
    if (k === 'phone' && !isPhone(v)) return 'Enter a phone number with 7 to 15 digits.'
    if (k === 'date' && v < today()) return 'Choose today or a future date.'
    if (k === 'guests' && !(Number.isInteger(Number(v)) && Number(v) > 0)) return 'Enter a whole number of guests.'
    return ''
  }

  const field = (k: Key, extra: Partial<Parameters<typeof Field>[0]> = {}) => (
    <Field label={labels[k]} name={k} value={data[k]} error={errors[k]} optional={optionalKeys.includes(k)}
      onValue={(v) => { setData((d) => ({ ...d, [k]: v })); setErrors((e) => ({ ...e, [k]: '' })) }} {...extra} />
  )

  const move = (to: number) => {
    setStep(to)
    setErrors({})
    form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  const summary = () => Object.fromEntries([
    ...stepKeys.flat().map((k) => [k === 'name' ? 'Name' : labels[k], data[k]]),
    ['Add-ons', lines.slice(1).map((l) => l.label).join(', ')],
    ['Estimated total', rupees(total)],
    ['25% retainer', rupees(retainer)],
  ]) as Record<string, string>

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      const found = Object.fromEntries(stepKeys[step].map((k) => [k, check(k)]).filter(([, m]) => m))
      if (Object.keys(found).length) {
        setErrors(found)
        form.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus()
        return
      }
      return move(step + 1)
    }
    addEnquiry('Booking', summary())
    setDone(true)
  }

  if (done) {
    const message = `Hi Kandid Photobooth! I'd like to check availability.\n${Object.entries(summary()).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}`
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative rounded-[2rem] bg-white p-10 text-center md:p-16" role="status">
        <Bow className="mx-auto w-36 text-red" />
        <Sparkle className="absolute left-8 top-8 h-6 w-6 text-red" />
        <p className="script mt-6">almost there, {data.name.split(' ')[0]}</p>
        <h3 className="h-md mt-3">Send it to us on WhatsApp.</h3>
        <p className="lead mx-auto mt-4"><strong>Nothing has been sent yet.</strong> Tap below to open WhatsApp with your details filled in, then press send. We confirm availability within 24 hours.</p>
        <a href={whatsapp(message)} target="_blank" rel="noreferrer" className="btn btn-primary mt-8"><MessageCircle size={16} />Send on WhatsApp</a>
        <button className="btn btn-outline ml-0 mt-3 sm:ml-3" onClick={() => { setData(empty); setChosen([]); setStep(0); setDone(false) }}>Start another enquiry</button>
      </motion.div>
    )
  }

  const quote = (
    <div className="rounded-2xl bg-red p-5 text-warm md:col-span-2" aria-live="polite">
      <h4 className="text-xl">Your quote</h4>
      {lines.length === 0 ? <p className="mt-2 text-sm">Choose a package to see the estimate.</p> : (
        <>
          <ul className="mt-3 grid gap-1 text-sm">{lines.map((l) => <li key={l.label} className="flex justify-between gap-4"><span>{l.label}</span><span>{rupees(l.price)}</span></li>)}</ul>
          <p className="mt-3 flex justify-between border-t border-warm/30 pt-3 font-bold"><span>Estimated total</span><span>{rupees(total)}</span></p>
          <p className="mt-1 flex justify-between text-sm"><span>25% retainer to lock the date</span><span>{rupees(retainer)}</span></p>
          <p className="mt-3 text-xs text-warm/80">No payment is taken here. Travel outside city limits may apply.</p>
        </>
      )}
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-40px_rgb(110_30_45/.5)] md:p-10">
      <ol className="grid grid-cols-4 gap-2" aria-label="Progress">
        {stepNames.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined}>
            <div className="h-1.5 overflow-hidden rounded-full bg-pale"><motion.div className="h-full origin-left bg-red" initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} /></div>
            <p className={`mt-2 text-[.65rem] font-extrabold uppercase tracking-wider md:text-xs ${i <= step ? 'text-red' : 'text-charcoal'}`}>{i < step && <Check size={12} className="mr-1 inline" />}{s}</p>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.fieldset key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className="mt-9 min-w-0">
          <legend className="font-display text-3xl">{['Tell us about the day.', 'Choose your layout package.', 'Who are we talking to?', 'Look right?'][step]}</legend>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {step === 0 && <>
              {field('eventType', { options: bookingEventTypes })}
              {showCouple && field('couple')}
              {showOrg && field('organisation', { autoComplete: 'organization' })}
              {field('date', { type: 'date', min: today() })}
              {field('time', { options: startTimes })}
              {field('location', { placeholder: 'Venue and city' })}
              {field('guests', { type: 'number', min: 1, inputMode: 'numeric' })}
              <p className="rounded-2xl bg-pale p-4 text-sm md:col-span-2">We don’t provide physical backdrops. Please arrange a backdrop or selfie point at your venue.</p>
            </>}
            {step === 1 && <>
              {field('pack', { options: packages.map((p) => packLabel(p.id)) })}
              {field('format', { options: printFormats })}
              <div className="md:col-span-2">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-widest">Optional enhancements</p>
                <div className="flex flex-wrap items-center gap-3">
                  {extras.map((x) => (
                    <button key={x.id} type="button" className="neu-btn rounded-full px-4 py-2.5 text-xs font-bold" aria-pressed={chosen.includes(x.id)}
                      onClick={() => setChosen((c) => c.includes(x.id) ? c.filter((v) => v !== x.id) : [...c, x.id])}>
                      {x.name} +{rupees(x.price)}{x.id === 'hour' && '/hr'}
                    </button>
                  ))}
                  {chosen.includes('hour') && (
                    <span className="flex items-center gap-2 text-sm font-bold">
                      <button type="button" className="neu-btn grid h-9 w-9 place-items-center rounded-full" aria-label="Fewer extra hours" disabled={hours <= 1} onClick={() => setHours(hours - 1)}><Minus size={14} /></button>
                      {hours} hr
                      <button type="button" className="neu-btn grid h-9 w-9 place-items-center rounded-full" aria-label="More extra hours" disabled={hours >= terms.maxExtraHours} onClick={() => setHours(hours + 1)}><Plus size={14} /></button>
                    </span>
                  )}
                </div>
              </div>
              <div className="md:col-span-2">{field('notes', { multiline: true })}</div>
              {quote}
            </>}
            {step === 2 && <>
              <div className="md:col-span-2">{field('name', { autoComplete: 'name' })}</div>
              {field('email', { type: 'email', autoComplete: 'email' })}
              {field('phone', { type: 'tel', autoComplete: 'tel' })}
            </>}
            {step === 3 && <>
              {stepKeys.map((keys, i) => (
                <section key={i} className="rounded-2xl bg-pale p-5 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl">{stepNames[i]}</h4>
                    <button type="button" className="text-sm font-bold text-red underline underline-offset-4" onClick={() => move(i)}>Edit<span className="sr-only"> {stepNames[i]}</span></button>
                  </div>
                  <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                    {keys.map((k) => <div key={k}><dt className="text-[.65rem] font-extrabold uppercase tracking-widest text-charcoal">{labels[k]}</dt><dd className="break-words">{data[k] || 'None'}</dd></div>)}
                  </dl>
                </section>
              ))}
              {quote}
            </>}
          </div>
        </motion.fieldset>
      </AnimatePresence>

      <div className="mt-8 flex justify-between gap-3">
        {step > 0 ? <button type="button" className="btn btn-outline" onClick={() => move(step - 1)}><ArrowLeft size={15} />Back</button> : <span />}
        <button type="submit" className="btn btn-primary">{step === 3 ? 'Reserve my date' : 'Continue'}<ArrowRight size={15} /></button>
      </div>
    </form>
  )
}
