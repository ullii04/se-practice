# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Elshibai Ulzhalgas  
**Group:** Monday 16:00–19:00  
**Date:** 2026-12-06

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex desktop using the free-use allowance specified for this assignment; no paid token/API purchase was made |
| Assistant (tool) | OpenAI Codex |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Planned: static HTML, CSS and JavaScript; no framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain: https://elshibai.great-site.net/; deployed 2026-12-07. The author confirmed access over HTTPS. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Classmates, instructors, collaborators and people interested in my Information Systems learning direction |
| User goals | Learn who I am, where and what I study, why I value Information Systems, what I enjoy in and outside class, what I want to explore next and how to reach my public GitHub profile |
| Scope | One responsive, single-page portfolio in Kazakh, Russian and English; semantic static site; safe public GitHub link; deployment target is a free InfinityFree subdomain over HTTPS |
| Constraints | Free services only; no credentials in Git; only facts I approved; no student ID, address, phone, grades or documents; ask permission for anyone else's information or image; preserve location on language switch |
| Risks | Public oversharing; inaccurate translation; invented claims about work; slow SSL activation; language overflow on phones; public repository makes report and submission metadata visible |
| Exclusions | Login, contact backend, analytics, paid domain or host, fabricated claims, third-party template, and describing the not-yet-built travel website as completed |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Present my name and approved personal introduction in Kazakh, Russian and English. |
| FR-02 | Explain my interest in Information Systems using only my approved statement. |
| FR-03 | Present my web visual-art interest without claiming unprovided tools, clients or results. |
| FR-04 | Show a travel website as a future exploration, clearly labelled as not yet built. |
| FR-05 | Provide section navigation with links to the matching content. |
| FR-06 | Provide a language switch on the page that retains the visitor's current section. |
| FR-07 | Update visible text, document language, page title and description for the selected locale. |
| FR-08 | Show a privacy note and a link to my public GitHub profile as the approved contact route. |
| FR-09 | Use an author-supplied portrait in the opening section and retain the route-atlas visual language in supporting artwork. |
| FR-10 | Explain the author's interest in databases/data analysis, machine-learning models she studied, learning-by-doing, and her poster/social-media design process without claiming unprovided mastery or tools. |
| FR-11 | Provide the Trip Lens prototype: adjust three preference weights and see a deterministic ranking of fictional route styles, with explicit neutral and tie states. |
| FR-12 | Present the author's approved university, study year and interests in technology, languages, movement and community in all three locales. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility, privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Support viewport widths from 320 CSS px through wide desktop without horizontal page scrolling. |
| NFR-02 | Usability | Keep primary navigation and language choices visible and use at least 16px body text. |
| NFR-03 | Accessibility | Use semantic landmarks, keyboard-operable links/buttons, visible focus, meaningful labels and reduced-motion support. |
| NFR-04 | Privacy | Do not publish student ID, address, phone, grades, documents or content about another person without permission. |
| NFR-05 | Security | Use static files only; include no credentials, login, third-party scripts or form endpoint. |
| NFR-06 | Performance | Require no runtime libraries or remote fonts; keep site assets under 25 MB. |
| NFR-07 | Maintainability | Keep locale strings separate from layout and document stable IDs, commands and acceptance criteria in `site/README.md` and `site/AGENTS.md`. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to read an introduction so that I understand the person behind the page. |
| US-02 | As a visitor, I want to understand why Information Systems matters to her so that I see her motivation. |
| US-03 | As a visitor, I want to see her visual-art interest and future travel-site idea so that I can understand her creative direction without mistaking plans for past work. |
| US-04 | As a multilingual visitor, I want to change the language so that I can read the page comfortably. |
| US-05 | As a mobile visitor, I want a layout that fits my phone so that I can browse without sideways scrolling. |
| US-06 | As a visitor, I want a safe way to contact her so that I can find her approved public profile. |
| US-07 | As a curious visitor, I want to adjust travel preferences so that I can understand how a transparent matching prototype reacts to different priorities. |
| US-08 | As a visitor, I want to know where and what she studies and what she enjoys outside class so that I can understand more of her everyday interests. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page is opened in a supported language | The visitor reads the opening section | The approved name and introduction appear in that language |
| AC-02 | US-02 | The visitor reaches the Information Systems section | They read its content | It expresses only the motivation the author provided |
| AC-03 | US-03 | The visitor reaches the creative/future section | They read the visual-art and travel-site text | The site labels the travel website as a future idea and does not imply it is completed |
| AC-04 | US-04 | A page section is currently visible | The visitor chooses another language | Translated content and metadata update and that section remains selected |
| AC-05 | US-05 | The viewport is 320 CSS px wide | The visitor browses all sections | Text and controls fit without horizontal page scrolling |
| AC-06 | US-06 | The visitor reaches the contact area | They activate the GitHub link | It opens the author's public GitHub profile with an accessible label |
| AC-07 | US-07 | The Trip Lens prototype is loaded | They adjust the weights, set all weights to zero, or create a tie | Fictional route styles rerank by weighted mean; zero weights show a neutral prompt, ties share a rank, and no real travel advice or machine learning is implied |
| AC-08 | US-08 | The visitor opens the page in any supported locale | They read the study-context and interests sections | KBTU, third-year Information Systems study and the author's stated interests are accurately shown in that language |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Baseline and privacy choices | FR-01–FR-09, AC-01–AC-06 | must | 1 | drafted from brief and author's answers |
| Sitemap, responsive wireframes, UML | FR-05–FR-07 | must | 1 | complete; revised to the personal route-journal design and Trip Lens |
| Static site and full translations | FR-01–FR-12 | must | 2 | implemented and deployed; author review of translation wording still needed |
| Local, browser, human and deployed checks | AC-01–AC-07, NFR-01–NFR-07 | must | 2 | local checks complete; author supplied live desktop, language and phone-width evidence; classmate feedback is recorded with its scope stated honestly |
| Portrait-led hero and final light palette | FR-09, NFR-01 | should | 2 | Added the owner-approved photo and changed the dark palette to light cream and copper after her feedback |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked* is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-06 | `ebdf5bcf5cd81bce22df6f2998e6e57a2ac7bbfe` | Public name, truthful content and contact preferences; author supplied them | Requirements baseline drafted and committed |
| CP2 Design | 2026-12-06 | `6c9ff9689abbf8a79cade6d181f9b467ec6fb1d8` | Visual direction; author approved the open route-notebook concept | Added sitemap, two responsive wireframes, sequence and component diagrams, architecture and trade-offs |
| CP3 Prototype | 2026-12-06 | `9b8d13108b38046f61d5d94b5c46ffeb2bad4132` | No additional question | Committed the first usable static output unchanged with the first prompt and 17 passing local checks. |
| CP4 Quality | 2026-12-06 | `62786c4af3ae9055a11ea2f1389f821515dcc4fc` | User approved the cinematic redesign and supplied KBTU, third-year status and additional interests | Added the study context and a dedicated interest chapter in kk/ru/en, updated both wireframes, and added regression coverage. The code commit is recorded here; follow-up commits align report and submission metadata. |
| CP5 Launch | 2026-12-07 | 5f923e0c02044d529d550598952de228c499f771 | The author supplied the public URL and live screenshots; she reported that the three locales and Trip Lens work and that a classmate found the site easy to use. | Deployed to the free InfinityFree subdomain over HTTPS; compressed genuine screenshots are included for desktop, three locales and phone width. The CP5 deployment and evidence commit is recorded above; a follow-up commit records the final report and validator state. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name and approved introduction | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied and approved for public website |
| Information Systems motivation and career direction | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; translated copy requires author's review |
| University, year and major | yes | yes | yes | Author's latest answer: KBTU, third year, Information Systems | Author explicitly supplied for publication |
| Technology, language, dance, hiking and social/business-event interests | yes | yes | yes | Author's latest answer in this conversation | Author explicitly supplied; no event organizer, language fluency or achievement claim added |
| Database/data-analysis interest and machine-learning study | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author says she studied models; no claim that she trained or deployed a model |
| Learning-by-doing story about understanding frontend/backend cooperation | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | General learning example; no invented course/project title |
| Poster and social-media graphic process | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; exact software/tools intentionally not named |
| Trip Lens interactive prototype | yes | yes | yes | New prototype built for this assignment | Fictional options and example scores; formula visible and clearly described as non-ML |
| Future travel-site idea (not completed) | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; explicitly labelled future idea |
| Route-journal CSS illustration and visual system | n/a | n/a | n/a | Created for this assignment; no third-party assets | Original CSS artwork; no external asset licence |
| GitHub contact link | yes | yes | yes | Author-selected public profile `github.com/ullii04` | Author explicitly approved this contact method |
| Portrait | n/a | n/a | n/a | Photograph supplied by Elshibai Ulzhalgas in this conversation | Owner-provided photo; approved by the owner for publication on her personal website |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name: Elshibai Ulzhalgas | public | The author supplied it for the public site. |
| Major: Information Systems | public | The author supplied it for the public site. |
| University: KBTU | public | The author explicitly supplied it for the public site. |
| Study year: third year | public | The author explicitly supplied it for the public site. |
| Interests: programming, data, machine learning, languages, dancing, hiking, socializing and business/social events | public | The author explicitly supplied these interests; the page presents them as interests, not expertise or achievements. |
| Professional aspiration and motivation | public | The author supplied it in her own words and approved its use. |
| Web visual-art interest | public | The author supplied it; no specific tools or outcomes are claimed. |
| Travel website | public (future idea only) | The author clarified it has not been built; label it as a future exploration. |
| Public GitHub profile | public | The author explicitly selected GitHub as her contact route. |
| Student ID | omitted | The assignment explicitly prohibits publishing it; the public submission template's field is left blank. |
| Home address, phone number, grades and documents | omitted | Unnecessary and explicitly prohibited. |
| Other people's personal details and photos | omitted | No permission has been requested or supplied. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Personal data becomes searchable in a public repository/subdomain | Publish only details I approved; omit student ID, address, phone, grades and documents; review all files before push |
| Copyright | A copied template, photo, icon or font is used without a suitable licence | Use original CSS artwork and system fonts; no third-party photographs or assets |
| False claims | A planned travel website or unspecified visual work is presented as an achievement | Label travel site as a future idea; describe only the skills and motivations the author actually supplied |
| Bias in generated text | AI adds stereotypes or inaccurate assumptions to translated biography | Translate the author's statement directly; ask her to review each language before claiming translation review is complete |
| Account security | Hosting or Git credentials leak through the public repository | Never put credentials in files; static site has no login or backend; owner handles account access privately |

