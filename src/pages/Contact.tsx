import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { AtSign, Clock, Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '../components/cards/PageHero'
import { CameraDoodle, Squiggle } from '../components/illustrations'
import BookingForm from '../components/forms/BookingForm'
import Field from '../components/forms/Field'
import Faq from '../components/forms/Faq'
import { business, contactFaqs } from '../data/site'
import { isEmail } from '../utils/validate'
import { addEnquiry } from '../utils/store'

function MessageForm() {
  const preset = (useLocation().state as { message?: string } | null)?.message ?? ''
  const [data, setData] = useState({ name: '', email: '', message: preset })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const set = (k: keyof typeof data) => (v: string) => { setData((d) => ({ ...d, [k]: v })); setSent(false); setErrors((e) => ({ ...e, [k]: '' })) }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found: Record<string, string> = {}
    if (!data.name.trim()) found.name = 'Please tell us your name.'
    if (!isEmail(data.email)) found.email = 'Please add a valid email.'
    if (!data.message.trim()) found.message = 'Write us a line or two.'
    setErrors(found)
    if (Object.keys(found).length) return setSent(false)
    addEnquiry('Message', { Name: data.name, Email: data.email, Message: data.message })
    setSent(true)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <Field label="Your name" name="msg-name" value={data.name} onValue={set('name')} error={errors.name} autoComplete="name" />
      <Field label="Your email" name="msg-email" type="email" value={data.email} onValue={set('email')} error={errors.email} autoComplete="email" />
      <Field label="Message" name="msg-body" value={data.message} onValue={set('message')} error={errors.message} multiline />
      <button className="btn btn-primary justify-self-start">Send message</button>
      <p role="status" className="min-h-6 text-sm font-semibold text-red">{sent && 'Looks good! This is a preview form, so nothing has been sent yet.'}</p>
    </form>
  )
}

const info = () => [
  { icon: Mail, label: 'Email', value: business.email },
  { icon: Phone, label: 'Phone', value: business.phone },
  { icon: AtSign, label: 'Instagram', value: business.instagram },
  { icon: MapPin, label: 'Based in', value: business.area },
  { icon: Clock, label: 'Response', value: business.hours },
]

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact & booking" title={['Say hello,', <em className="text-red">say cheese.</em>]} script="let’s plan something fun"
        copy="Book an experience in four short steps, or drop us a note if you just have a question."
        art={<CameraDoodle className="mx-auto hidden w-full max-w-xs rotate-6 text-red lg:block" />}>
        <a href="#book" className="btn btn-primary">Book an event</a>
        <a href="#message" className="btn btn-outline">Ask a question</a>
      </PageHero>

      <section id="book" className="section scroll-mt-10 bg-pale" aria-labelledby="book-title">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Booking enquiry</p>
            <h2 id="book-title" className="h-lg mt-4">Plan your <em className="text-red">event.</em></h2>
            <Squiggle className="mt-4 w-40 text-red" />
            <p className="lead mt-5">No payment and no commitment. Share the details and the quote is built around them.</p>
          </div>
          <BookingForm />
        </div>
      </section>

      <section id="message" className="section scroll-mt-10 bg-warm" aria-labelledby="msg-title">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 id="msg-title" className="h-lg">Drop a <em className="text-red">note.</em></h2>
            <ul className="mt-10 divide-y divide-rose border-y border-rose">
              {info().map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <span className="neu grid h-11 w-11 shrink-0 place-items-center rounded-full text-red"><Icon size={18} aria-hidden="true" /></span>
                  <div><p className="text-[.65rem] font-extrabold uppercase tracking-widest text-charcoal">{label}</p><p>{value}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <MessageForm />
        </div>
      </section>

      <section className="section bg-blush" aria-labelledby="contact-faq">
        <div className="wrap grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <h2 id="contact-faq" className="h-lg">Before you <em className="text-red">ask.</em></h2>
          <Faq items={contactFaqs} />
        </div>
      </section>
    </>
  )
}
