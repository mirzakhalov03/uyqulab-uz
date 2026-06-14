import { useContent } from '@/i18n'

export function HowItWorks() {
  const h = useContent().how
  return (
    <>
      <p className="max-w-[680px] text-lg text-body">{h.intro}</p>

      <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {h.steps.map((s, i) => (
          <div key={s.title} className="flex gap-4">
            <div className="z-10 grid size-12 flex-none place-items-center rounded-2xl bg-gradient-to-br from-blue to-blue-dark font-display text-lg font-bold text-white shadow-[var(--shadow-glow)]">
              {i + 1}
            </div>
            <div className="pt-1">
              <h4 className="font-display text-lg text-ink">{s.title}</h4>
              <p className="mt-1 text-[15px] text-muted">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
