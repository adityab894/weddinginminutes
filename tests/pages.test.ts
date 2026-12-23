import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
const paths = JSON.parse(readFileSync('.next/server/app-paths-manifest.json', 'utf8'))
assert(paths['/api/enquiries/route'])
const routes = Object.keys(
  JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8')).routes,
).filter((k) => !k.startsWith('/_') && !k.endsWith('.xml') && !k.endsWith('.txt'))
assert.equal(routes.length, 34)
assert(routes.includes('/contact') && routes.includes('/partners'))
const { redirects } = JSON.parse(readFileSync('.next/routes-manifest.json', 'utf8'))
const legacy = new Map<string, string>()
for (const redirect of redirects) {
  if (redirect.internal) continue
  assert.equal(redirect.statusCode, 308)
  assert(routes.includes(redirect.destination), redirect.destination)
  legacy.set(redirect.source, redirect.destination)
}
assert.equal(legacy.size, 21)
assert.equal(legacy.get('/jaipur'), '/destinations/jaipur')
assert.equal(legacy.get('/policies'), '/privacy-policy')
assert.equal(legacy.get('/terms'), '/terms-of-service')
for (const route of routes) {
  const html = readFileSync(
    '.next/server/app' + (route === '/' ? '/index' : route) + '.html',
    'utf8',
  )
  assert.doesNotMatch(html, /ShipMyForm|xsmtpsib-/i)
  for (const [, href] of html.matchAll(/href="(\/[^"?#.]*)[?#"]/g)) {
    assert(routes.includes(href), route + ' links to ' + href)
  }
  if (route === '/') {
    assert.match(html, /<button [^>]*aria-haspopup="dialog"[^>]*aria-controls="wedding-films"/)
    assert.match(html, /<dialog [^>]*id="wedding-films"[^>]*closedby="any"/)
    assert.doesNotMatch(
      html,
      /Where are you|All destinations|Watch reel|class="slider"|class="progress"|background reel/,
    )
    for (const item of [
      'Explore packages',
      'Scroll to explore',
      'The entrance',
      '/images/services/iphone-wedding.webp',
      '/videos/hero/sangeet-couple.mp4',
      '/videos/hero/sangeet-stage.mp4',
      '/videos/hero/sangeet-party.mp4',
      '/wedding_in_minutes/reel/Dg9LVxjo_YY/',
    ])
      assert(html.includes(item), item)
    assert.doesNotMatch(html, /\/(celebration|mandap|courtyard)\.(mp4|webp)|Stock footage · Pexels/)
  }
  assert.match(html, /© 2026 Wedding In Minutes\. All rights reserved\./)
  assert.match(html, /href="\/privacy-policy">Privacy Policy/)
  assert.match(html, /href="\/terms-of-service">Terms of Service/)
  assert.match(html, /href="#top" aria-label="Back to top"/)
  assert(html.includes('href="https://www.instagram.com/wedding_in_minutes/"'))
  assert(
    html.includes(
      'href="https://api.whatsapp.com/send/?phone=918080505396&amp;text&amp;type=phone_number&amp;app_absent=0"',
    ),
  )
  assert(!html.includes('/creator.webp'))
  assert(!html.includes('BREVO_SMTP_PASS'))
  assert.doesNotMatch(
    html,
    /Which celebrations should we film|Stock footage by Pexels|Local preview|127\.0\.0\.1|sample information only/i,
  )
  for (const [, file] of html.matchAll(
    /(?:src|poster|href)="(\/[^"?]+\.(?:mp4|webp|css|js|woff2))"/g,
  )) {
    const path = file.startsWith('/_next/') ? '.next' + file.slice(6) : 'public' + file
    assert(existsSync(decodeURIComponent(path)), file)
  }
}
console.log('Pages and asset references passed')
