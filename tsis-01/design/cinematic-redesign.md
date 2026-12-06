# Cinematic Personal Homepage and Trip Lens — Design Draft

## Intent

Give Elshibai's existing truthful, trilingual Information Systems portfolio a stronger first impression. The classmate screenshot is a reference for intensity only; this design must not reuse its copy, person, image, layout, graphics, or code. Keep the author's warm palette preference visible within a cinematic presentation.

## Goals

- Make the first viewport memorable through scale, contrast, depth, and a distinct route motif.
- Present Elshibai by name, Information Systems, her wish to work in that field, and her interest in web graphics.
- Retain the honest future status of the travel website idea and the public GitHub contact.
- Preserve Kazakh, Russian, English, accessible controls, reduced-motion behavior, and a usable 320px mobile layout.
- Add one small, working, original interactive prototype so the page has a real new artifact grounded in the author's stated interests.
- Keep the static, dependency-free implementation safe for a free HTTPS host.

## Non-goals and anti-goals

- No cloned central cutout portrait, identical navigation, text, glow, stars, or composition from the reference image.
- No generated or stock person used to imply it is Elshibai.
- No invented projects, courses, hobbies, personal details, academic level, or location.
- No paid assets, external font, third-party script, analytics, form, or backend.
- No promise that deployment, portrait publication, translation review, or user testing has happened.
- Do not call the Trip Lens a machine-learning model: it is a transparent, deterministic weighted-score demonstration.

## Chosen approach

Use a cinematic editorial direction in an original “night route atlas” visual language: a deep cocoa/charcoal canvas, warm amber and muted copper highlights, paper-cream type, a restrained atmospheric glow, and an original topographic/orbit route illustration. Place a very large, left-aligned name and a short first-person field statement beside an abstract visual panel. Do not center a person in front of the name as in the reference. No location coordinate or fictional portrait should be shown; no photo was supplied, and this version works without one. Use a compact top navigation, clear language buttons, and generic route markers as a signature motif.

Below the hero, expand the story into a sequence of editorial sections with a distinct dark/copper rhythm and restrained route numbering:

1. **Why Information Systems:** explain the author's own motivation in fuller prose: she loves her major and believes it strengthens her learning ability, professional ability, and ability to work. State the real future goal—work in the Information Systems field—without inventing a narrower role.
2. **What I am curious about now:** database and data analysis, presented as interests the author shared. She says she has studied machine-learning models and sees how prediction can help with judgments; do not claim that she trained or deployed any model.
3. **How I learn:** say that she likes learning by doing and include her supplied example of understanding how frontend and backend parts cooperate and how to handle related problems while learning through website work. Do not invent the course or project name or place those problems specifically between the two parts.
4. **Visual work:** present her experience with posters and social-media graphics. The author says she considers several viewpoints and refines a design. Do not invent software, clients, publication or results; add no gallery until she supplies public-ready images.
5. **Trip Lens prototype:** label this as a new concept prototype made for this assignment. Visitors adjust three preference weights—budget fit, time flexibility, and discovery—and see three fictional trip-style cards rerank live. Use a deterministic weighted average of illustrative scores on a 1–5 scale and weights on a 0–5 scale. If all weights are zero, display a neutral prompt; ties share the same rank. Label figures as fictional, not current destinations, prices or travel advice, and say that it is not machine learning.
6. **A route ahead:** state that the full travel website has not been built and remains a future idea. End with the public GitHub link and privacy note.

Treat these chapters as one coherent personal story, not a generic skills-and-project card grid. The copy can be fuller and more specific by unpacking the author's own motivation, but cannot add unsupported facts just to fill space.

### Trip Lens behavior and data

- Example options are generic, fictional trip styles (“city textures,” “mountain air,” and “slow weekend”), not named real itineraries.
- Each option shows explicit fictional scores for budget fit, time fit, and discovery interest. The exact sample values are decorative demo inputs, not observations about real travel.
- Three native, keyboard-operable range controls (minimum 0, maximum 5, step 1) set the relative importance of these factors. Start all three at weight 3 so a ranked demo is visible immediately. On input, update normalized weighted averages and rank order in place; no page reload or network request.
- If all weights are zero, keep the cards visible with their fictional raw scores, remove rank labels, and show a neutral prompt to choose a priority. Never divide by zero.
- If scores tie, give tied cards the same rank and state the tie in the live summary; keep their original display order stable.
- A polite live summary explains the current leader or tie; status updates are exposed to assistive technology.
- Keep keyboard operation, visible focus, labelled controls, and a polite live summary; on small screens stack controls and cards without horizontal scrolling.
- Translation covers all visible labels, slider accessible names, option names, neutral/ranking/tie status, explanation and metadata in Kazakh, Russian and English.
- This is an honest new concept prototype built for the site; do not backdate it as prior work or imply the author trained an ML model.

These are implementation defaults selected after builder review: equal nonzero starting weights, neutral no-weight state, shared ranks for ties, and stable display order.

## Approaches considered

1. **Warm route archive:** keeps the pale paper mood but adds bold headings and richer collage. Strong continuity, but less of the cinematic shift requested.
2. **Cinematic dark homepage (selected):** introduces dramatic scale and lighting while retaining warmth in cocoa, amber, and cream. It needs careful contrast and a robust image-free layout.
3. **Directly imitate the screenshot:** rejected because the assignment prohibits very similar personal sites and it would copy another student's visual decisions.

## Constraints and implementation calls

- Rework existing vanilla HTML/CSS/JS only; no new runtime dependency.
- Preserve locale keys and JavaScript switching behavior; rewrite visible text only when needed and only from approved facts.
- The author's own portrait may be supplied later, but is not used in this revision. Keep the route artwork complete without it.
- Keep small text contrast at WCAG AA and keep all layout within the viewport at 320 CSS px.
- Add tests for score math, zero weights, ranking updates, locale completeness and the explicit fictional/non-ML explanation.
- Update wireframes and the report's visual decisions to match the final implementation; report browser/test results only after rerunning them.

## Remaining uncertainty for builder review

The portrait remains an optional future update. The abstract art is complete on its own. The builder may choose exact decorative geometry and transition details as long as the composition, privacy, contrast, and originality constraints above remain intact.
