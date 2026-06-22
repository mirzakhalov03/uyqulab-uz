import { PageHero } from '@/components/ui/PageHero'
import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'
import { useContent } from '@/i18n'

export function Contact() {
  const c = useContent().contact
  const branches = useContent().common.branches
  const hours = useContent().common.hours
  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} />
      <section className="py-14">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <h3 className="font-display text-xl text-ink">{c.contactCard}</h3>
              <ul className="mt-3 space-y-1.5 text-[15px] text-body">
                <li>
                  Telegram:{' '}
                  <a className="text-blue" href={site.telegram}>
                    @uyqulab
                  </a>
                </li>
                <li>
                  {c.botLabel}:{' '}
                  <a className="text-blue" href={site.telegramBot}>
                    @uyqulab_bot
                  </a>
                </li>
                <li>
                  {c.telLabel}:{' '}
                  <a
                    className="text-blue"
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                  >
                    {site.phone}
                  </a>
                </li>
                <li>
                  {c.siteLabel}:{' '}
                  <a className="text-blue" href={`https://${site.domain}`}>
                    {site.domain}
                  </a>
                </li>
                <li>
                  {c.partnersLabel}:{' '}
                  <a
                    className="text-blue"
                    href={`mailto:${site.partnersEmail}`}
                  >
                    {site.partnersEmail}
                  </a>
                </li>
              </ul>
            </Card>

            <Card>
              <h3 className="font-display text-xl text-ink">{c.branchesCard}</h3>
              <p className="mt-3 text-[15px] text-body">
                {branches.join(' · ')}
                <br />
                {hours}
              </p>
              <p className="mt-2 text-sm text-muted">{c.note}</p>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Button href={site.telegramBot} className="px-9 py-4 text-lg" arrow>
              {c.cta}
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
