import { Plus } from 'lucide-react'

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-muted-rose">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-muted-rose">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl [&::-webkit-details-marker]:hidden">
            {f.q}<Plus className="shrink-0 text-red transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="lead pb-6">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
