import { PageHero } from '@/components/ui/PageHero'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { useContent } from '@/i18n'

export function Blog() {
  const b = useContent().blog
  return (
    <>
      <PageHero title={b.title} subtitle={b.subtitle} />
      <section className="py-14">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {b.posts.map((p) => (
              <Card key={p.title}>
                <h3 className="font-display text-xl text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.excerpt}</p>
                <span className="mt-4 inline-block font-semibold text-blue">
                  {b.soon}
                </span>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
