import { Arrow } from '@/components/ui/Icons'

export function Services() {
  return (
    <section className="section split ink">
      <figure className="editorial">
        <img
          loading="lazy"
          src="/images/services/iphone-wedding.webp"
          width="1122"
          height="1402"
          alt="A wedding creator records the bride and groom on an iPhone under a floral mandap"
        />
      </figure>
      <div>
        <small className="eyebrow">Our wedding content team</small>
        <h2>
          In the room <em>and on your feed.</em>
        </h2>
        <h3>Rituals, big and small</h3>
        <p>
          We follow your family’s customs, from a blessing at home to the haldi, sangeet and baraat.
          Tell us who to look for and which details carry meaning.
        </p>
        <h3>Trend-led reels</h3>
        <p>
          Bring us a saved sound or a running joke. We’ll shoot with the bride, groom and their
          friends while everyone’s together.
        </p>
        <h3>Social media management</h3>
        <p>
          Our team edits on site, writes captions and posts approved reels and Stories from your
          account. Selected edits can go live in minutes, depending on your package.
        </p>
        <a className="inline" href="/process">
          How it works <Arrow />
        </a>
      </div>
    </section>
  )
}
