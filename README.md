# Wedding In Minutes

The [current Next.js website](site/) includes the wedding reels, packages, enquiry forms and social links. [View the live site](https://wedding-in-minutes.soaringimpala32.chatgpt.site).

## Run the current website

Use Node.js 22.17 or newer. From the repository root, run the following commands and open [localhost:3000](http://localhost:3000).

```sh
cd site
npm ci
npm run dev
```

Run `npm run build` followed by `npm test` from the same directory. The tests simulate email delivery without sending messages.

## Vercel and enquiries

Import the repository on Vercel with `site` as the root directory and the Next.js preset. Leave the build command and output directory at their defaults. The pages are prerendered and `POST /api/enquiries` runs on the server.

Use [the environment template](site/.env.example) for the seven required settings. In Vercel, add them to Production under Settings → Environment Variables before deploying, then redeploy after any changes. Store the SMTP key as a sensitive variable. Use a Brevo SMTP login and SMTP key with a verified sender. Keep all settings server-side. For local testing, put the values in the ignored `site/.env.local` and restart Next.js.

Both forms send the submitted details to `ENQUIRY_TO_EMAIL` over Brevo SMTP with STARTTLS. The site only confirms success when the relay accepts the message. The Vercel deployment does not save a database copy. Check Brevo’s transactional logs for delivery or bounce status. The earlier Cloudflare deployment is separate.

## Earlier prototypes

The root-level scripts, `public/`, `next-site/` and ZIP archives are earlier versions. The following notes apply to the original static prototype.

Open public/index.html directly or run `node server.cjs` with Node 22 and visit http://127.0.0.1:4173. The preview needs no installation. Keep public together when copying files.

## Editing
Page data, markup and shared navigation are in build.cjs. Run `node build.cjs` after changes. Edit public/style.css and public/app.js directly. Use the whatsapp setting in app.js for a verified business number. Static HTML files are generated and will be overwritten on rebuild. The included fonts and SVG map have license files in public. Review the map boundaries and administrative divisions before publishing.

## Local demo
Use sample details only. Opening files directly saves a draft in localStorage. With the Node preview server, enquiries are saved to the enquiries directory as JSON after step one and updated after step two. No email, CRM or automatic WhatsApp messages are sent. The server is for local testing only. To repeat browser tests, install Playwright with npm install --no-save playwright and run node test.cjs with Chrome installed.

## Before going live
Replace the concept slideshow with consented footage, review the illustrated timestamps and add approved stories, prices, team details and contact information. Have ritual descriptions, map and policies reviewed. Configure production hosting, CMS and consent workflow, secure enquiry delivery and retention, spam prevention, social accounts, metadata for the final domain and consent-aware analytics. Test mobile performance and accessibility on real devices.

## Artwork
The built-in image generation tool produced original preview assets. The WebP exports are in public. The prompts follow.

1. hero.webp

Create a single breathtaking photoreal luxury Indian wedding editorial photograph, cinematic wide landscape 16:9 full bleed, no text. Right weighted composition for website background. At x=72% a beautiful laughing Indian bride and handsome groom in their late 20s leaning close, noses almost touching, both looking down laughing with joy during a flower shower at sunset, facing each other in profile, framed waist up close, groom on left in richly detailed cream embroidered sherwani and ivory turban, bride right in deep sindoor red gold embroidered bridal lehenga and translucent flowing red veil, exquisite gold matha patti, nath and jewelry, richly detailed garlands of white jasmine and crimson roses. Their faces around y=37%, generous headroom. A few scattered rose petals suspended in the warm amber light. Rich shadowy out of focus Rajasthani palace arches, glowing tiny warm fairy light bokeh and dark burgundy floral decor filling the ENTIRE LEFT 48% of photo as dark negative space, no people on left. Golden hour sunlight from behind couple upper right gives a gorgeous soft rim light through veil. Intimate candid emotion, natural detailed skin textures, deep warm film colors, subtle grain, Vogue India, authentic luxurious photography. No typography or graphics.

2. udaipur.webp, goa.webp, bride.webp, fire.webp

A full bleed photo contact sheet in perfectly equal 2 columns and 2 rows without borders gutters or text, landscape overall 3:2. Four exquisite editorial luxury Indian wedding photos with warm natural light, rich colors, cinematic fine film grain, authentic, premium Vogue India. Top left: sunset in Udaipur lake palace, ornate ivory chhatris and palace on lake with boats, pink bougainvillea. Top right: an empty luxurious open air Indian wedding mandap decorated in pastel pink flowers overlooking turquoise Goa beach ocean framed by palm trees at golden hour. Bottom left: close up candid emotional photo of Indian bride in red with exquisite gold jewelry and henna hands adjusting her earrings in profile, on right half, left background dark blurred fairy lights. Bottom right: wide view from behind of an Indian bride in deep red veil and groom in ivory seated at night at a lavish red rose and marigold mandap with glowing sacred fire, on right half of photo, deep shadows, golden bokeh lights everywhere. No words.

3. jaipur.webp, kerala.webp, lonavala.webp, alibaug.webp, mahabaleshwar.webp, rishikesh.webp

Landscape 3:2 perfectly regular contact sheet of SIX individual editorial travel photographs in 2 columns 3 rows, equal sized tiles edge-to-edge with no gutters, no text. Luxury Indian wedding venue locations photographed at warm golden hour, highly realistic architectural photography, no people, no labels. Row 1 left: Jaipur beautiful terracotta pink Rajput palace courtyard with ornate arches and flower garlands; row 1 right: Kerala backwaters with houseboat and palms. Row 2 left: Lonavala dramatic misty green rolling hills seen from resort with white floral mandap. Row 2 right: Alibaug elegant private villa gardens with fairy lights for wedding dinner by sea. Row 3 left: Mahabaleshwar colonial hill cottage among woods with red roses. Row 3 right: Rishikesh Ganges river turquoise mountain valley with distant temples and suspension bridge. Each of 6 pictures same width and height. No typography.

4. public/arch.webp

The homepage uses CSS 3D transforms with an independent SVG halo, portrait, illustrated frame and animated doors. The component source is invitation.cjs and its behaviour and styling are in public/invitation.js and public/invitation.css. The built-in image generation tool used the following prompt for the frame.

Create a single ultra luxurious Indian paper sculpture pop-up wedding invitation arch FRAME isolated on transparent background, landscape 5:4. Front orthographic view, perfectly symmetrical, entire object visible. Central HUGE EMPTY TRANSPARENT OPENING intended as a cutout for inserting a photo later. The opening is a vertical Rajasthani cusped scalloped arch, open all the way down to the steps, measuring 60% of total image width and 80% of height. Surrounding this see-through opening a gorgeous thick deeply dimensional multi-layered scalloped arch in antique brushed gold foil filigree, oxblood burgundy velvet and warm ivory embossed paper. Architectural crown with tiny finial. Small ornate carved pale blush Jaipur palace towers and chhatris in several diminishing tiers extending outward like wings on either side behind the arch. Foreground: Lush cascading dense clusters of intricate 3D hand-crafted paper flowers, rich wine red and dusty rose pink peonies, peach roses and muted sage green and gold leaves embracing both lower sides and partially growing up the sides. A few steps of shallow semicircular cream and gold stairs at bottom middle, no tall base, minimal. Premium physical miniature photorealistic studio render, luxurious soft directional light from upper left, rich warm contact shadows between paper layers, insanely fine detailed Indian craftsmanship like Sabyasachi. No lettering, no couple, no background, no sky. Both interior arch and outside silhouette transparent. Frame fills canvas edge to edge with tiny safe margin.
