import { Button } from '@/components/ui/Button'
export default function NotFound() {
  return (
    <section className="section ink">
      <h1>Page not found</h1>
      <Button to="/">Back home</Button>
    </section>
  )
}
