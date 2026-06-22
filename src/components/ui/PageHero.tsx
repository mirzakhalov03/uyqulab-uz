import type { ReactNode } from 'react'
import { Container } from './Container'

/** Navy mini-hero for inner pages — consistent with the home hero, with a wave. */
export function PageHero({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue to-blue-dark pb-20 pt-20">
      <div
        className="pointer-events-none absolute -right-16 -top-10 size-72 rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)',
        }}
      />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <Container className="relative">
        <h1 className="fade-up max-w-[760px] font-display text-[36px] text-white md:text-[48px]">
          {title}
        </h1>
        {subtitle && (
          <p
            className="fade-up mt-4 max-w-[640px] text-lg text-white/70"
            style={{ '--fu-delay': '90ms' } as React.CSSProperties}
          >
            {subtitle}
          </p>
        )}
        {children}
      </Container>

      <svg
        className="absolute inset-x-0 bottom-[-1px] h-[56px] w-full text-white"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0 56V28c160 18 320 24 540 10 220-14 380-32 620-16 140 9 210 18 280 22v12H0z"
        />
      </svg>
    </section>
  )
}
