import './globals.css'
import { siteUrl } from '@/config/site'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
export const metadata = { metadataBase: new URL(siteUrl) }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {['normal', 'italic'].map((style) => (
          <link
            key={style}
            rel="preload"
            href={'/fonts/cormorant-garamond-latin-500-' + style + '.woff2'}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body data-phone={process.env.WHATSAPP_NUMBER || ''}>
        <Navbar />
        <main id="top">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
