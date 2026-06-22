import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/config/site'
import { useContent } from '@/i18n'

/** Closing conversion band — navy "night" panel with the free-test hook. */
export function CtaBand() {
  const c = useContent().cta
  return (
    <Container className="py-16">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-dark to-navy px-8 py-14 text-center md:px-16">
          <div
            className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)',
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 size-72 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(92,198,242,0.5), transparent 60%)',
            }}
          />
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

          <div className="relative">
            <h2 className="mx-auto max-w-[640px] font-display text-3xl text-white md:text-[40px]">
              {c.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-white/70">{c.sub}</p>
            <div className="mt-8 flex justify-center">
              <Button href={site.telegramBot} variant="light" arrow>
                {c.button}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Container>
  )
}
