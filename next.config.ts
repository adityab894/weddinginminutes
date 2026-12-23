import type { NextConfig } from 'next'
const config: NextConfig = {
  serverExternalPackages: ['nodemailer'],
  devIndicators: false,
  experimental: { cpus: 3 },
  async redirects() {
    return [
      ['/udaipur', '/destinations/udaipur'],
      ['/jaipur', '/destinations/jaipur'],
      ['/goa', '/destinations/goa'],
      ['/kerala', '/destinations/kerala'],
      ['/lonavala', '/destinations/lonavala'],
      ['/alibaug', '/destinations/alibaug'],
      ['/mahabaleshwar', '/destinations/mahabaleshwar'],
      ['/rishikesh', '/destinations/rishikesh'],
      ['/tradition-0', '/india/marathi-lagna'],
      ['/tradition-1', '/india/gujarati-wedding'],
      ['/tradition-2', '/india/marwari-rajasthani-wedding'],
      ['/tradition-3', '/india/punjabi-anand-karaj'],
      ['/tradition-4', '/india/tamil-telugu-weddings'],
      ['/tradition-5', '/india/bengali-biye'],
      ['/tradition-6', '/india/muslim-nikah'],
      ['/tradition-7', '/india/christian-wedding'],
      ['/note-0', '/journal/family-rituals'],
      ['/note-1', '/journal/wedding-trends'],
      ['/note-2', '/journal/sharing-from-your-account'],
      ['/terms', '/terms-of-service'],
      ['/policies', '/privacy-policy'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }))
  },
}
export default config
