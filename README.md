# Bap’s & Wraps — website

Single-page site for Bap’s & Wraps (deli, takeaway and world food supermarket at Grandes Rocques, Guernsey). Plain HTML + Tailwind CSS v3, compiled with `npm install && npm run build`. No frameworks, no build step beyond Tailwind, all paths relative.

```
index.html              the whole site, sections split by comment banners
thanks.html, 404.html   form thank-you page and not-found page
assets/css/styles.css   compiled Tailwind (committed, don't edit by hand)
assets/js/main.js       menu, header, live open/hot-food status, world aisle explorer, lightbox, form checks
assets/fonts/           self-hosted Caprasimo, Albert Sans, Kalam (+ OFL licences)
images/brand/           logo.svg (full logo, traced) and mark.svg (round medallion)
images/work/            photos, each as name.webp (~1600px) + name-sm.webp (~800px)
images/                 favicons, og-image.jpg, site.webmanifest
src/input.css           Tailwind source, @font-face, keyframes, the shelf/ticket/scallop styles
tailwind.config.js      brand colours (by role, with sources) and fonts
_shots/                 screenshots for the team (not published)
_fb-pack/               the Facebook source pack (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#242121` | Text, dark bands (logo background) |
| action | `#f8d385` | Call / Send buttons only (logo gold) |
| accent | `#9a7216` | Ticket labels, icons, steam, handwritten notes (ochre from their shelf-spotlight posts) |
| brass | `#b69b67` | Route line, rules, line-art (logo mid-gold) |
| support | `#685638` | Reviews band, shelf plank (logo shadow tone) |
| surface | `#f8f2e6` / `#efe4cf` / `#fdfaf3` | Paper grounds tinted toward the logo gold |

Fonts: **Caprasimo** (display), **Albert Sans Variable** (body), **Kalam** (handwritten captions, after the notes the team writes on the bags). Logo: the 480px Facebook logo was traced to a clean SVG (same lettering, filigree and colours), not redrawn.

## Editing

- **Text:** edit `index.html`.
- **Colours / fonts:** edit `tailwind.config.js`, then `npm run build`.
- **Add a photo to "Around the shop":** export `images/work/name.webp` (1600px) and `name-sm.webp` (800px), then copy one `<button class="gal ...">` in the Photos section and change `data-full`, `data-cap`, `src`, `alt`, `width`, `height`.
- **World aisle explorer:** each stop is a `<button role="tab">` on the route line and a matching `<div role="tabpanel">`. Each panel has up to four products: a `<figure class="shelf-item">` (photo, with a mobile ticket) and a matching `<li class="ticket">` under the shelf plank. Keep them in the same order.
- **Opening hours:** change the table in "Find us", the footer, the JSON-LD and the `sched()` function in `assets/js/main.js` (it drives the live "Open now / hot food until 2pm" badge, the steam on the hot food photos and the day bar).
- Run `npm run build` after any class changes.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's (bapsandwraps2025@gmail.com?) and activate FormSubmit
- [ ] Confirm phone and email; get the client to sign off the deli list and product wording
- [ ] Confirm the hours (Mon–Sat 7am–5.30pm, Sun 8am–1pm; hot food to 2pm, 1pm Sunday; deli closes 3pm Mon–Sat) are current
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

### Assumptions and things left out

- Deli items (filled hot and cold rolls, sausage rolls, BBQ chicken salad box, pulled pork, coleslaw and cheese) come from their posts and reviews; no prices are quoted in text (the product photos carry the prices from their own posts, which may be out of date).
- The map embed uses the coordinates from their Facebook page (49.48272, -2.5823); check the pin sits on the shop.
- Left out: the "2 years" anniversary graphic, the Christmas chocolate timing, the delivery-updates/Facebook Stories notice, the "Ready to serve" cartoon image, the KlipDrift brandy advert and the Blue Chicken House logo (a supplier, unconfirmed).
- No FAQ (not enough real questions answered in the pack); no before/after (not a visual-transformation trade).

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
