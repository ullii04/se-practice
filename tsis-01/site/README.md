# Open route notes

An original trilingual personal portfolio for Elshibai Ulzhalgas. It uses static HTML, CSS, and JavaScript, with separate Kazakh, Russian, and English copy. The travel website is clearly marked as a future idea and is not presented as completed work.

## Run locally

From this directory, start Python's static server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Use the language buttons and page anchors to explore the page.

## Deploy

Upload the contents of this directory to the document root of a free InfinityFree subdomain. Enable the free SSL certificate in the account panel and use the HTTPS URL. Do not upload account credentials or private data.

## Conventions

- Keep user-visible copy in `assets/data/translations.js`; all locales must have matching keys.
- Keep behavior in `assets/js/site.js` and presentation in `assets/css/site.css`.
- Use semantic HTML, accessible names, visible focus styles, and the existing responsive breakpoints.
- Add no remote scripts, fonts, analytics, personal contact details, or unlicensed assets.
- The portrait has not been supplied; the page uses an original CSS route illustration.

## Acceptance criteria

- All page copy and metadata exist in `kk`, `ru`, and `en`.
- Language changes preserve the current section and update the document language/title/description.
- The future travel-site idea remains labelled as unfinished.
- At 320 CSS px and wider, the page has no horizontal overflow.
- The page remains usable by keyboard and respects reduced-motion settings.

## Third-party material

None. The page uses system fonts and original CSS artwork.
