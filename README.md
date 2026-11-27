# Emancipation Impact Network — website

Plain HTML / CSS / JS. No build step, no Node, no install.

## Open it

Right-click `index.html` in VS Code → **Open with Live Server**.
That's it.

## Two things you need to add

1. **Logo** — drop `Web_Banner_2.png` into the `img/` folder and rename it to
   `img/web-banner.png`. It appears in the nav (top-left). Until then a text
   wordmark shows as a fallback.

2. **Cover image** (optional) — the hero shows a green "COVER IMAGE PLACEHOLDER"
   field. To use a real photo: put it at `img/hero.jpg`, then in `css/styles.css`
   find `.hero__media` and swap the `background:` line for:
   `background: url("../img/hero.jpg") center/cover no-repeat;`

## Files

```
index.html        homepage: hero + Mission section
manifesto.html    scaffolded — paste verbatim manifesto text here
about.html        placeholder
peer-pal.html     placeholder (will later link to the Typeform)
contact.html      placeholder
css/styles.css    ALL styling — palette, type, layout, responsive
js/components.js  shared nav + footer — EDIT ONCE, updates every page
img/              your logo + optional hero image go here
```

## Adding a new page

Copy `about.html`, rename it, change the title and content. The nav and footer
come in automatically via `js/components.js`.

To add it to the nav, open `js/components.js` and add one line to `NAV_LINKS`:

```js
{ label: "Donate", href: "donate.html" },
```

That updates the nav AND footer on every page at once.

## Palette

Green `#03854C` · Light green `#73BB9C` · White `#FFFFFF`
Fonts: Merriweather (serif headlines) + Inter (sans body), loaded from Google Fonts.

## Note on Live Server

The nav/footer injection uses `fetch`-free plain JS, but it does need to be served
over http — which is exactly what Live Server does. Opening the file directly via
`file://` also works here, but Live Server is smoother (auto-refresh on save).

## Later: moving to Next.js

When you outgrow this (10+ pages, dynamic content, contributors), the Next.js
version of this same design is a straight port — same CSS, same markup. Nothing
here is wasted.