### 3.4 Contact method

A link to the author's public GitHub profile (`https://github.com/ullii04`), selected by the author. It exposes only the public profile she chose and avoids publishing an email address, phone number or contact form data.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
One-page personal route journal
├── #top (brand link and language switch: kk / ru / en)
├── #about (portrait, introduction, and original route-inspired visual details)
├── #learning (Information Systems motivation, career goal, database/data analysis interest)
├── #learning-story (learning by doing; understanding frontend/backend cooperation)
├── #creative (poster and social-media graphics process)
├── #interests (KBTU third-year study context; technology, languages, dance, hiking and events)
├── #trip-lens (new interactive fictional travel-style matching prototype)
├── #next (a full travel website remains a future idea)
└── #contact (public GitHub profile and privacy note)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `wireframe-desktop.svg` |
| Mobile | `wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `sequence.mmd` |
| Structure | component | `components.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One semantic HTML page; sticky locale navigation; portrait-led hero with route-inspired visual details; Field note, Learning story, Creative process, Interests, Trip Lens, future idea and Contact sections; footer privacy note. CSS owns the visual system; `site.js` owns locale switching/metadata; `trip-lens.js` scores the fictional styles; `translations.js` owns all three language dictionaries. |
| Navigation | Same-page anchors; semantic navigation landmark; language switch stays in the header. |
| Language switching | JavaScript reads one of three separated dictionaries, updates marked text and document metadata, and restores the currently selected section after switching. |
| Storage | No database, account, cookies or persistent personal data. The page is static; current language/section may be represented in the URL only. |
| Trip Lens formula | For each fictional option, `sum(score × weight) / sum(weight)` across budget fit, time fit and discovery (scores 1–5, slider weights 0–5). Equal scores share a rank; zero total weight returns an unranked neutral state. Values are illustrative, not real destination data or the author's actual preferences. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | The first direction used a cocoa canvas, copper highlights, editorial typography and route-inspired artwork; after the author said it felt too dark, the final palette changed to light cream with copper accents | Keep the dark cinematic palette or use a conventional résumé layout | The story-led identity remains while the lighter page better matches the author’s preference; the author’s portrait now anchors the opening |
| 2 | One page with locale strings in one data module | Three copied language pages | Shared structure is easier to maintain and language switching retains the section; the client-side page needs careful locale rendering |
| 3 | System fonts, hand-authored CSS/SVG details, and the author-supplied portrait stored locally | Remote font/icon service or stock photography | No external font/image requests or tracking; the portrait is used with the owner’s explicit approval |
| 4 | Trip Lens uses transparent weighted averages over fictional values | Claim a trained ML recommender or add a dependency | Easy to explain and test; it demonstrates preference matching without pretending to be machine learning or real travel advice |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No third-party template, font, framework, icon set, image or JavaScript library used | Not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `9b8d13108b38046f61d5d94b5c46ffeb2bad4132` (CP3).

