# Weddings in Minutes • Next.js

Use Node 22.17 or later. Run npm ci and npm run dev from this directory. For a local production preview, run npm run build followed by npm start -- -H 127.0.0.1 -p 4197. Open http://127.0.0.1:4197. With Chrome installed, npm test checks the local production preview and writes synthetic test enquiries.

## Implementation

- app/[[...slug]]/page.jsx statically generates 31 routes using shared React server components. The local catalogue in content.cjs and invitation.cjs retains the original HTML templates. Only trusted local markup belongs here.
- app/Atmosphere.jsx handles perspective cards and dynamically loads the Three.js palace in app/palace.js on the homepage and app/petals.js elsewhere. WebGL2 draws curved petals with instancing. Reduced motion disables animation. The CSS and image layers remain usable without WebGL.
- public/interactions.js retains the original browser controls. Navigation uses full page links. Old .html URLs redirect to the new routes.
- app/api/enquiries/route.js stores JSON on the local filesystem under enquiries. Use example details only. Set WHATSAPP_NUMBER to a verified business number including country code, digits only, before building to activate chat.

## Before publication

This is a local preview. Replace the artwork and showreel with approved media. Review cultural copy, map boundaries, legal text, accessibility and performance. Connect a production database, anti-spam measures, consent workflows and delivery services before collecting real enquiries. The original generated artwork prompts are in Artwork.md.


## Scroll tour

The main palace is procedural geometry built in app/palace.js. Scroll forward or backward to drive the camera, or select Arrival, Courtyard, Mandap or Pheras. Skip tour goes straight to the services introduction. The two figures in app/couple.js use original facial and fabric textures mapped to geometry in app/tailoring.js. Each figure has articulated joints and a two-segment leg rig. Scroll controls seven complete circuits of the sacred fire. Select a numbered phera to jump, or use Play, Pause and Replay for hands-free viewing. The couple turns inward for a final portrait pose. This is an artistic interpretation and does not prescribe a ritual sequence. The earlier photographic imagery remains in the fallback and galleries. Artwork.md documents the previous invitation design retained for reduced motion and WebGL fallback.

Run tour-test.cjs with TEST_URL set to http://127.0.0.1:4197/ for a screenshot pass against Next.js. Without TEST_URL it renders the scene in an isolated browser fixture. Use npm test to check the other routes and the local form.


Run node verify-rounds.mjs to check the angular distance covered by each figure in both scroll directions.

