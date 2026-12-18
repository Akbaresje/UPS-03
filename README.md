# PT Unggul Pawenang Sentosa — Website

Static, bilingual (ID/EN) marketing site for PT Unggul Pawenang Sentosa (UPS), an
Indonesian electromechanical services company for electric motors, generators, and
transformers.

No build step, no framework, no dependencies. Open `index.html` in a browser or upload
the folder to any static host.

---

## Quick start

**Option 1 — open the file**

Double-click `index.html`. Everything works from `file://` except the Google Maps embed
on the contact page, which browsers may block for local files.

**Option 2 — local server (recommended)**

```bash
# from this folder
python -m http.server 8080
# then open http://localhost:8080
```

```bash
# alternatives
npx serve .
php -S localhost:8080
```

---

## Structure

```
.
├── index.html            Home: hero, credentials, process, services, projects, history, CTA
├── about.html            Company story, vision & mission, milestones, facilities, HSE
├── services.html         Six services with scope, test methods, and capability lists
├── projects.html         Filterable project portfolio, documentation gallery + client list
├── contact.html          Contact channels, offices, map, quotation form (WhatsApp / email)
├── privacy.html          Privacy policy (ID/EN)
├── 404.html              Not-found page (root-relative links)
├── assets/
│   ├── css/style.css     Single stylesheet: fonts, tokens, layout, components, responsive, print
│   ├── js/site.js        Language toggle, header, mobile menu, hero slideshow, reveal, filters, form
│   ├── fonts/            Self-hosted Inter and Space Grotesk (woff2, latin + latin-ext)
│   ├── docs/             UPS-Company-Profile-2026.pdf (optimised company profile download)
│   └── img/              Photos from the company profile (optimised JPG), galeri/ (project documentation, 70 JPG), apple-touch-icon.png
├── docs/research.md      Source inventory + competitor research notes
├── robots.txt
└── sitemap.xml
```

Every page shares the same header, mobile drawer, footer, and floating WhatsApp button.
When you change navigation or contact details, update every HTML file (the markup is
intentionally duplicated — there is no templating layer). `privacy.html` and `404.html`
were generated from the same shell as the other pages; keep them in sync too.

---

## Bilingual content (ID / EN)

Indonesian is the default and lives directly in the HTML. English is stored on the same
element in a `data-en` attribute:

```html
<h2 data-en="Keeping your critical machines running.">
  Menjaga mesin-mesin kritis Anda tetap beroperasi.
</h2>
```

`assets/js/site.js` swaps `innerHTML` between the original Indonesian markup (cached in
`data-id-html` on first run) and the `data-en` value. The choice is persisted in
`localStorage` under `ups-lang` and applied on every page load.

Other supported attributes:

| Attribute | Purpose |
| --- | --- |
| `data-en` | Replaces the element's inner HTML |
| `data-en-placeholder` | Form input placeholder |
| `data-en-aria-label` | Accessible label |
| `data-title-id` / `data-title-en` | `<html>`: page title |
| `data-meta-id` / `data-meta-en` | `<html>`: meta description |

Rules when adding content:

1. Put the Indonesian text between the tags, English in `data-en`.
2. Escape `&` as `&amp;` and never nest an element that has `data-en` inside another
   `data-en` element — the parent swap would discard it.
3. Keep numbers and units identical in both languages; only prose should differ.
4. Do not translate company names, product names (SFRA, ELCID, DIRANA), or units.

---

## Editing guide

**Add a project** — in `projects.html`, copy an `<article class="proj-card">` block and
set `data-cat` to one of `motor`, `transformer`, `assessment`, `epcc`. The filter buttons
(`.filter[data-filter]`) and `site.js` pick it up automatically. Keep `data-reveal` for
the scroll animation and `data-delay="1|2"` for staggering.

**Add a service** — in `services.html` add an `<article>` with a matching `id`, then add
a link to `.svc-nav` (side navigation) and to the Services column in every footer. The
scrollspy highlights whichever section is in view.

**Images** — place files in `assets/img/`, use lowercase hyphenated names, always provide
`alt` text, and add `loading="lazy"` to everything below the fold.

**Documentation gallery** — in `projects.html` (section after the project cards), each
`<section class="gallery-group" data-cat="...">` holds one project's photos. Use the same
`data-cat` values as the project cards so the filters also apply to the gallery. Keep photos
to about 1200 px on the long side and JPG quality ~80.

**Colours and type** — all design tokens are at the top of `style.css`
(`--green`, `--orange`, `--navy-950`, `--font-display`, `--font-body`). The brand green
is `#45c34a`, the accent orange `#f58220`.

---

## Motion

All motion is CSS/JS only, no library. Everything respects `prefers-reduced-motion`
(transitions collapse to ~0 ms, the hero stops auto-advancing, counters show final values).

- **Page transitions** — every internal link fades a full-screen curtain in for ~190 ms
  before navigating (`initPageTransitions()` in `site.js`), and the next page fades its
  content up. External links, `mailto:`/`tel:` and same-page anchors are skipped.
