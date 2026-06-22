import { Card } from '@/components/ui/Card'
import { useContent } from '@/i18n'

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-[15px] text-body">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 size-4 flex-none text-blue"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
          {it}
        </li>
      ))}
    </ul>
  )
}

function Price({ children }: { children: string }) {
  return (
    <p className="mt-5 border-t border-line pt-4 font-display text-[17px] font-bold text-blue">
      {children}
    </p>
  )
}

export function Services() {
  const s = useContent().services
  return (
    <>
      <p className="max-w-[680px] text-lg text-body">{s.intro}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Card>
          <h3 className="font-display text-xl text-ink">{s.hsat.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{s.hsat.desc}</p>
          <CheckList items={s.hsat.list} />
          <Price>{s.hsat.price}</Price>
        </Card>

        <Card featured>
          <span className="absolute -top-3 right-6 rounded-full bg-blue px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-[var(--shadow-glow)]">
            {s.cpap.badge}
          </span>
          <h3 className="font-display text-xl text-ink">{s.cpap.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{s.cpap.desc}</p>
          <CheckList items={s.cpap.list} />
          <Price>{s.cpap.price}</Price>
        </Card>
      </div>

      <Card className="mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-[460px]">
            <h3 className="font-display text-xl text-ink">{s.auto.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{s.auto.desc}</p>
          </div>
          <p className="font-display text-[17px] font-bold text-blue">
            {s.auto.price}
          </p>
        </div>
      </Card>

      {/* Kim uchun? — symptom checklist (who should test) */}
      <div className="mt-8 rounded-3xl border border-line bg-white p-7 shadow-[var(--shadow-soft)]">
        <h3 className="font-display text-xl text-ink">{s.whoTitle}</h3>
        <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-[15px] text-body sm:grid-cols-2">
          {s.who.map((it) => (
            <li key={it} className="flex items-start gap-2.5">
              <span className="mt-2 size-2 flex-none rounded-full bg-blue" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
