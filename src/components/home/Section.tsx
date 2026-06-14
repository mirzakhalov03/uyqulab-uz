import type { ReactNode } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import type { SectionId } from '@/config/sections'
import { useContent } from '@/i18n'

/** Stacked content section: anchor id + editorial display heading + reveal. */
export function Section({
  id,
  children,
}: {
  id: SectionId
  children: ReactNode
}) {
  const t = useContent()
  return (
    <section
      id={id}
      className="scroll-mt-[96px] border-b border-line py-14 first:pt-6 last:border-0"
    >
      <Reveal>
        <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-blue to-sky" />
        <h2 className="mt-4 font-display text-3xl text-ink md:text-[34px]">
          {t.sections[id].title}
        </h2>
      </Reveal>
      <Reveal delay={80} className="mt-6">
        {children}
      </Reveal>
    </section>
  )
}
