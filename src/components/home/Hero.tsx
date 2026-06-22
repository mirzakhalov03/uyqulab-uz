import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'
import { useContent } from '@/i18n'

/** Cyan brand hero (≥ 60vh): soft light glows, starfield, grain, wave to dawn. */
export function Hero() {
  const t = useContent()
  return (
    <section className="relative isolate flex min-h-[64vh] items-center overflow-hidden bg-gradient-to-br from-blue to-blue-dark pb-28 pt-20">
      {/* soft light glows */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-[460px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.28), transparent 60%)',
          animation: 'drift 12s ease-in-out infinite',
        }}
      />
      <div
        className="pointer-events-none absolute -right-20 top-10 size-[380px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(173,232,250,0.45), transparent 60%)',
          animation: 'drift 15s ease-in-out infinite reverse',
        }}
      />
      {/* faint sparkle texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 12% 22%, #fff, transparent), radial-gradient(1.5px 1.5px at 78% 16%, #cfe3ff, transparent), radial-gradient(1px 1px at 42% 40%, #fff, transparent), radial-gradient(1.5px 1.5px at 88% 52%, #fff, transparent), radial-gradient(1px 1px at 30% 70%, #cfe3ff, transparent), radial-gradient(1px 1px at 62% 28%, #fff, transparent)',
        }}
      />
      {/* grain */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <Container className="relative">
        <span
          className="fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 ring-1 ring-white/15 backdrop-blur"
          style={{ '--fu-delay': '0ms' } as React.CSSProperties}
        >
          <span className="size-2 animate-pulse rounded-full bg-sky" /> {t.hero.pill}
        </span>

        <h1
          className="fade-up mt-6 max-w-[860px] text-[42px] font-extrabold leading-[1.05] text-white md:text-[64px]"
          style={{ '--fu-delay': '90ms' } as React.CSSProperties}
        >
          {t.hero.titlePre}{' '}
          <span className="bg-gradient-to-r from-white to-[#cdeffb] bg-clip-text text-transparent">
            {t.hero.titleAccent}
          </span>
          {t.hero.titlePost ? ` ${t.hero.titlePost}` : ''}
        </h1>

        <p
          className="fade-up mt-5 max-w-[560px] text-lg text-white/70"
          style={{ '--fu-delay': '180ms' } as React.CSSProperties}
        >
          {t.hero.sub}
        </p>

        <div
          className="fade-up mt-8 flex flex-wrap gap-3.5"
          style={{ '--fu-delay': '270ms' } as React.CSSProperties}
        >
          <Button href={site.telegramBot} arrow>
            {t.hero.ctaPrimary}
          </Button>
          <Button
            to="/boglanish"
            variant="ghost"
            className="border-white/25 bg-white/5 text-white hover:border-white hover:bg-white/10 hover:text-white"
          >
            {t.hero.ctaSecondary}
          </Button>
        </div>

        {/* trust stats */}
        <div
          className="fade-up mt-12 flex flex-wrap gap-x-10 gap-y-6"
          style={{ '--fu-delay': '380ms' } as React.CSSProperties}
        >
          {t.hero.stats.map((s) => (
            <div key={s.label} className="border-l border-white/15 pl-4">
              <div className="font-display text-2xl font-bold text-white">
                {s.value}
              </div>
              <div className="text-sm text-white/55">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>

      {/* wavy divider into the content (dawn) */}
      <svg
        className="absolute inset-x-0 bottom-[-1px] h-[70px] w-full text-bg"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0 70V34c140 22 300 30 520 14 210-16 360-40 620-22 150 10 220 22 300 26v18H0z"
        />
      </svg>
    </section>
  )
}
