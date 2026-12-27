import { useEffect, useState } from 'react'
import { Copy, Download, Mail, X } from 'lucide-react'
import { bookingEmail, emailLogos, type BookingEmail } from '../../utils/email'

export default function EmailPreview({ fields, reference, onClose }: { fields: Record<string, string>; reference: string; onClose: () => void }) {
  const [email, setEmail] = useState<BookingEmail>()
  const [note, setNote] = useState('')

  useEffect(() => {
    emailLogos().then((logos) => setEmail(bookingEmail(fields, reference, logos)), () => setNote('Could not load the logo. Close and try again.'))
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [fields, reference, onClose])

  const copy = async () => {
    if (!email) return
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([email.html], { type: 'text/html' }),
        'text/plain': new Blob([email.plain], { type: 'text/plain' }),
      })])
      setNote('Copied. Open a new email, click in the message area and press Ctrl+V.')
    } catch {
      setNote('Your browser blocked copying. Use Download instead.')
    }
  }

  const download = () => {
    if (!email) return
    const url = URL.createObjectURL(new Blob([email.html], { type: 'text/html' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `Kandid-booking-${reference}.html`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/60 p-3" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Booking email" className="flex h-full w-full max-w-2xl flex-col rounded-3xl bg-warm p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 text-sm">
            <p><strong>To:</strong> {email?.to}</p>
            <p><strong>Subject:</strong> {email?.subject}</p>
          </div>
          <button autoFocus className="neu-btn grid h-10 w-10 shrink-0 place-items-center rounded-full" aria-label="Close email preview" onClick={onClose}><X size={16} /></button>
        </div>
        <iframe title="Email preview" sandbox="" srcDoc={email?.html} className="mt-3 min-h-0 flex-1 rounded-2xl border border-muted-rose bg-white" />
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn btn-primary !px-4" onClick={copy}><Copy size={15} />Copy email</button>
          {email && <a className="btn btn-outline !px-4" href={`mailto:${email.to}?subject=${encodeURIComponent(email.subject)}`}><Mail size={15} />Open new email</a>}
          <button className="btn btn-outline !px-4" onClick={download}><Download size={15} />Download</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm font-semibold text-red">{note}</p>
      </div>
    </div>
  )
}
