import { PageHero } from '@/components/ui/PageHero'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { useContent } from '@/i18n'

export function About() {
  const a = useContent().about
  return (
    <>
      <PageHero title={a.title} subtitle={a.subtitle} />
      <section className="py-14">
        <Container>
          <div className="max-w-[760px] space-y-4 text-[17px] text-body">
            <p>{a.intro}</p>

            <h2 className="pt-4 font-display text-2xl text-ink">{a.ecoHeading}</h2>
            <p>{a.ecoText}</p>
            <p>{a.partners}</p>

            <h2 className="pt-4 font-display text-2xl text-ink">
              {a.coverageHeading}
            </h2>
            <p>{a.coverageText}</p>
          </div>

          <div className="mt-8">
            <Button to="/boglanish" arrow>
              {a.cta}
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