The first user prompt in this task was the assignment request quoted below. It is preserved here as the initial prompt; no separate raw assistant-turn transcript is available in the chat export.

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:
requirements, design, coding, testing, review and launch as one traceable process.
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.
A website without verifiable engineering evidence is incomplete. The report is Markdown in
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

BOUNDARIES
Truthful content, only what you want public. Never publish your student ID (not in the
subdomain either), home address, phone number, grades or documents. Permission before
publishing anyone else. Buy nothing: free hosting, free subdomain, free tokens.
"Do not copy! Both authors of Identical/very similar personal websites will be failed
from course." (course policy)

CHECKPOINTS (in this order; push each when it is ready; advice: message me in Teams with your PR link)
CP1 requirements: open the PR; report sections 2-3
CP2 design: sitemap, wireframes, two UML diagrams as source (section 4)
CP3 prototype: first version in site/, the first prompt and output (section 5)
CP4 quality: translations, traceability, 12+ tests, agentic review (6-8)
CP5 launch: HTTPS URL, tag, deployed checks, reflection (400-600 words) (9-10). THE DEADLINE, 11 Dec.

TASKS (README sections 5-12)
1. Requirements & Agile plan 5. Three-language experience
2. Content, privacy & ethics 6. Testing, security & quality
3. Design & UML 7. Repository, AI workflow & agentic review
4. Vibe-coded implementation 8. Deployment, launch & reflection (400-600 words)
Run python tests/check_tsis.py, fill submission.yml, run python tests/validate_submission.py.

