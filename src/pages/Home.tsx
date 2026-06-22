import { useMemo } from 'react'
import { Container } from '@/components/ui/Container'
import { Hero } from '@/components/home/Hero'
import { TrustStrip } from '@/components/home/TrustStrip'
import { SectionNav } from '@/components/home/SectionNav'
import { Section } from '@/components/home/Section'
import { CtaBand } from '@/components/home/CtaBand'
import { sectionContent } from '@/components/home/sections'
import { sectionIds } from '@/config/sections'
import { useScrollSpy } from '@/hooks/useScrollSpy'

export function Home() {
  const ids = useMemo(() => [...sectionIds], [])
  const activeId = useScrollSpy(ids)

  return (
    <>
      <Hero />

      <TrustStrip />

      <div className="bg-bg pb-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[260px_1fr]">
            {/* Sticky sidebar (hidden on mobile; sections still scrollable) */}
            <aside className="hidden md:block">
              <SectionNav ids={sectionIds} activeId={activeId} />
            </aside>

            {/* Content column — all sections stacked top-to-bottom */}
            <div>
              {sectionIds.map((id) => (
                <Section key={id} id={id}>
                  {sectionContent[id]}
                </Section>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <CtaBand />
    </>
  )
}
