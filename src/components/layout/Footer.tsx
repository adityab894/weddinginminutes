import { BackToTop } from './BackToTop'
import { Logo } from '../ui/Logo'
import { Social } from '../ui/SocialLinks'
export function Footer() {
  return (
    <footer>
      <div className="signature">
        <Logo />
        <p>
          Wedding films for your feed.
          <br />
          Backed by Reels In Minutes.
        </p>
        <Social />
      </div>
      <div>
        <small>Discover</small>
        <a href="/services">Our services</a>
        <a href="/stories">Reel ideas</a>
        <a href="/packages">Packages</a>
        <a href="/process">How it works</a>
      </div>
      <div>
        <small>Coverage</small>
        <a href="/destinations">Destinations</a>
        <a href="/india">Weddings of India</a>
        <a href="/engagements">Engagements</a>
        <a href="/luxury">Private coverage</a>
      </div>
      <div>
        <small>Studio</small>
        <a href="/about">About us</a>
        <a href="/journal">Field notes</a>
        <a href="/partners">Work with us</a>
        <a href="/contact">Enquire now ↗</a>
      </div>
      <div className="footnote">
        <span>© 2026 Wedding In Minutes. All rights reserved.</span>
        <div className="legalLinks">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
        </div>
        <BackToTop />
      </div>
    </footer>
  )
}
