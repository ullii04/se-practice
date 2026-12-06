# Routes in progress

An original trilingual personal portfolio for Elshibai Ulzhalgas. It uses static HTML, CSS, and JavaScript, with separate Kazakh, Russian, and English copy. The full travel website remains a future idea. **Trip Lens is a new, small prototype made for this assignment**, not an older portfolio project.

The profile now includes the author's approved study context (KBTU, third year, Information Systems) and personal interests: programming, data, machine learning, languages, dancing, hiking, socializing, and social/business events. These are presented as interests, not claims of expertise, fluency, event organization, or completed projects.

## Run locally

From this directory, start Python's static server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Use the language buttons and page anchors to explore the page.

In Trip Lens, the three sliders set preference weights from 0 to 5. Each fictional trip style has illustrative factor scores from 1 to 5. Its displayed match is the weighted mean `sum(score × weight) / sum(weight)`. If every weight is zero, the page shows a neutral prompt and does not rank options; equal results share a rank. These example styles and scores are invented for the interaction and are not real travel advice or machine learning.

## Deploy

Upload the contents of this directory to the document root of a free InfinityFree subdomain. Enable the free SSL certificate in the account panel and use the HTTPS URL. Do not upload account credentials or private data.

## Conventions

- Keep user-visible copy in `assets/data/translations.js`; all locales must have matching keys.
- Keep behavior in `assets/js/site.js` and presentation in `assets/css/site.css`.
- Keep the transparent Trip Lens score calculation and rendering in `assets/js/trip-lens.js`; keep all its labels, states and accessible names in the three locale dictionaries.
- Use semantic HTML, accessible names, visible focus styles, and the existing responsive breakpoints.
- Add no remote scripts, fonts, analytics, personal contact details, or unlicensed assets.
- The portrait has not been supplied; the page uses an original CSS route illustration.

## Acceptance criteria

- All page copy and metadata exist in `kk`, `ru`, and `en`.
- Study context and personal-interest copy are available in all three locales.
- Language changes preserve the current section and update the document language/title/description.
- The future travel-site idea remains labelled as unfinished.
- Trip Lens says its fictional values are illustrative and that the weighted score is not machine learning.
- Zero slider weights show a neutral state; tied scores share rank; keyboard sliders expose localized accessible names.
- At 320 CSS px and wider, the page has no horizontal overflow (recheck at exactly 320 CSS px after final browser preview).
- The page remains usable by keyboard and respects reduced-motion settings.

## Third-party material

None. The page uses system fonts and original CSS artwork.
