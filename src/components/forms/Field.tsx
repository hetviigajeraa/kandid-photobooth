import type { InputHTMLAttributes } from 'react'

type Props = {
  label: string
  name: string
  value: string
  onValue: (v: string) => void
  error?: string
  options?: readonly string[]
  multiline?: boolean
  optional?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'name' | 'onChange'>

export default function Field({ label, name, value, onValue, error, options, multiline, optional, ...rest }: Props) {
  const id = `f-${name}`
  const shared = { id, name, value, className: 'field mt-1.5', 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-error` : undefined, required: !optional }
  return (
    <div>
      <label htmlFor={id} className="text-xs font-extrabold uppercase tracking-widest">{label}{optional && <span className="font-medium normal-case tracking-normal text-charcoal"> (optional)</span>}</label>
      {options ? (
        <select {...shared} onChange={(e) => onValue(e.target.value)}>
          <option value="">Choose one</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : multiline ? (
        <textarea {...shared} rows={4} onChange={(e) => onValue(e.target.value)} />
      ) : (
        <input {...rest} {...shared} onChange={(e) => onValue(e.target.value)} />
      )}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-red">{error}</p>}
    </div>
  )
}
