import './globals.css'
import { siteUrl } from '@/config/site'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
export const metadata = { metadataBase: new URL(siteUrl) }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body data-phone={process.env.WHATSAPP_NUMBER || ''}>
        <Navbar />
        <main id="top">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
