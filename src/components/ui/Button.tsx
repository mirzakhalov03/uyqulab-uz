import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'ghost' | 'light'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-200 active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'bg-blue text-white shadow-[var(--shadow-glow)] hover:-translate-y-0.5 hover:bg-blue-dark',
  ghost:
    'border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-blue hover:text-blue hover:shadow-[var(--shadow-soft)]',
  light:
    'bg-white text-navy shadow-[var(--shadow-lift)] hover:-translate-y-0.5 hover:bg-sky/10',
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  className?: string
  /** Internal route (react-router) */
  to?: string
  /** External URL (Telegram, tel:, etc.) */
  href?: string
  /** Show a trailing arrow that nudges on hover */
  arrow?: boolean
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  to,
  href,
  arrow = false,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && (
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    )
  }

  return (
    <a href={href} className={cls} target="_blank" rel="noreferrer">
      {inner}
    </a>
  )
}
