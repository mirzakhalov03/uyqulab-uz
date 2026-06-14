import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { useContent } from '@/i18n'

export function NotFound() {
  const n = useContent().notFound
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-[42px] text-blue">404</h1>
      <p className="mt-3 text-lg text-muted">{n.text}</p>
      <div className="mt-6 flex justify-center">
        <Button to="/">{n.home}</Button>
      </div>
    </Container>
  )
}
