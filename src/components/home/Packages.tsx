import { imagePath } from '@/config/images'
import { collections } from '@/data/packages'
import { Arrow } from '@/components/ui/Icons'

export function Packages() {
  return (
    <section className="section packages" id="collections">
      <small className="eyebrow">Custom collections</small>
      <h2>
        How much of the story <em>should we tell?</em>
      </h2>
      <fieldset className="packagePicker">
        <legend>Choose your coverage</legend>
        {['One event', 'Full day', 'Weekend'].map((label, i) => (
          <label key={label}>
            <input type="radio" name="coverage" value={i} defaultChecked={i === 0} />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="cards">
        {collections.map(({ name, image, line, copy }, i) => (
          <article key={name}>
            <img className={image} loading="lazy" src={imagePath(image)} alt="" />
            <small>
              0{i + 1} &nbsp; / &nbsp; {line}
            </small>
            <h3>{name}</h3>
            <p>{copy}</p>
            <a href={'/contact?package=' + encodeURIComponent(name)} className="inline">
              Customize this package <Arrow />
            </a>
          </article>
        ))}
      </div>
      <p className="note">
        Each collection is a starting point. We agree on coverage hours, reel counts, posting
        permissions and delivery times before you book.
      </p>
    </section>
  )
}
