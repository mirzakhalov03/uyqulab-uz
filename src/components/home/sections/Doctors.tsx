import { Button } from '@/components/ui/Button'
import { site } from '@/config/site'
import { useContent } from '@/i18n'

export function Doctors() {
  const d = useContent().doctors
  return (
    <div className="max-w-[760px]">
      <p className="text-lg text-body">{d.intro}</p>

      <p className="mt-4 text-body">{d.p1}</p>
      <p className="mt-3 text-body">{d.p2}</p>

      <h3 className="mt-6 font-display text-lg text-ink">{d.benefitsHeading}</h3>
      <ul className="mt-3 space-y-2 text-body">
        {d.benefits.map((it) => (
          <li key={it} className="flex gap-2">
            <span className="mt-2 size-1.5 flex-none rounded-full bg-blue" />
            {it}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button to="/boglanish" arrow>
          {d.cta}
        </Button>
        <a
          href={`mailto:${site.partnersEmail}`}
          className="font-medium text-blue transition-colors hover:text-blue-dark"
        >
          {site.partnersEmail}
        </a>
      </div>
    </div>
  )
}