- **Hero slideshow** — the four `.hero-slide` images in `index.html` rotate every 6.5 s.
  A pause/play button (`.hero-pause`, `#heroPause`) sits at the end of the slide dots and
  stops both the timer and the progress bar; it is hidden under reduced motion. Add or
  remove `<img class="hero-slide">` plus a matching `.hero-slidebtn` and the script
  adapts. Change `6500` in `initHeroSlides()` and the `6.5s` in `.hero-slidebtn.is-active span`
  to retune.
- **Number counters** — elements `.hero-stat b`, `.page-hero__meta b` and `.stat-row b` count
  from 0 on first view. Suffixes like `+`, `MVA` or `kV` are kept, decimals follow the
  source (`13,2` stays `13,2`). Ranges such as `20-40 kV` are left static.
- **Language fade** — switching ID/EN fades `main` and the footer out, swaps the copy,
  then fades back in.
- **Section accents** — a thin green gradient seam on every `.section` plus soft green
  radial glows on `--paper2` and `--dark` sections.

---

## Contact form

There is no backend. On submit, `site.js` validates the fields, builds a formatted
message, and opens WhatsApp (`wa.me/62818116968`) with the text prefilled. If the pop-up
is blocked (common in in-app browsers), it falls back to opening WhatsApp in the same tab.
A second button, "Kirim via email" (`#formEmail`), opens the visitor's email app with the
same message addressed to `sales@upscompany.co.id`. The form also has a `mailto:` action
so it still does something when JavaScript is off. The message field is capped at 1500
characters (`maxlength`) so the WhatsApp URL stays valid. To switch to a form service
instead, replace the `window.open(...)` call in `initForm()` with a `fetch` to your endpoint.

---

## Accessibility and performance notes

- Skip link, visible focus states, `aria-expanded` on the mobile toggle, `aria-pressed`
  on the language switch and filters, and labelled form fields. The mobile menu keeps
  keyboard focus inside the toggle and the menu while open, closes on Escape, and returns
  focus to the toggle. The hero slideshow has a pause button.
- Head metadata: every content page has a `title`, meta description, `canonical`,
  Open Graph and Twitter Card tags (absolute URLs on `https://upscompany.co.id`), and an
  Organization JSON-LD block. `404.html` is `noindex`. Each page has an
  `apple-touch-icon.png`.
- Scroll-reveal animations are progressive enhancement: a `<noscript>` block makes all
  `[data-reveal]` elements visible when JavaScript is off.
- Images referenced by the pages total about 1.4 MB, plus about 11.7 MB for the documentation
  gallery in `assets/img/galeri/` (70 JPG, longest side 1200 px, quality 80). Below-the-fold images are lazy-loaded.
  The company profile PDF (`assets/docs/UPS-Company-Profile-2026.pdf`, ~3.3 MB) is a
  download only, linked from the footer and the About page CTA.
- Fonts (Inter and Space Grotesk, latin + latin-ext woff2) are self-hosted under
  `assets/fonts/` and declared with `@font-face` at the top of `style.css`. There are no
  requests to Google Fonts.

---

## Deployment

The site is plain files, so any static host works:

- **Netlify / Vercel / Cloudflare Pages** — drag the folder in, or connect the repo with
  no build command and `/` as the publish directory.
- **cPanel / shared hosting** — upload the folder contents to `public_html`.
- **GitHub Pages** — push to a repository and enable Pages on the branch root.

### Deploy checklist

1. The canonical tags, Open Graph URLs, JSON-LD, `sitemap.xml`, and `robots.txt` already
   point to `https://upscompany.co.id`. Deploy this site to that domain when the old
   website is ready to be replaced. If you test on a temporary domain first, expect search
   engines and social previews to keep referring to `upscompany.co.id`.
2. Upload everything except `README.md` and `docs/` (those are fine to publish, just not
   needed). Keep the folder structure: `assets/docs/` and `assets/fonts/` are linked.
3. Make sure the host serves `404.html` for unknown paths (automatic on Netlify, Vercel,
   Cloudflare Pages, GitHub Pages, and most cPanel setups; Apache needs
   `ErrorDocument 404 /404.html`).
4. After the domain is live, submit `https://upscompany.co.id/sitemap.xml` in Google
   Search Console and check a page in the Rich Results Test for the Organization JSON-LD.
5. If the domain ever changes, search and replace `https://upscompany.co.id` in the HTML
   files, `sitemap.xml`, and `robots.txt`.

---

## Content sources

All technical claims, figures, project references, addresses, and certification dates
come from:

- `UPS_Compro_Jul2026_Rev.02.pdf` — company profile, 25 pages
- `https://upscompany.co.id/` — existing site (structure and contact details)

No capabilities, capacities, or client names were invented. See `docs/research.md` for
the extracted inventory and the competitor review that informed the page structure.

---

## Known limitations

- Google Maps embed requires a network connection and may be blocked on `file://`, by
  ad blockers, or in networks that restrict Google.
- The language toggle stores a preference per browser and swaps text in place; there are
  no `/en/` URLs, so English pages are not separately indexable and search engines see
  only the Indonesian text. If SEO for English becomes a priority, split each page into
  `index.html` and `en/index.html` and add `hreflang` tags.
- Project photography is low-resolution in places because it comes from the PDF (some
  source images are 430–600 px wide). Replace with original high-resolution photos when
  available.
- There is no analytics script, so visits and form clicks are not measured.
