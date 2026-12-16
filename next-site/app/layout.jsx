import Script from 'next/script'
import './style.css'
import './invitation.css'
export default function Layout({children}) {
  return <html lang="en"><body data-phone={process.env.WHATSAPP_NUMBER || ''}>
    {children}
    <Script src="/interactions.js" strategy="afterInteractive"/>
  </body></html>
}
import './palace.css'
