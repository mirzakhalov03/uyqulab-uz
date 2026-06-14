import { useContent } from '@/i18n'

// Icons live here (not in content) — order matches content.why.points.
const icons = [
  'M3 11l9-8 9 8M5 10v10h14V10', // home
  'M20 12V8H6a2 2 0 010-4h12v4M4 6v12a2 2 0 002 2h14v-4M18 12a2 2 0 000 4h4v-4z', // wallet
  'M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11zM12 10a1 1 0 100-2 1 1 0 000 2z', // pin
  'M12 15a4 4 0 100-8 4 4 0 000 8zM8 13l-2 8 6-3 6 3-2-8', // medal
]

export function WhyUs() {
  const points = useContent().why.points
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {points.map((p, i) => (
        <div
          key={p.strong}
          className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue/30"
        >
          <span className="grid size-11 flex-none place-items-center rounded-xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d={icons[i] ?? icons[0]} />
            </svg>
          </span>
          <p className="text-body">
            <b className="font-semibold text-ink">{p.strong}</b> — {p.rest}
          </p>
        </div>
      ))}
    </div>
  )
}
