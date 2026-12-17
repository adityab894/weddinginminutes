import './studio.css'

export default function Layout({children}){
  return <html lang="en-IN"><body data-phone={process.env.WHATSAPP_NUMBER || ''}>{children}</body></html>
}
