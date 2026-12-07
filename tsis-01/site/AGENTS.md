# Site instructions

## Scope
Maintain the original static portfolio in this folder. Do not invent biographical claims or turn the future travel website idea into a completed-project claim. Never add student ID, home address, phone number, grades, documents, credentials, or unapproved third-party content.

## Commands
- `python3 -m http.server 8000` — serve this folder locally.
- From `tsis-01/`: `python -m unittest discover -s tests -p test_site.py -v` — run local site checks.
- From `tsis-01/`: `python tests/check_tsis.py` — run the provided assignment checker.

## Conventions
- Keep layout in `index.html`, styles in `assets/css/site.css`, locale dictionaries in `assets/data/translations.js`, and behavior in `assets/js/site.js`.
- Locale keys must match across `kk`, `ru`, and `en`.
- Use UTF-8, semantic HTML, accessible button/link labels, visible focus, and responsive CSS.
- Keep the site static and dependency-free. Do not add remote scripts or fonts.

## Acceptance criteria
- The language switch updates content and metadata and preserves the current URL section.
- The page works from 320 CSS px through desktop, with body copy at least 16px.
- The travel website stays labelled as a future idea; no invented past work is added.
- No secrets or prohibited personal details appear in site files.
