# Emancipation Impact Network — website

Plain HTML / CSS / JS. No build step, no Node, no install.

- **Live preview:** https://maceagon.github.io/emancipation-impact-network/
- **Final address (once DNS is connected):** https://emancipationimpact.network/

Every push to `main` redeploys the site on GitHub Pages within a minute or two.

## Run it locally

Either right-click `index.html` in VS Code → **Open with Live Server**, or from
this folder run:

```bash
python3 -m http.server 8000
```

and open http://localhost:8000.

## Logo and favicon

- **Nav logo** — `img/web-banner.png`, a tight crop of `Web Banner 2.png` (its
  green is exactly the nav's `#03854C`, so the edges are invisible). Shown 56px tall.
- **Favicons** — the white EIN mark (`Logo_Half_White.png`) on brand green:
  `img/icon-32.png` (browser tabs), `img/apple-touch-icon.png` (180px, iPhone
  home screen) and `img/icon.png` (512px).

The source files live in `~/Downloads/Graphics/`. Note the transparent
`Logo_Full_White` uses an older tagline ("Empower. Unite. Liberate."); the
banners and site footer use "Decentralizing power. Centering people."

## Files

```
index.html          homepage: hero, Our Work, Mission
about.html          about, why we exist, contributors
manifesto.html      the full manifesto
peer-pal.html       penpal program + Typeform sign-up link
resources.html      books, films and podcasts
support.html        donation page (PayPal)
contact.html        email + WhatsApp community
css/styles.css      ALL styling — palette, type, layout, responsive
js/components.js    shared nav + footer — edit once, updates every page
img/                page illustrations and headshots
img/resources/      cover / poster / artwork for each resource card
img/share/          1200×630 images used for link previews
```

## Images

- **Page illustrations** (`img/homepage.webp`, `about-page.jpg`, `manifesto.jpg`,
  `night-on-the-yard.jpg`, `peer-pal.jpg`, `who-does-this-serve.jpg`) are
  1376×768. To swap one, replace the file with the same name and size.
- **Resource images** are small JPEGs (about 20 KB each), stored here rather than
  loaded from other sites so the page stays fast. For a new resource, add an
  image to `img/resources/` around 520px tall (or 960px wide for a video still)
  and copy an existing card in `resources.html`. Add `resource-card__media--wide`
  to the card's media `div` for 16:9 video stills so they fill the frame.
- **Headshots** display as 160px circles; around 480px is plenty.

## Link previews

Each page has Open Graph tags in its `<head>`, so links shared on iMessage,
WhatsApp, Facebook, etc. show a title, description and image. They use the
final `https://emancipationimpact.network/` address, so previews start working
fully once the domain is connected. If you add a page, copy the tag block from
an existing page and update the title, description and URL.

## After editing CSS or JS

Pages load `css/styles.css?v=5` and `js/components.js?v=5`. When you change
either file, bump the number (`v=6`, …) in every HTML file so visitors' browsers
fetch the new version instead of a cached one.

## Adding a new page

Copy `about.html`, rename it, change the title, description, preview tags and
content. The nav and footer come in automatically via `js/components.js`.

To add it to the nav, open `js/components.js` and add one line to `NAV_LINKS`:

```js
{ label: "Donate", href: "donate.html" },
```

That updates the nav AND footer on every page at once.

## Connecting the custom domain

The domain is registered at GoDaddy. It currently forwards to the old Webflow
site, and email runs through Microsoft 365.

1. **GitHub** — repo **Settings → Pages → Custom domain**: enter
   `emancipationimpact.network` and save.
2. **GoDaddy** (Domain → DNS):
   - Turn off any **Forwarding** on the domain.
   - Delete the existing `@` **A** records (`15.197.225.128`, `3.33.251.168`).
   - Add four `@` **A** records: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`.
   - Point the `www` **CNAME** to `maceagon.github.io`.
   - **Leave the MX and TXT records alone** — they keep email working.
3. **Wait** for DNS (usually under an hour, up to a day), then tick
   **Enforce HTTPS** in **Settings → Pages**.
4. **Recommended:** in your GitHub *account* settings → **Pages**, verify the
   domain so no one else can claim it.

Once it's live, the Webflow plan can be cancelled.

## Palette

Green `#03854C` · Light green `#73BB9C` · Cream `#FCF7F0` · White `#FFFFFF`
Fonts: Merriweather (serif headlines) + Inter (sans body), loaded from Google Fonts.
