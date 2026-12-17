# Wedding in Minutes

This Next.js preview uses the new brief for a destination wedding content and social media team backed by Reels In Minutes. The previous 3D website is preserved separately. Its unused modules in the original workspace are excluded from the handover archive.

## Local preview

Use Node 22.17 or later. Run `npm ci`, `npm run build` and `npm start -- -H 127.0.0.1 -p 4204`. Visit http://127.0.0.1:4204. With Chrome installed, run `npm test` and `node cinema-test.cjs` while this server is running. Tests save synthetic local briefs.

## Hero reels

The homepage uses three live-action Indian wedding clips from Pexels, trimmed, graded and encoded as silent H.264 video. They illustrate the service. The people shown are not presented as studio clients. The gallery on the Reel ideas page still uses generated concept imagery.

| Hero file in public | Original Pexels video |
| --- | --- |
| celebration.mp4 | [Groom lifting the bride, 14988161](https://www.pexels.com/video/14988161/) |
| portrait.mp4 | [Bridal portrait by Suresh Photography, 36490996](https://www.pexels.com/video/elegant-indian-bride-in-traditional-attire-36490996/) |
| ritual.mp4 | [Wedding ceremony, 14299460](https://www.pexels.com/video/14299460/) |

Review the [Pexels license](https://www.pexels.com/license/) before changing how these clips are presented. Avoid implying endorsement. Use client-approved footage to showcase the studio's own work.

Each MP4 has a matching WebP poster taken from the footage. The portrait uses a sharp frame three seconds in. For replacements use 16:9 MP4s with fast start, check phone crops and update app/Reels.jsx, the stock credit in app/Studio.jsx and this source list. The hero keeps the current frame until the next video is ready. It then overlaps playback for one second. Reduced-motion and data-saving visitors can start the player manually.

## Edit the site

- app/collections.js contains the three draft packages, destination slides, reel ideas, process, FAQs and journal entries.
- app/catalogue.js contains the destination and tradition guides.
- app/Pages.jsx defines the page catalogue, server components and copy. app/Studio.jsx contains the interactive components and package selection. app/studio.css controls layout and appearance.
- The three collections and social publishing options are drafts. Confirm the exact inclusions, turnaround, naming and approval process before publication. No fixed prices or guaranteed reach are advertised.
- Set SITE_URL to the production origin before building for publication. Set WHATSAPP_NUMBER to the verified business number including country code, digits only, to enable sharing the saved brief via WhatsApp.
- app/api/enquiries/route.js stores sample briefs under enquiries on the local server. This demo sends no email or CRM notification, grants no account access and publishes no posts. Use a secure production storage and notification service before handling real information. Add spam protection and approved privacy terms.
- Gallery previews are concept sequences made from original generated stills. Replace these with approved wedding work before launch. The social service is presented to customers, and actual social publishing is handled by the team outside this site.
