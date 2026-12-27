import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Magnetic } from '../animations'

export default function CTA({ to, children, variant = 'primary', className = '' }: { to: string; children: ReactNode; variant?: 'primary' | 'outline' | 'cream'; className?: string }) {
  return (
    <Magnetic className={className}>
      <Link to={to} className={`btn btn-${variant} group w-full`}>
        {children}
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </Magnetic>
  )
}
