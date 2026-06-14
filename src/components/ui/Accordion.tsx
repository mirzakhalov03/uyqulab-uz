import { useState } from 'react'

type Item = { q: string; a: string }

/**
 * Single-open accordion. Height animates smoothly via a grid-rows 0fr→1fr
 * transition (no JS height measuring, no layout jank).
 */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="max-w-[760px] divide-y divide-line rounded-3xl border border-line bg-white px-6 shadow-[var(--shadow-soft)]">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={`text-[17px] font-semibold transition-colors ${
                  isOpen ? 'text-blue' : 'text-ink'
                }`}
              >
                {item.q}
              </span>
              <span
                className={`grid size-7 flex-none place-items-center rounded-full text-lg transition-all duration-300 ${
                  isOpen ? 'rotate-45 bg-blue text-white' : 'bg-bg text-blue'
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-10 text-body">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
