import { Accordion } from '@/components/ui/Accordion'
import { useContent } from '@/i18n'

export function Faq() {
  const items = useContent().faq.items
  return <Accordion items={items} />
}
