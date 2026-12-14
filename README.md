# Bap’s & Wraps — website

Draft site for Bap’s & Wraps, deli, takeaway and world food supermarket at Grandes Rocques, Guernsey. Plain HTML + Tailwind CSS v3 (compiled and committed), a little vanilla JS, self-hosted fonts. No frameworks, no runtime CDNs.

## Folder layout

```
index.html            the one-page site (hero, deli, world food shelf, photos, Izzy, reviews, hours + map, contact)
thanks.html           shown after the form is sent
404.html              not-found page
assets/css/styles.css compiled Tailwind (do not edit by hand; run npm run build)
assets/js/main.js     menu, hero entrance, header, reveals, world-food tabs, lightbox, opening hours, form checks
assets/fonts/         Alegreya + Alegreya Sans woff2, with OFL licences
images/brand/         logo.svg (redrawn from the Facebook profile picture), mark.svg (icon)
images/work/          photos as WebP, name.webp (large) + name-sm.webp (small)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source + component styles
tailwind.config.js    brand colours (named by role, with where each was sampled) and fonts
_fb-pack/             the Facebook source pack (not published)
_shots/               screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#242121` | Text, dark bands (logo background) |
| action | `#f8d385` | Call, Directions and Send buttons (logo gold lettering) |
| brass | `#b69b67` | Drawn lines, rings, rules (logo filigree) |
| umber | `#685638` | Links and small labels on light backgrounds (logo shaded gold) |
| paper | `#f7f1e6` | Page background (warm off-white tinted to the logo gold) |
| cream | `#fbf6ea` | Text on the dark bands (logo’s white “&”) |

Fonts: **Alegreya** (display, its calligraphic feel picks up the script logo) and **Alegreya Sans** (body), both OFL and self-hosted.
Logo: the Facebook profile picture was only 480px, so it was **redrawn as a clean SVG** (`images/brand/logo.svg`): same ring, “MADE WITH LOVE” arc, script lettering and colours, with the filigree simplified. Ask the client for their original logo file if they have one.

## Editing

- **Text:** edit `index.html` (and `thanks.html` / `404.html`). Styles only need a rebuild if you add new Tailwind classes.
- **Colours / fonts:** `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a photo:** save `name.webp` (about 1200–1600px wide) and `name-sm.webp` (about 600–800px) in `images/work/`, then copy one `<li>` in the “In the shop” gallery and change `data-full`, `data-cap`, `src`, `srcset` and `alt`. The lightbox picks it up automatically.
- **World food shelf:** each country is a `role="tabpanel"` block in the `#world` section. Each product is an `<li class="prod">` with a photo, name, short line and price. Remove the price line for items without a price.
- **Opening hours:** the `#hours` list in `index.html` (`data-open` / `data-close` drive the “Open now” line in the hero and the hours section), plus the top bar, the footer and the JSON-LD in `<head>`.
- **Map:** the Google Maps iframe in `#find` uses the pin coordinates from their Facebook page (49.48272, -2.5823). Check it lands on the shop.

## Going live — checklist

- [ ] Reviews: the four shown are real ones from their Facebook page (first name + initial). Confirm the client is happy to use them.
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, `_next` in the form
- [ ] Switch the form from the team’s email (`toby1@greggs.org`) to the client’s and activate FormSubmit
- [ ] Confirm phone (01481 258502), email (bapsandwraps2025@gmail.com) and hours; get the client to sign off the deli wording and the world food prices (taken from their shelf-spotlight posts, which will date)
- [ ] Check the map pin and the “Get directions” link land on the shop
- [ ] 404.html uses relative paths, so it is styled at the site root but not on deep paths; fine for Cloudflare Pages
- [ ] Assumptions and things left out: the deli items come from their posts and reviews (pulled pork wrap, filled rolls, sausage rolls, specials, BBQ chicken salad box); there is no menu or deli price list in the pack, so ask for one. Left out: the World Kindness Day post, the Christmas angle on the chocolate post (kept the products), the 2-year anniversary graphic, the “Ready to serve” cartoon image, the KlipDrift brandy post, the Blue Chicken House logo, review/follower counts. The shop’s Facebook Stories delivery updates are not mentioned.
- [ ] Optional: transfer the repo to the client’s own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
