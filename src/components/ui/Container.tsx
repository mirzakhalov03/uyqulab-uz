import type { ReactNode } from 'react'

/** Centered max-width wrapper (Project.md reference used 1080px). */
export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`mx-auto w-full max-w-[1080px] px-5 ${className}`}>
      {children}
    </div>
  )
}
