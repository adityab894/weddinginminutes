import { imagePath } from '@/config/images'
import { Arrow } from '@/components/ui/Icons'
import { destinations } from '@/data/destinations'
export function Places() {
  return (
    <section className="section places">
      <small className="eyebrow">Across India</small>
      <div className="line">
        <h2>
          Where are you <em>celebrating?</em>
        </h2>
      </div>
      <div className="cards">
        {destinations.map(({ place, image: img, slug }) => (
          <a key={place} href={'/destinations/' + slug} className="moment">
            <img loading="lazy" className={img} src={imagePath(img)} alt="" />
            <span>
              {place} <Arrow />
            </span>
          </a>
        ))}
      </div>
      <a className="inline" href="/india">
        Explore traditions across India <Arrow />
      </a>
    </section>
  )
}
