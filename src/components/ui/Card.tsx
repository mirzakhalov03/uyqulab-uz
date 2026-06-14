import type { ReactNode } from 'react'

export function Card({
  children,
  className = '',
  featured = false,
}: {
  children: ReactNode
  className?: string
  featured?: boolean
}) {
  return (
    <div
      className={`group relative rounded-3xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
        featured
          ? 'border-blue/30 shadow-[var(--shadow-soft)] ring-1 ring-blue/15'
          : 'border-line shadow-[var(--shadow-soft)]'
      } ${className}`}
    >
      {children}
    </div>
  )
}
