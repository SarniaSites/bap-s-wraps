# Bap’s & Wraps — website

One-page site for Bap’s & Wraps (deli, takeaway and world food supermarket at Grandes Rocques, Guernsey). Plain HTML + Tailwind CSS v3, compiled with `npm install && npm run build`. No frameworks, no CDNs, all paths relative.

```
index.html              the whole site (header, hero, deli, supermarket + shelf tabs, Izzy, photos, reviews, find us + map, form)
thanks.html, 404.html   form thank-you page and not-found page
assets/css/styles.css   compiled Tailwind (committed; don't edit by hand)
assets/js/main.js       menu, header, hero entrance, reveals, opening hours / open now, shelf tabs, lightbox, map, form checks
assets/fonts/           self-hosted Big Shoulders Display + Karla (woff2) with OFL licences
images/brand/           logo (round crop of their own logo, WebP)
images/work/            photos, each as name.webp (large) + name-sm.webp (~700–900px)
images/                 favicons, og-image.jpg (1200×630 share card), site.webmanifest
src/input.css           Tailwind source: @font-face, components, motion
tailwind.config.js      brand colours (by role, with where each was sampled) and fonts
_shots/                 screenshots for the team (not published)
_fb-pack/               the Facebook source pack (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#242121` | Text, dark bands, header (logo background) |
| action | `#f8d385` | Call / Directions buttons, phone links on dark (logo gold lettering) |
| brass | `#b69b67` | Drawn lines, rules, the “2pm” outline, quote mark (logo filigree) |
| umber | `#685638` | Links and small labels on paper (logo shadow tone) |
| ribbon | `#bfa13a` | Top strip on the shelf price tickets (ribbons on their shelf posts) |
| paper | `#f7f2e9` / `#ece3d2` | Warm off-white grounds |

Fonts: **Big Shoulders Display** (display; condensed shop-sign lettering like their shelf posts) and **Karla** (body), both OFL, self-hosted.
Logo: **not redrawn.** The source is 480 px, which is sharp at every size used (max 72 px). Its script lettering can’t be traced faithfully without the original font, so the real logo is used as a round crop. Ask the client for the original file before going live.

## Editing

- **Text:** `index.html`. Sections are marked with `<!-- ===== ... ===== -->` comments.
- **Colours / fonts:** `tailwind.config.js`, then `npm run build`.
- **Shelf products:** in `#shop`, each country is a `role="tabpanel"` with a `<ul class="shelf">`. Copy an `<li class="item">`, change the photo, name, country and price.
- **Gallery:** in `#photos`, each photo is a `<button data-full="images/work/NAME.webp">` with an `<img>` (the `-sm` file) and a `<figcaption>`. Classes `g-big`, `g-tall`, `g-wide` set the tile size on desktop.
- **Adding a photo:** save `name.webp` (~1400px wide) and `name-sm.webp` (~700px) in `images/work/`.
- **Opening hours:** the `#hours` list. Each `<li>` has `data-day` (0 = Sunday), `data-open`, `data-close`; the “Open now” line in the hero and Find us is worked out from these. The hot food times (2pm, 1pm Sunday) are in `main.js` (`hotEnd`). Also update the footer and JSON-LD.
- **Map:** loads Google Maps when the visitor scrolls near it (or taps “Show the map”); the coordinates are in `data-src` on `#map`.

## Going live — checklist

- [ ] Reviews section uses 4 real reviews from the page (first name + initial, trimmed). Get the client’s OK to use them, or swap/remove.
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, `_next`
- [ ] Switch the form from the team’s email to the client’s and activate FormSubmit
- [ ] Confirm phone/email; get the client to sign off the deli wording and the shelf prices (taken from their shelf-spotlight posts; prices may have changed)
- [ ] Ask for the original logo file
- [ ] Assumptions: the deli list comes from posts and reviews (baps and wraps, specials, pulled pork, salad boxes, sausage rolls, rice and chicken); the gallery captions are plain descriptions of their own photos; the KlipDrift brandy poster, the “2 years” graphic, the Blue Chicken House logo and the “Delivery updates” notice were left out
- [ ] Left out as out of date or not useful: the World Kindness Day offer (only mentioned as a story), Christmas chocolate promo wording, the Stories update notice
- [ ] Optional: transfer the repo to the client’s own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
