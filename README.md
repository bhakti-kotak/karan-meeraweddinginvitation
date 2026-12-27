# Karan & Meera — Wedding Website

A static site with no build step: plain HTML, CSS and JavaScript. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8765
```

## Deploy to Vercel

1. Push this folder to a GitHub repo, or run `npx vercel` from inside it.
2. In Vercel, use **Framework preset: Other**. Leave Build Command empty and set Output Directory to `.`.
3. `vercel.json` already handles clean URLs and caching. It also sends a `noindex` header, so search engines won't list the site (only people with the link find it). If you want the site indexed, remove that header and the `<meta name="robots">` tag in `index.html`.

After deploying, set `site.url` in the config to the live URL. That makes the invitation's Copy link and WhatsApp share use the correct address.

## Editing content

Everything lives in **`js/config/wedding.config.js`**: names, blessing, story, friends (“The guys”), events, venues, gallery, invitation text and footer.

- **Photos:** drop files into `assets/images/...` and set the matching `src` in the config. Any empty `src` shows a designed placeholder. Open the site with `?edit` (for example `index.html?edit`) to see which file path each placeholder expects.
- **Dates:** all functions are marked confirmed, so “Add to calendar” is shown. If a detail changes, set `confirmed: false` on that event to show a “To be confirmed” tag.
- **Venue directions:** a venue's `destination` field takes exact coordinates, for example `"23.0225,72.5714"`. Setting it sends Get directions to the precise spot. You can also fill in `city`, or paste a Google Maps share link into `mapsUrl`.
- **Music:** copy your audio file into `assets/audio/` under a new file name (an .mp3 of a few MB is ideal) and set `music.src` in the config to its path. It starts when a guest taps “Tap to enter” and loops from `music.startAt` seconds. It deploys to Vercel along with everything else. If the file is missing, the site stays silent. Only use music you have the rights to.
- **WhatsApp:** the invitation's WhatsApp button opens a chat with the number in `contact.whatsapp`.
- **Families:** edit the names under `invitation.families`.
- **Shreenathji image:** set `blessing.shreenathjiImage` if you want a picture instead of the peacock-feather motif.

## Brand

`js/components/logo.js` is the single source of the hand-drawn K&M monogram. After changing it, regenerate the favicon, app icons, OG image and SVGs in `assets/brand/`:

```bash
NODE_PATH=<node_modules with playwright + opentype.js> FONT_WOFF_DIR=<dir with cormorant-garamond woff files> node tools/export-brand.js
```

`tools/build-patterns.js` regenerates `css/patterns.css`.

## Notes

- The Chundri Vidhi venue was printed as “Parvan Party Plot, Parvan Party Plot”; the site shows Parvan Party Plot, 150ft Ring Road (same venue as the wedding).
- “Nilkhnat Party Plot” is spelled as printed.
- Neither venue lists a city. Adding `city` or `destination` makes the map links land precisely.
- The families' names on the invitation card are placeholders.


This is the **groom's side** (Kanani family, Junagadh) edition: functions, venues and families come from the Kanani family invitation. Edit `js/config/wedding.config.js`.
