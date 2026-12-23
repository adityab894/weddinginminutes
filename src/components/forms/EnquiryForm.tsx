'use client'
import { useState, useRef, useEffect, useSyncExternalStore } from 'react'
import { collections } from '@/data/packages'
import { Arrow } from '@/components/ui/Icons'
import { destinations } from '@/data/destinations'
import { traditions } from '@/data/traditions'
import { Social } from '../ui/SocialLinks'
import { whatsappNumber } from '@/config/social'
import { FormSuccess } from './FormSuccess'
function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}
export function EnquiryForm({ partner = false }) {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => '',
  )
  const initial = new URLSearchParams(search).get('package')
  const [selection, setSelected] = useState<string>()
  const selected = selection ?? collections.find((c) => c.name === initial)?.name ?? ''
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [brief, setBrief] = useState('')
  const [phone, setPhone] = useState('')
  const [delivered, setDelivered] = useState(false)
  const form = useRef<HTMLFormElement>(null),
    id = useRef<string | null>(null)
  useEffect(() => {
    id.current = crypto.randomUUID()
    const q = new URLSearchParams(location.search)
    const data = form.current! as HTMLFormElement &
      Record<'city' | 'traditions' | 'event' | 'inspiration' | 'source', HTMLInputElement>
    if (partner) return
    const ctx = q.get('for')
    if (destinations.some((d) => d.place === ctx)) data.city.value = ctx!
    if (traditions.some((t) => t.title === ctx)) data.traditions.value = ctx!
    if (ctx === 'Engagement') data.event.value = ctx
    if (q.get('idea')) data.inspiration.value = q.get('idea')!
    data.source.value = location.pathname
  }, [partner])
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || delivered) return
    const fields = [...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)] as const)
    const data = Object.fromEntries(fields)
    if (!/^\+?\d{8,15}$/.test(data.phone.replace(/[ ()-]/g, '')))
      return setStatus('Please enter a phone number with 8 to 15 digits.')
    if (!data.name.trim()) return setStatus('Please enter your name.')
    if (partner && !data.business.trim())
      return setStatus('Please enter your business and speciality.')
    setStatus('')
    setPhone(document.body.dataset.phone || whatsappNumber)
    setBusy(true)
    const message = fields
      .filter(([key, value]) => value && !['source', 'consent', 'phone'].includes(key))
      .map(([key, value]) => key + ' — ' + value)
      .join('\n')
    try {
      const r = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id.current, fields }),
      })
      if (r.status === 429)
        return setStatus('Please wait a minute before trying again, or message us on WhatsApp.')
      if (r.status === 400)
        return setStatus('Please check your details and consent, then try again.')
      if (r.status !== 204) throw new Error()
      setBrief(message)
      setDelivered(true)
      setStatus(
        partner
          ? 'Thank you. Your partnership enquiry has been sent.'
          : 'Thank you. Your enquiry has been sent. Your date is still subject to availability.',
      )
    } catch {
      setStatus('We couldn’t confirm delivery. Please try again or message us on WhatsApp.')
    } finally {
      setBusy(false)
    }
  }
  const choice = collections.find((c) => c.name === selected)
  return (
    <section className="section contact">
      <div>
        <small className="eyebrow">{partner ? 'Collaborate' : 'Your wedding brief'}</small>
        <h2>{partner ? 'Work with us' : 'What should we capture?'}</h2>
        <p>
          {partner
            ? 'Tell us about your work and the shoot you have in mind.'
            : 'Choose a starting point and adjust the details. Tell us about the traditions that matter to you, even the ones that happen before the guests arrive.'}
        </p>
        <p className="fine">
          We’ll use your WhatsApp number to discuss your enquiry. Please leave out passwords and
          account details.
        </p>
        <Social />
      </div>
      <div>
        <form ref={form} onSubmit={save} hidden={delivered}>
          <input type="hidden" name="source" defaultValue={partner ? 'partners' : '/contact'} />
          <input hidden tabIndex={-1} autoComplete="off" name="website" />
          <label>
            Your name
            <input name="name" required autoComplete="name" maxLength={90} />
          </label>
          <label>
            WhatsApp number
            <input type="tel" name="phone" required autoComplete="tel" placeholder="+91" />
          </label>
          {partner ? (
            <label>
              Business and speciality
              <input name="business" required />
            </label>
          ) : (
            <>
              <label>
                Event
                <select name="event">
                  <option>Wedding</option>
                  <option>Engagement</option>
                  <option>Wedding and engagement</option>
                </select>
              </label>
              <label>
                Wedding or event month
                <input type="month" name="month" required />
              </label>
              <label>
                City or destination
                <input name="city" placeholder="Udaipur, Jaipur, Kerala…" />
              </label>
              <label>
                Culture and traditions
                <input name="traditions" placeholder="Tell us about both families" />
              </label>
              <label className="wide">
                Package
                <select
                  name="package"
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                >
                  <option value="">Create a custom package</option>
                  {collections.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
              <div key={selected} className="wide">
                <fieldset>
                  <legend>What would you like us to create?</legend>
                  {[
                    'Ritual reels',
                    'Trend reels',
                    'Candid clips',
                    'Stories',
                    'Social account management',
                  ].map((v) => (
                    <label key={v}>
                      <input
                        type="checkbox"
                        name="content"
                        value={v}
                        defaultChecked={choice?.work.includes(v)}
                      />
                      {v}
                    </label>
                  ))}
                </fieldset>
              </div>
              <label>
                Publishing preference
                <select name="publishing">
                  <option>Let’s discuss</option>
                  <option>Post after I approve</option>
                  <option>Post after my family approves</option>
                  <option>Send me the edits only</option>
                </select>
              </label>
              <label>
                First reel you’d like
                <input name="inspiration" placeholder="A ritual, a trend, a surprise…" />
              </label>
            </>
          )}
          <label className="wide">
            Anything else?
            <textarea
              name="message"
              rows={3}
              maxLength={2400}
              placeholder="Special moments, dates, ideas or privacy requests"
            />
          </label>
          <label className="wide consent">
            <input type="checkbox" required name="consent" />I agree to the use of my details for
            this enquiry. <a href="/privacy-policy">Privacy</a>
          </label>
          <button className="btn" disabled={busy}>
            {busy ? 'Sending…' : 'Send enquiry'} <Arrow />
          </button>
        </form>
        <p role="status">{status}</p>
        {delivered && (
          <FormSuccess
            brief={brief}
            phone={phone}
            setStatus={setStatus}
            reset={() => {
              id.current = crypto.randomUUID()
              setDelivered(false)
              setStatus('')
            }}
          />
        )}
      </div>
    </section>
  )
}
