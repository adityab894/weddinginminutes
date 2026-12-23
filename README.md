# Wedding In Minutes

The website uses the Next.js App Router, strict TypeScript, React and Three.js. Run all commands from the repository root with Node.js 22.17 or later.

## Development

1. Run `npm ci`.
2. Copy `.env.example` to `.env.local` and configure Brevo for email delivery. Never commit local credentials.
3. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

Run `npm run typecheck`, `npm run lint`, `npm run build`, then `npm test`. The page tests check the production build, and the enquiry tests simulate SMTP without sending mail.

## Project layout

- `src/app` contains pages, metadata routes, error and loading states, and the server endpoint.
- `src/components` groups shared layout, home sections, forms, reels, animations and UI elements.
- `src/data` holds packages, destinations, traditions, journal entries and reel information.
- `src/config` holds navigation, social links, image paths and site metadata.
- `src/hooks`, `src/styles` and `src/types` hold shared browser behavior, CSS and types.
- `src/lib` handles validation, email delivery and metadata generation.
- `public` contains images, videos, fonts and font licenses.
- `next.config.ts` redirects legacy city, tradition, journal and legal URLs.

## Deploy to Vercel

Set the Root Directory to the repository root (`./`) and select Next.js. Use the default build and output settings. Add the seven server-side variables listed in `.env.example` to Production. Use the Brevo SMTP login, a sensitive SMTP key, a verified sender and your chosen inbox. Optionally set `SITE_URL` to your canonical production origin and `WHATSAPP_NUMBER` to the public number for sharing briefs. Redeploy after changing settings.

Both forms submit to `POST /api/enquiries`. The Node.js route validates the request, uses Brevo SMTP with STARTTLS, and only confirms success after relay acceptance. Duplicate suppression and rate limiting are per running instance. There is no database copy on Vercel. Check Brevo’s transactional logs for delivery or bounce status.
