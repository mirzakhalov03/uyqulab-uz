import { Button } from '@/components/ui/Button'
import { useContent } from '@/i18n'

export function Pricing() {
  const p = useContent().pricing
  return (
    <>
      <p className="max-w-[680px] text-lg text-body">{p.intro}</p>

      <div className="mt-6 overflow-hidden rounded-3xl border border-line shadow-[var(--shadow-soft)]">
        <table className="w-full text-[15px]">
          <thead>
            <tr className="bg-gradient-to-r from-blue to-blue-dark text-left text-white">
              <th className="px-5 py-4 font-semibold">{p.thService}</th>
              <th className="px-5 py-4 text-right font-semibold">{p.thPrice}</th>
            </tr>
          </thead>
          <tbody>
            {p.rows.map(([service, price], i) => (
              <tr
                key={service}
                className={`border-t border-line transition-colors hover:bg-blue/[0.03] ${
                  i % 2 ? 'bg-bg/60' : 'bg-white'
                }`}
              >
                <td className="px-5 py-3.5 text-body">{service}</td>
                <td className="px-5 py-3.5 text-right font-semibold text-ink">
                  {price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-muted">{p.note}</p>

      <div className="mt-6">
        <Button to="/boglanish" arrow>
          {p.cta}
        </Button>
      </div>
    </>
  )
}
