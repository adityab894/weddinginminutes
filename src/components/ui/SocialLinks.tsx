import { instagram, whatsappNumber } from '@/config/social'
export function Social() {
  return (
    <div className="social">
      <a href={instagram} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.4" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
        </svg>
        Instagram
      </a>
      <a
        href={
          'https://api.whatsapp.com/send/?phone=' +
          whatsappNumber +
          '&text&type=phone_number&app_absent=0'
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 21.3l1.3-4.7A9.2 9.2 0 1 1 7.7 20Z" />
          <path
            fill="currentColor"
            stroke="none"
            d="M8.6 6.9c.5 0 .7 0 .9.5l1 2.3c.1.3 0 .6-.2.8l-.7.8c-.2.2-.2.4 0 .7a8.1 8.1 0 0 0 3.6 3c.3.1.5 0 .7-.2l1-1.2c.2-.3.4-.3.7-.2l2.1 1c.4.2.5.3.4.8-.1 1.7-1.7 2.6-3.2 2.3-3.8-.7-8.1-5-8.1-8 0-1.3.9-2.6 1.8-2.6Z"
          />
        </svg>
        WhatsApp
      </a>
    </div>
  )
}
