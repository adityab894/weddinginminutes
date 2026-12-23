import { Button } from '@/components/ui/Button'
import { Rings } from '../animations/WeddingRings'
export function CallToAction() {
  return (
    <section className="section end">
      <Rings />
      <div>
        <small>Wedding in Minutes</small>
        <h2>
          Tell us about <em>your wedding.</em>
        </h2>
        <Button to="/contact">Start your brief</Button>
      </div>
    </section>
  )
}
