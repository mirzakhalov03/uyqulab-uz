import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { footerRoutes, site } from '@/config/site'
import { useContent } from '@/i18n'

export function Footer() {
  const t = useContent()
  return (
    <footer className="relative isolate overflow-hidden bg-navy pt-16 pb-10 text-white/70">
      <div
        className="pointer-events-none absolute -left-24 top-0 size-80 rounded-full opacity-40 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0,159,218,0.5), transparent 60%)',
        }}
      />
      <Container className="relative">
        <div className="flex flex-wrap justify-between gap-10">
          {/* Brand */}
          <div className="max-w-[280px]">
            <Logo tone="light" className="mb-4 text-[22px]" />
            <p className="text-[15px] text-white/55">{t.footer.tagline}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-white/40">
              {t.footer.contactHeading}
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <a className="transition-colors hover:text-sky" href={site.telegram}>
                  Telegram: @uyqulab
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-sky"
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                >
                  {t.contact.telLabel}: {site.phone}
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-sky"
                  href={`https://${site.domain}`}
                >
                  {site.domain}
                </a>
              </li>
              <li>
                <a
                  className="transition-colors hover:text-sky"
                  href={`mailto:${site.partnersEmail}`}
                >
                  {site.partnersEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-white/40">
              {t.footer.branchesHeading}
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              {t.common.branches.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-white/40">
              {t.footer.pagesHeading}
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              {footerRoutes.map((to, i) => (
                <li key={to}>
                  <Link className="transition-colors hover:text-sky" to={to}>
                    {t.footer.pages[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-[13px] text-white/40">
          {t.footer.copyright}
        </div>
      </Container>
    </footer>
  )
}
