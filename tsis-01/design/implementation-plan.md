# Cinematic Portfolio and Trip Lens Implementation Plan

> **For agentic workers:** Use `superpowers:executing-plans` to implement this plan task by task. Steps use checkboxes.

**Goal:** Replace the quiet cream portfolio presentation with the approved cinematic route-atlas design and add a truthful, trilingual Trip Lens prototype.

**Architecture:** Keep one dependency-free static page. Put copy in the existing locale dictionary, the presentation in the existing CSS, and the transparent Trip Lens scoring and accessible DOM updates in a focused JavaScript file. Keep sample trips local and explicitly fictional.

**Tech Stack:** Semantic HTML, CSS, vanilla JavaScript, standard-library Python and Node test harnesses.

**Spec:** `design/cinematic-redesign.md`.

## Global Constraints

- Support Kazakh (`kk`), Russian (`ru`), and English (`en`); all new visible and accessible copy exists in every locale.
- Do not claim the user's planned full travel website is already built.
- Trip Lens is a weighted-average demonstration, not machine learning.
- Every Trip Lens score is fictional and not a real destination, price, or recommendation.
- No remote scripts/fonts, credentials, third-party portrait, or runtime dependency.
- Maintain contrast, keyboard access, reduced-motion behavior, and no page overflow at 320 CSS px.
- Preserve existing locale-switch behavior and section hash.

## Review Focus

- All weights zero: neutral explanatory state, no division by zero or misleading rank.
- Tied options: shared rank with explicit localized tie text; stable card order.
- Locale changes: translate controls and results without resetting selected weights or page section.
- Long Kazakh/Russian copy at 320px: readable, wraps, and does not overflow.
- User-provided facts: describe interests and learning only; do not imply ML implementation or prior portfolio work.

---

### Task 1: Define and test Trip Lens scoring

**Files:**
- Create: `site/assets/js/trip-lens.js`
- Create: `tests/trip_lens_harness.cjs`
- Modify: `tests/test_site.py`

**Interface:** `window.TripLens.scoreOptions(options, weights)` returns `{ state, results }`; state is `ranked` or `neutral`. Results include each option's score and shared rank, stable in original order for ties.

- [x] Write failing tests for weighted default ranking, all-zero neutral state, and tied shared ranks.
- [x] Run the red suite before implementation; new behavior tests failed because the feature was absent.
- [x] Implement a normalized weighted average over the three 1–5 fictional factors; controls use weights 0–5 and default to 3 each.
- [x] Rerun the focused suite; verify the scoring cases pass.

### Task 2: Implement the cinematic page and localized interaction

**Files:**
- Modify: `site/index.html`
- Modify: `site/assets/css/site.css`
- Modify: `site/assets/data/translations.js`
- Modify: `site/assets/js/site.js` only if locale refresh requires a Trip Lens render hook
- Modify: `site/README.md`

**Interfaces:** Consume `window.TripLens.scoreOptions` from Task 1 and existing `window.SITE_COPY`; render with `textContent`, native labeled range inputs, and a polite result summary.

- [x] Add regression tests for matching locale keys, grounded copy, and labeled Trip Lens controls.
- [x] Implement six confirmed content elements: field motivation/goal, database/data-analysis interest, learning-by-doing website experience, poster/social-media design approach, Trip Lens, and the not-yet-built full travel-site idea.
- [x] Implement a dark cocoa/amber cinematic route-atlas visual with original CSS art; no photo or photo slot is included until the author supplies an image.
- [x] Add three localized fictional trip styles, factor values, weights, scores, zero-weight prompt, tie state, and live summary.
- [x] Verify browser locale changes translate the results and controls, and verify the neutral state at zero weights.
- [x] Run narrow mobile and desktop preview checks; exact `innerWidth=320` now has `documentElement.scrollWidth=320` and `body.scrollWidth=320`.

### Task 3: Trace, document, review, and publish the revised CP4

**Files:**
- Modify: `report.md` requirements, content inventory, design, language table, traceability, test, and AI/review sections as warranted
- Modify: `submission.yml` counts and checker results
- Modify: `AI_USAGE.md`
- Modify: `design/wireframe-desktop.svg`, `design/wireframe-mobile.svg`
- Modify: `design/cinematic-redesign.md`

- [x] Add a functional requirement, user story, and acceptance criteria for changing Trip Lens priorities and receiving deterministic localized results.
- [x] Add scoring/error/localization tests and trace them to the criterion; the local site suite now contains 27 assertions.
- [x] Record that the prototype is AI-assisted and authored now, uses illustrative fictional data and does not use ML.
- [x] Run the local site suite and assignment checker; record actual outputs and remaining failures. Submission validation runs after the report/branch hash is finalized.
- [x] Ask a fresh reviewer to inspect implementation; fix the verified list-order and readability issues, and record the evidence-based rejection of the recommendation to omit an author-provided fact.
- [ ] Commit the updated CP4 to the existing open PR; do not claim CP5 launch or merge.
