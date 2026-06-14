import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { navRoutes, site } from '@/config/site'
import { useContent, useLang, type Lang } from '@/i18n'

function LangToggle({ className = '' }: { className?: string }) {
  const lang = useLang((s) => s.lang)
  const setLang = useLang((s) => s.setLang)
  return (
    <div className={`flex items-center gap-2 text-sm font-semibold ${className}`}>
      {(['uz', 'ru'] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-line">|</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`uppercase transition-colors ${
              lang === l ? 'text-blue' : 'text-muted hover:text-ink'
            }`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Header() {
  const t = useContent()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[15px] font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-blue after:transition-all after:duration-300 hover:text-blue ${
      isActive
        ? 'text-blue after:w-full'
        : 'text-ink after:w-0 hover:after:w-full'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-white/85 shadow-[0_4px_24px_-16px_rgba(17,25,61,0.4)] backdrop-blur-lg'
          : 'border-b border-transparent bg-white/60 backdrop-blur-md'
      }`}
    >
      <Container className="grid h-[72px] grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <Logo />

        {/* Desktop nav (centered) */}
        <nav className="hidden items-center gap-8 md:flex">
          {navRoutes.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {t.nav[link.key]}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center justify-end gap-5 md:flex">
          <LangToggle />
          <Button href={site.telegramBot} className="px-5 py-2.5 text-sm" arrow>
            {t.header.cta}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Menyu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="justify-self-end text-2xl text-ink md:hidden"
        >
          ☰
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-line bg-white md:hidden">
          <Container className="flex flex-col gap-4 py-5">
            {navRoutes.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-[15px] font-medium text-ink"
                onClick={() => setOpen(false)}
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
            <LangToggle className="pt-1" />
            <Button href={site.telegramBot} className="w-full">
              {t.header.cta}
            </Button>
          </Container>
        </nav>
      )}
    </header>
  )
}
