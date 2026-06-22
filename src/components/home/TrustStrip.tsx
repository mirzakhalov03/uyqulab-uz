import { Container } from '@/components/ui/Container'
import { useContent } from '@/i18n'

/** Trust badges row under the hero (FDA / AASM / volume / ecosystem). */
export function TrustStrip() {
  const items = useContent().trust
  return (
    <div className="border-b border-line bg-white">
      <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-sm font-medium text-blue-dark">
        {items.map((it) => (
          <span key={it} className="inline-flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 flex-none text-blue"
              aria-hidden="true"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
            {it}
          </span>
        ))}
      </Container>
    </div>
  )
}
