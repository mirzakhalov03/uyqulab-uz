import type { SectionId } from '@/config/sections'
import { useContent } from '@/i18n'

/** Minimal line icons per section id (no icon library — keeps the bundle lean). */
const icons: Record<string, string> = {
  xizmatlar: 'M4 7h16M4 12h16M4 17h10',
  'qanday-ishlaydi': 'M5 12h14M13 6l6 6-6 6',
  afzalliklar: 'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z',
  narxlar: 'M3 12l9-9 9 9-9 9zM12 7v10M9 10h6',
  shifokorlar: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 21a7 7 0 0114 0',
  faq: 'M12 17h.01M9.1 9a3 3 0 015.8 1c0 2-3 2.5-3 4',
}

/** Sticky vertical sidebar of section pills with scroll-spy highlight. */
export function SectionNav({
  ids,
  activeId,
}: {
  ids: readonly SectionId[]
  activeId: string
}) {
  const t = useContent()
  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="sticky top-[92px]">
      <p className="mb-3 pl-2 text-xs font-semibold uppercase tracking-widest text-muted">
        {t.sidebar.heading}
      </p>
      <div className="flex flex-col gap-1.5">
        {ids.map((id) => {
          const active = id === activeId
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleClick(id)}
              aria-current={active ? 'true' : undefined}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[15px] font-semibold transition-all duration-300 ${
                active
                  ? 'bg-blue text-white shadow-[var(--shadow-glow)]'
                  : 'text-ink hover:bg-white hover:shadow-[var(--shadow-soft)]'
              }`}
            >
              <span
                className={`grid size-8 flex-none place-items-center rounded-xl transition-colors ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'bg-bg text-blue group-hover:bg-blue/10'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-[18px]"
                >
                  <path d={icons[id] ?? 'M4 12h16'} />
                </svg>
              </span>
              {t.sections[id].label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