DELIVERABLE
Branch: tsis-01
Folder: tsis-01/ at the top of your se-practice repository
Files: report.md, ai-evidence.md, AI_USAGE.md, submission.yml, site/, design/, evidence/, tests/
Commits: one or more per checkpoint, "tsis-01: CP<n> ...", authored by you
PR title: TSIS 01 - Personal Website (the public URL in the description's first line)
Leave the PR OPEN until it is graded. Do not merge it. No credentials anywhere.

DEFENCE (office hours, 11:00-14:00, about 5 minutes)
Mon 7 Dec if turned in by Sun 6 Dec, 23:59 - what you defend is what is graded
Sat 12 Dec everyone else
A task you cannot explain scores zero. No defence, no mark.

HOW TO SUBMIT
Click + Add work -> Link -> paste your PULL REQUEST url, then Turn in.

DEADLINE
Friday 11 December 2026, 23:59 (Almaty).
```

The generated first usable version is dependency-free semantic HTML/CSS/JavaScript. The detailed approved design and the author's later content answers were also in context: her name, Information Systems major, professional aspiration, web-graphics interest, future travel-site idea, light-brown/open visual preference and public GitHub contact. The two attached handout files supplied the full requirements. The author later supplied and approved her portrait for the public site.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Removed the starter `site/.gitkeep`; no unused libraries or build files remain. |
| Placeholder text | No `Lorem ipsum`, `TODO`, `FIXME` or sample-name strings found in `site/`; checked with `rg`. |
| Fabricated claims | None found when checked against the author's approved facts; the travel website is explicitly labelled as a future, unbuilt idea. |
| Exposed secrets | No credentials or prohibited data found by searching site files; site has no backend, form, or analytics. |
| Unnecessary packages | No packages or runtime dependencies are used. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About section link | navigation | Танысу | Обо мне | About |
| Major section link | navigation | Мамандығым | Моя специальность | My field |
| Interests section link | navigation | Қызығушылықтар | Интересы | Interests |
| Locale choices | button | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG |
| Form validation | validation | Қолданылмайды: дерек енгізетін форма жоқ | Не применяется: формы для ввода данных нет | Not applicable: there is no data-entry form |
| Page title | metadata | Elshibai Ulzhalgas — Ашық бағыт дәптері | Elshibai Ulzhalgas — Открытый маршрут | Elshibai Ulzhalgas — Open route notes |
| Introduction | content | Қызығушылықтың өз бағыты бар. Мен өз мамандығымды — ақпараттық жүйелерді жақсы көремін. | У любопытства есть свой маршрут. Я люблю свою специальность — информационные системы. | Curiosity has a route. I love Information Systems. |
| Motivation | content | Болашақта немен айналыссам да, осы негіз мені алға жетелейді деп сенемін. | Верю, что эта база поможет мне двигаться дальше, чем бы я ни занималась в будущем. | I believe that foundation will help me go further, whatever I choose next. |
| Career direction | content | Болашақта ақпараттық жүйелер саласында жұмыс істегім келеді. | В будущем я хочу работать в сфере информационных систем. | I want to work in Information Systems in the future. |
| Study context | content | KBTU-де ақпараттық жүйелер мамандығы бойынша үшінші курста оқимын. | Учусь на третьем курсе специальности «Информационные системы» в KBTU. | I’m a third-year Information Systems student at KBTU. |
| Interests | content | Бағдарламалау, деректер, машиналық оқыту, тілдер, би, тау жорықтары және іс-шараларға қызығамын. | Интересуюсь программированием, данными, машинным обучением, языками, танцами, походами и мероприятиями. | I enjoy programming, data, machine learning, languages, dancing, hiking and events. |
| Web graphics | content | Маған веб-мазмұнға арналған графика жасаған ұнайды. | Мне нравится создавать графику для веб-контента. | I enjoy creating graphics for web content. |
| Data interest | content | Деректер қоры мен талдауға қызығамын; машиналық оқыту тақырыбында әртүрлі модельдермен таныстым. | Я интересуюсь базами данных и анализом данных; при изучении машинного обучения познакомилась с разными моделями. | I am interested in databases and data analysis; I have studied machine-learning models. |
| Trip Lens disclaimer | content | Бағыттар мен ұпайлар ойдан алынған; бұл машиналық оқыту емес. | Направления и оценки вымышлены; это не машинное обучение. | The destinations and scores are fictional; this is not machine learning. |
| Trip Lens preference | button / content | Бюджетке сәйкестік · уақыт икемділігі · жаңалық ашу | Комфорт бюджета · гибкость по времени · новые впечатления | Budget comfort · time flexibility · discovery |
| Future travel idea | content | Болашақ жоба ретінде зерттеп көргім келеді. | Идея, которую мне хотелось бы исследовать. | A project idea I'd like to explore. |
| Safe contact | content | Ашық профилімді көру | Открыть мой публичный профиль | Visit my public profile |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Draft translations were checked for matching keys and UTF-8 in the local tests and rendered in the local browser. **Author's own language review is still pending; do not mark translations as reviewed until I approve the wording.** |
| How the switch keeps the visitor on the same page | The script updates localized text, accessible labels and page metadata, keeps the hash, and writes the selected locale to the `lang` query parameter. Browser check: the Trip Lens controls, ranking/status, accessible labels, page title and text changed to Kazakh; URL became `?lang=kk`; a separate hash-preservation test remains covered by the locale harness. |
| `lang` attribute per language | JavaScript sets `<html lang="kk">`, `<html lang="ru">` or `<html lang="en">` for the selected locale. |
| UTF-8 and Kazakh letters checked on the deployed site | The author opened the public site and supplied a Kazakh screenshot showing Cyrillic/Kazakh text; UTF-8 and the full required letter set were checked in local content. The deployed language switch works per the author's report; a character-by-character deployed audit has not been recorded. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-02, T-03, T-04 | PASS |
| AC-02 | FR-02 | T-02, T-13 | PASS |
| AC-03 | FR-03, FR-04 | T-12, T-13 | PASS |
| AC-04 | FR-06, FR-07 | T-03, T-04, T-05 | PASS |
| AC-05 | FR-09, NFR-01 | T-06, T-07, T-27 | PASS |
| AC-06 | FR-08, NFR-04 | T-08, T-09, T-12 | PASS |
| AC-07 | FR-11, NFR-03, NFR-05 | T-22–T-29 | PASS |
| AC-08 | FR-12 | T-02, T-33 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Inspect same-page nav anchors and target IDs | Each nav link targets a page section | Required targets present | PASS | Python unittest, local |
| T-02 | language switching | Compare all locale keys and renderable copy keys | kk/ru/en dictionaries match | All keys match | PASS | Python unittest, local |
| T-03 | language switching | Run the real locale script with a DOM harness; choose kk | Copy and `<html lang>` update | Kazakh copy and lang applied | PASS | Node 24 VM harness, local |
| T-04 | language switching | Check localized title, description and accessible names | Metadata and names match selected locale | Locale title/description, nav/contact labels update | PASS | Node VM harness and browser AX tree |
| T-05 | language switching | Switch at `#next` from kk to ru | Keep section and URL state | Resulting URL remains `?lang=ru#next` | PASS | In-app browser, local |
| T-06 | responsive layout | Set viewport to exactly 320 CSS px and measure document width after the cinematic revision | No horizontal page overflow | `innerWidth=320`, `documentElement.scrollWidth=320`, and `body.scrollWidth=320` | PASS | In-app browser (Chromium), local |
| T-07 | responsive layout | Inspect narrow-screen navigation | Navigation remains reachable without expanding page width | Nav is horizontally scrollable inside its own row; document width remains equal to viewport width. | PASS | In-app browser, local |
| T-08 | links | Inspect internal and GitHub links | Internal targets exist; one approved public contact link | Anchors and public profile link present | PASS | Python unittest, local |
| T-09 | links | Inspect GitHub link security attributes | New tab uses `noopener noreferrer` | Both attributes are present | PASS | Python unittest, local |
| T-10 | forms | Check for forms/endpoints | No unintended data collection | No form or remote submission endpoint; omission is intentional | PASS | Python unittest, local |
| T-11 | accessibility | Check landmarks, skip link, focus and keyboard-native locale controls | Page can be reached and operated without a pointer | Landmarks/skip/focus pass; locale uses native buttons | PASS | Python unittest and browser AX tree |
| T-12 | privacy/security | Scan site files for student-ID and phone-number patterns; inspect travel-site wording | No detected student-ID/phone patterns; planned project is not claimed as done | No matching patterns; the travel site is explicitly a future idea. This scan does not detect all possible private information. | PASS | Python unittest, local |
| T-13 | accessibility | Check every locale for required Kazakh letters and all copy values for markup | Script glyphs render; text is plain text for safe insertion | All nine required letters present; no HTML fragments in locale values | PASS | Python unittest, local |
| T-14 | Chromium browser smoke check | Open desktop layout and inspect hero illustration, assets and the language switch | Hero and core content render; locale choices work | 1440px desktop screenshot showed the original abstract route artwork and name; Kazakh switch changed title, labels and copy; Safari/Firefox not tested | PASS | In-app browser (Chromium), local |
| T-15 | translation integrity | Check Russian locale for gendered forms not supplied by the author | Copy avoids assumptions about the author | No tested gendered forms remain | PASS | Python unittest, local |
| T-16 | error handling | Request unsupported locale `xx` | Fall back to English | English title and lang applied | PASS | Node 24 VM harness, local |
| T-17 | error handling | Load page without a contact backend/image assets | Page remains usable without remote services | No backend or required external assets; static page rendered | PASS | In-app browser, local |
| T-18 | maintainability/performance | Check local asset references and dependency policy | No remote scripts/fonts or runtime packages | All runtime assets are local; no package/dependency files | PASS | Python unittest, local |
| T-19 | deployed-site | Open `https://elshibai.great-site.net/` in a browser | Public site responds over HTTPS | Author opened the public URL successfully; desktop screenshot shows the public subdomain | PASS | InfinityFree, author-reported 2026-12-07 |
| T-20 | content/traceability | Check the stated career direction in all three locale dictionaries | Each locale expresses the author's stated wish to work in her field | All three expected statements are present | PASS | Python unittest, local |
| T-21 | accessibility/contrast | Calculate the retained text-accent token contrast on its tested paper backgrounds | Small accent text has at least 4.5:1 contrast | Automated calculation passes; the final light palette uses dark text and copper accents on cream surfaces | PASS | Python unittest, local |
| T-22 | Trip Lens scoring | Evaluate the documented example scores with equal weights | Stable order is slow weekend (4.0), city textures (3.3), mountain air (3.0) | Pure scoring harness returned the expected ranking and 4.0 leader | PASS | Node VM harness, local |
| T-23 | Trip Lens error handling | Set all three weights to zero | No division by zero or false rank; a neutral prompt appears | Browser showed the localized Kazakh neutral prompt and all three options as unranked | PASS | In-app browser (Chromium), local |
| T-24 | Trip Lens scoring | Give two options the same weighted score | Equal results share a rank | Harness returned rank 1 for both tied options | PASS | Node VM harness, local |
| T-25 | Trip Lens accessibility | Inspect each native slider and the result summary | Controls have localized accessible names; announcements are polite and debounced | Browser accessibility tree exposed three named sliders, a visually hidden polite live announcer, and a separate visible status | PASS | In-app browser (Chromium), local |
| T-26 | Trip Lens localization | Switch the interactive section to Kazakh, then Russian | Labels, aria names, card names, score state and prompt localize without resetting preferences/hash | Kazakh and Russian values appeared in labels/status; weights `0,1,1` and `#trip-lens` persisted across the Russian switch | PASS | In-app browser (Chromium), local |
| T-27 | responsive layout | Measure document and body width at exactly 320 CSS px | No page-level horizontal scrolling | `innerWidth=320`, `documentElement.scrollWidth=320`, `body.scrollWidth=320` | PASS | In-app browser (Chromium), local |
| T-28 | Trip Lens presentation/accessibility | Inspect DOM order after default ranking | Screen-reader reading order matches visible ranking | The list DOM is reordered to Slow weekend (rank 1), City textures (2), Mountain air (3) | PASS | In-app browser (Chromium), local |
| T-29 | Trip Lens interaction | Set budget=0, time=1, discovery=1 | A three-way 3.5/5 tie receives shared rank 1 and a localized summary explains the tie | All options displayed `Match 1`, `3.5 / 5`; status named City textures, Mountain air and Slow weekend | PASS | In-app browser (Chromium), local |
| T-30 | accessibility/contrast | Calculate body, muted and copper text contrast on the final cream canvas | Small text colors reach at least 4.5:1 | Ratios on `#fbf8f2`: body `#302b26` 13.21:1, muted `#62594f` 6.47:1, copper `#a95b2a` 4.70:1, text accent `#754a36` 7.10:1 | PASS | Python calculation, local |
| T-31 | Trip Lens regression | Check that ranked DOM changes with result order and ties stay stable | The visual list and screen-reader order remain aligned | Regression test confirms results are appended to the list in sorted order and CSS visual reordering is disabled | PASS | Python unittest, local |
| T-32 | mobile readability | Inspect card-description font size and layout at 320 CSS px | Secondary route descriptions remain readable without widening the page | Description text is 16px; document and body widths remain 320px | PASS | In-app browser (Chromium), local |
| T-33 | content/localization | Check KBTU, third-year study, major, eight interest topics and the Interests anchor in every locale | Approved facts are complete, translated and reachable from navigation | Study context and stated interests appear in all three dictionaries; `#interests` exists and is linked | PASS | Python unittest, local |
| T-34 | deployed-site/language switching | Switch the deployed page among English, Russian and Kazakh | Each locale renders on the public page | Author reports all three locales display correctly; genuine public-site screenshots show each selected locale | PASS | InfinityFree, author-reported and screenshots, 2026-12-07 |
| T-35 | deployed-site/responsive layout | Open the deployed site at phone width | Content remains readable and fits the phone viewport | Author supplied a phone-width screenshot of the deployed Kazakh page | PASS | InfinityFree, author screenshot, 2026-12-07 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `python -m unittest discover -s tests -p test_site.py -v` | 30 local site/locale/privacy/behavior assertions, including score math, zero weight, ties, matching accessible card order, responsive portrait layout, expanded biography and three-language copy | PASS, 30 tests, 0 failures |
| Python `html.parser` | Parse the UTF-8 HTML document | Parsed `site/index.html` successfully |
| HTML Tidy (`tidy -qe -errors`) | Local HTML syntax check | Exit 2; this installed legacy Tidy does not recognize HTML5 elements such as `header`, `nav`, `main`, `section` and inline SVG, so it is not a valid HTML5 conformance verdict |
| `python tests/check_tsis.py` | 26 assignment checks against this folder | Latest local run: 26 PASS, 0 FAIL, 0 ERROR, including six phase-labeled A1 exchanges. |
| `python tests/validate_submission.py` | Submission metadata shape and declared counts | 13 PASS, 1 FAIL: D3 remains blank to obey the no-student-ID rule. |
| Lighthouse, W3C Nu Validator, axe, link checker | Not run | No suitable HTML5/axe validator configured locally. The site was opened and checked manually on the deployed URL. |

```text
Local site suite: 30 tests passed — 0 failures
Python HTMLParser: parsed site/index.html successfully
Tidy: exit 2; reports HTML5 semantic elements and SVG as unrecognized.
Assignment checker after recovering six selected original exchanges from Codex history: 26 PASS, 0 FAIL, 0 ERROR.
Submission validator: 13 PASS, 1 FAIL (student ID intentionally omitted under the course privacy rule).
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

**A classmate used the published website and told the author it was very easy to use.** The specific sections and controls the classmate tried were not recorded, so this is limited usability feedback rather than a fully reproducible test script.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Classmate | Used the published website; exact navigation path and controls tried were not recorded | Said the site was very easy to use; no specific defect was reported | No correction was requested or attributed to this feedback; record exact test steps if the classmate remembers them |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Author-confirmed | The public `https://elshibai.great-site.net/` site opened successfully; automatic SSL is available on the direct free subdomain. |
| Input validation | No user-input form | Deliberately no form or backend; no data is collected. Unsupported locale safely falls back to English. |
| Secret handling | Pass locally | No credentials are needed or present in site files; hosting credentials must remain outside Git. |
| Authentication (`none`, or the threat model) | none | Public portfolio content only; no private area or login. |
| Graceful failure | Pass locally | Unknown locale falls back to English; no external media or form endpoint is required. |
| Backup of source files | Pass for current source | Checkpoint source is in the open `tsis-01` GitHub PR branch; keep a local copy as well. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Supplied TSIS #01 handout and README; documented FR/NFR/stories and acceptance criteria in §2. |
| Repository map | Public `ullii04/se-practice`; work is confined to the top-level `tsis-01/` folder, with static site files in `site/`. |
| Constraints | Three locales, final light cream/copper palette retaining the original route-journal story, only facts the author approved, full travel site not yet made, new prototype disclosed as fictional weighted math rather than ML, no ID/address/phone/grades/documents, no unapproved third-party content, no paid tokens, no credentials. |
| Relevant files | `site/index.html`, `site/assets/css/site.css`, `site/assets/data/translations.js`, `site/assets/js/site.js`, `site/assets/js/trip-lens.js`, `tests/test_site.py`, `tests/trip_lens_harness.cjs`, `report.md`, and design sources. |

### 8.2 The agentic review

The independent read-only reviewer was asked to inspect the local `tsis-01/` tree against requirements, privacy/security, accessibility and maintainability, then return strengths, prioritized findings with file locations, declined-to-judge items, and evidence-based recommendations. The exact dispatch text was not retained as a separate transcript, so the following is only a prompt summary, not a verbatim transcript:

```text
Review the local tsis-01 static portfolio against the approved requirements, privacy and security,
accessibility, responsive behavior, and maintainability. Return strengths, prioritized findings with
file locations, items you could not assess, and concrete evidence-based recommendations. Say whether
you ran the tests; do not claim unverified behavior.
```

The final review of the previous dark revision identified one important issue: CSS visual sorting made screen-reader card order differ from the visible ranks. I changed the implementation to reorder the actual list DOM, retain original order for ties, and let assistive technology encounter the same ranking. The reviewer also recommended increasing Trip Lens option descriptions and limiting the learning story to frontend/backend cooperation. I increased the option descriptions to 16px. I corrected the learning copy to remove any claim that issues happened specifically between frontend and backend. The reviewer's broader recommendation to remove mention of handling related problems was rejected: the author's answer explicitly says she learned how to handle related problems while learning website work. The final reviewer did not run tests or independently inspect a browser. Translation accuracy and classmate usability remain human review items.

### 8.3 Suggestions and decisions

The rubric asks for at least 3 `accepted`, 1 `corrected` and 1 `rejected`. The table records the author's actual decision on each review point, including the evidence-based disagreement about whether to omit her problem-handling experience.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | State the real future career direction in each locale | corrected | Added the author's actual wish to work in Information Systems; no narrower job title was invented. | `translations.js` key `careerDirection`; T-20 |
| 2 | Darken small text accents to meet WCAG AA contrast | accepted | Decorative terracotta remains, while small text uses a darker text-specific token. | `site.css` token `--terracotta-ink`; T-21 computes contrast on both paper colors |
| 3 | State the privacy scanner's exact scope and label T-14 as a Chromium check | accepted | Prevents overstating automated privacy coverage or cross-browser verification. | T-12 and T-14 wording in §7.2 |
| 4 | Add a regression check for career-direction copy in all locales | accepted | Makes the content correction traceable and repeatable. | `test_site.py`, T-20 |
| 5 | Make screen-reader order match the visible Trip Lens ranking | accepted | Reordering the actual list DOM keeps visual order and assistive reading order aligned; stable option order is retained for ties. | `trip-lens.js`; T-28, T-31 |
| 6 | Increase the size of Trip Lens option descriptions | accepted | These descriptions explain the fictional routes, so they now use 16px text on desktop and mobile. | `site.css`; browser review and 320px layout check |
| 7 | Avoid claiming problems happened between frontend/backend parts | corrected | Removed the unsupported relationship between the two components while preserving the author's statement that she learned to handle related problems. | `translations.js` and English HTML fallback; user answer summarized in §3.1 |
| 8 | Omit the author's problem-handling experience and say only that she learned the components cooperate | rejected | The author's own answer explicitly includes learning how to handle related problems; removing this would discard truthful, user-provided content. The copy now connects it generally to learning website work and does not say problems occurred between the components. | User answer summarized in §3.1; revised `learningByDoing` in all locales |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://elshibai.great-site.net/ |
| Final commit | `4282ff8f89f231d5c6f95c09816f0b76b40d2707` on the `tsis-01` branch; contains the light palette, responsive portrait and expanded profile. |
| Release tag | The existing `v1.0.0` tag points to the earlier launch snapshot, before the final light-theme and portrait updates. |
| Launch date | 2026-12-07 (author-reported; public page and screenshots observed). |
| Hosting limitations | Free InfinityFree hosting and a free `great-site.net` subdomain; static site with no backend. DNS propagation/cache may delay access for some visitors. |
| Known limitations | Author translation review remains outstanding. Classmate feedback is positive, but their exact test actions were not recorded. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Author confirmed the deployed language switch works; genuine screenshots show English, Russian and Kazakh. |
| Every navigation path | FAIL | Local anchors pass T-01, but each section link was not individually exercised on the deployed page. |
| Every asset (images, fonts, styles) | PASS | After updating the host, a cache-busted public page loaded the author's portrait and the light stylesheet; runtime assets are local. |
| Every form | PASS | No form is intentionally present, so there is no deployed form submission path to test. |
| Mobile layout | PASS | The phone-width preview shows the full portrait with the face visible; the refreshed public desktop page also shows the face. Local 320px viewport checks pass T-06/T-27/T-32. |

### 9.3 Remaining manual review items

The structural assignment checker is clean (26/26). The submission validator reports D3 because the course forbids publishing the student ID; that field stays blank. These are limitations to disclose, not reasons to publish the ID:

| Check | Remaining note |
| --- | --- |
| Translation review | The author should read the Kazakh, Russian and English copy before signing the report; automated checks establish coverage, not translation quality. |
| Classmate user test | A classmate said the site was very easy to use; the exact sections and controls tried were not recorded. |
| Deployed nav exercise | Every anchor is present and locally verified; individually exercising each section link on the public site is still recommended. |

---

## 10. Reflection

# Personal Website Development – Reflection

My main goal was to create a personal website that immediately catches people’s attention, makes them curious, and encourages them to learn more about me. I did not want to create a simple online CV. Instead, I wanted my website to reflect my personality, interests, experiences, and future ambitions.

I intentionally decided to share my hobbies and personal interests because I believe that a person’s habits and interests can reveal a lot about their personality, abilities, strengths, and way of thinking. Regarding the visual style, I wanted to achieve a balance between professionalism and interactivity. My intention was to present my experiences through storytelling, allowing visitors to discover different aspects of my personality naturally while exploring the website.

Trip Lens is a project that I have wanted to explore for a long time. Including it on my website gave me an opportunity to present my interests and demonstrate my curiosity about technology and innovation.

During the development process, I gained a much deeper understanding of the front-end development workflow. Working with HTML helped me understand how website content is structured and organized. Through CSS, I learned more about responsive design, spacing, typography, visual hierarchy, and the importance of maintaining a consistent appearance across different screen sizes.

Debugging was one of the most valuable parts of this experience. I learned that even small mistakes in HTML, CSS, or JavaScript can affect the appearance or functionality of an entire page. I developed a better understanding of how to identify problems, examine individual components, modify the relevant code, and test the results. I also realized the importance of checking whether new changes affect existing features.

Working with JavaScript helped me understand how interactive elements and language-switching functionality operate. When I wanted to add more personal information, I was able to modify the existing code instead of rebuilding the entire website. This helped me appreciate the importance of organized, maintainable, and reusable code. I also understood that debugging is not simply about fixing errors; it is an essential part of improving software quality and developing logical problem-solving skills.

During my personal testing, I found that the website worked smoothly, the language-switching feature functioned correctly, and the mobile version looked attractive and well-organized. Visitors could easily scroll through the website and quickly access different sections. My classmates also provided positive feedback, mentioning that the website was visually attractive, engaging, and that its features worked well.

However, I believe there is still room for improvement. In the future, I would like to add a personal achievements section, introduce more interactive elements, and provide a clearer representation of my favorite activities, strengths, weaknesses, and personal development goals. I want the website to grow together with me.

Overall, this experience helped me discover the attractiveness and potential of my degree in Information Systems. Developing this website not only improved my programming and technical skills but also encouraged me to understand myself better. I realized that technology is not only a tool for solving problems but also a powerful way to express creativity, communicate ideas, and support personal growth. This project has motivated me to continue exploring front-end development and creating meaningful digital experiences.
