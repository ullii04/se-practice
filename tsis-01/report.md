# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Elshibai Ulzhalgas  
**Group:** Monday 16:00–19:00  
**Date:** 2026-12-06

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex desktop; account plan not displayed here; no separate purchase made for this task |
| Assistant (tool) | OpenAI Codex |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Planned: static HTML, CSS and JavaScript; no framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | Planned: InfinityFree free subdomain; account and hostname not set up yet |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Classmates, instructors, collaborators and people interested in my Information Systems learning direction |
| User goals | Learn who I am, why I value Information Systems, what visual work I enjoy, what I want to explore next and how to reach my public GitHub profile |
| Scope | One responsive, single-page portfolio in Kazakh, Russian and English; semantic static site; safe public GitHub link; deployment target is a free InfinityFree subdomain over HTTPS |
| Constraints | Free services only; no credentials in Git; only facts I approved; no student ID, address, phone, grades or documents; ask permission for anyone else's information or image; preserve location on language switch |
| Risks | Public oversharing; inaccurate translation; invented claims about work; slow SSL activation; language overflow on phones; public repository makes report and submission metadata visible |
| Exclusions | Login, contact backend, analytics, paid domain or host, fabricated claims, unapproved portrait, third-party template, and describing the not-yet-built travel website as completed |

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
| FR-09 | Show a custom, original route-journal visual illustration that does not depend on a supplied portrait. |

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

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page is opened in a supported language | The visitor reads the opening section | The approved name and introduction appear in that language |
| AC-02 | US-02 | The visitor reaches the Information Systems section | They read its content | It expresses only the motivation the author provided |
| AC-03 | US-03 | The visitor reaches the creative/future section | They read the visual-art and travel-site text | The site labels the travel website as a future idea and does not imply it is completed |
| AC-04 | US-04 | A page section is currently visible | The visitor chooses another language | Translated content and metadata update and that section remains selected |
| AC-05 | US-05 | The viewport is 320 CSS px wide | The visitor browses all sections | Text and controls fit without horizontal page scrolling |
| AC-06 | US-06 | The visitor reaches the contact area | They activate the GitHub link | It opens the author's public GitHub profile with an accessible label |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Baseline and privacy choices | FR-01–FR-09, AC-01–AC-06 | must | 1 | drafted from brief and author's answers |
| Sitemap, responsive wireframes, UML | FR-05–FR-07 | must | 1 | next |
| Static site and full translations | FR-01–FR-09 | must | 2 | planned |
| Local, browser, human and deployed checks | AC-01–AC-06, NFR-01–NFR-07 | must | 2 | planned; human and deployed checks need owner participation |
| Optional portrait after owner supplies one | FR-09 | could | 2 | not supplied |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked* is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-06 | `ebdf5bcf5cd81bce22df6f2998e6e57a2ac7bbfe` | Public name, truthful content and contact preferences; author supplied them | Requirements baseline drafted and committed |
| CP2 Design | 2026-12-06 | `6c9ff9689abbf8a79cade6d181f9b467ec6fb1d8` | Visual direction; author approved the open route-notebook concept | Added sitemap, two responsive wireframes, sequence and component diagrams, architecture and trade-offs |
| CP3 Prototype | 2026-12-06 | `9b8d13108b38046f61d5d94b5c46ffeb2bad4132` | No additional question | Committed the first usable static output unchanged with the first prompt and 17 passing local checks. |
| CP4 Quality | 2026-12-06 | `c7fc02eb2494249137f8184ea30522e1cc2af52f` | Translation review still needed from author | Added explicit career direction, a contrast-safe text accent, two regression tests, independent review and an honest evidence/launch status. |
| CP5 Launch | pending | pending | Not yet | Hosting not configured |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name and approved introduction | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied and approved for public website |
| Information Systems motivation and career direction | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; translated copy requires author's review |
| Web visual-art interest | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; no extra claims |
| Future travel-site idea (not completed) | yes | yes | yes | Author's answer in this conversation; Elshibai Ulzhalgas | Author supplied; explicitly labelled future idea |
| Route-journal CSS illustration and visual system | n/a | n/a | n/a | Created for this assignment; no third-party assets | Original CSS artwork; no external asset licence |
| GitHub contact link | yes | yes | yes | Author-selected public profile `github.com/ullii04` | Author explicitly approved this contact method |
| Portrait | n/a | n/a | n/a | Not supplied | Not used |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name: Elshibai Ulzhalgas | public | The author supplied it for the public site. |
| Major: Information Systems | public | The author supplied it for the public site. |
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
One-page route notebook
├── #top (brand link and language switch: kk / ru / en)
├── #about (introduction and route illustration)
├── #learning (Information Systems motivation and career direction)
├── #creative (web graphics interest)
├── #next (unbuilt travel-site idea)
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
| Page or component structure | One semantic HTML page; locale controls and header; About, Creative interest, Future idea and Contact sections; footer privacy note. CSS owns the visual system; JS owns locale switching and metadata; `translations.js` owns copy. |
| Navigation | Same-page anchors; semantic navigation landmark; language switch stays in the header. |
| Language switching | JavaScript reads one of three separated dictionaries, updates marked text and document metadata, and restores the currently selected section after switching. |
| Storage | No database, account, cookies or persistent personal data. The page is static; current language/section may be represented in the URL only. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Custom “open route notebook” visual identity using warm paper tones and CSS route lines | Use a common card-based portfolio template | Original visual metaphor and no template licence burden; requires more hand-written CSS |
| 2 | One page with locale strings in one data module | Three copied language pages | Shared structure is easier to maintain and language switching retains the section; the client-side page needs careful locale rendering |
| 3 | System fonts and CSS illustration | Remote font/icon service and portrait | No external requests, attribution or image dependency; less photographic personalization until the author supplies a portrait |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No third-party template, font, framework, icon set, image or JavaScript library planned | Not applicable |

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

The generated first usable version is dependency-free semantic HTML/CSS/JavaScript. The detailed approved design and the author's later content answers were also in context: her name, Information Systems major, professional aspiration, web-graphics interest, future travel-site idea, light-brown/open visual preference and public GitHub contact. The two attached handout files supplied the full requirements. No portrait was supplied.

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
| Locale choices | button | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG | ҚАЗ · РУС · ENG |
| Form validation | validation | Қолданылмайды: дерек енгізетін форма жоқ | Не применяется: формы для ввода данных нет | Not applicable: there is no data-entry form |
| Page title | metadata | Elshibai Ulzhalgas — Ашық бағыт дәптері | Elshibai Ulzhalgas — Открытый маршрут | Elshibai Ulzhalgas — Open route notes |
| Introduction | content | Қызығушылықтың өз бағыты бар. Мен өз мамандығымды — ақпараттық жүйелерді жақсы көремін. | У любопытства есть свой маршрут. Я люблю свою специальность — информационные системы. | Curiosity has a route. I love Information Systems. |
| Motivation | content | Болашақта немен айналыссам да, осы негіз мені алға жетелейді деп сенемін. | Верю, что эта база поможет мне двигаться дальше, чем бы я ни занималась в будущем. | I believe that foundation will help me go further, whatever I choose next. |
| Career direction | content | Болашақта ақпараттық жүйелер саласында жұмыс істегім келеді. | В будущем я хочу работать в сфере информационных систем. | I want to work in Information Systems in the future. |
| Web graphics | content | Маған веб-мазмұнға арналған графика жасаған ұнайды. | Мне нравится создавать графику для веб-контента. | I enjoy creating graphics for web content. |
| Future travel idea | content | Болашақ жоба ретінде зерттеп көргім келеді. | Идея, которую мне хотелось бы исследовать. | A project idea I'd like to explore. |
| Safe contact | content | Ашық профилімді көру | Открыть мой публичный профиль | Visit my public profile |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Draft translations were checked for matching keys and UTF-8 in the local tests and rendered in the local browser. **Author's own language review is still pending; do not mark translations as reviewed until I approve the wording.** |
| How the switch keeps the visitor on the same page | The script updates only text and metadata, keeps the hash, and writes the selected locale to the `lang` query parameter. Browser check: switching at `#next` kept `#next`. |
| `lang` attribute per language | JavaScript sets `<html lang="kk">`, `<html lang="ru">` or `<html lang="en">` for the selected locale. |
| UTF-8 and Kazakh letters checked on the deployed site | UTF-8 and the letters ә, ғ, қ, ң, ө, ұ, ү, һ, і were checked in local site content and browser rendering. Deployed check is pending because InfinityFree is not configured. |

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
| AC-05 | FR-09, NFR-01 | T-06, T-07 | PASS |
| AC-06 | FR-08, NFR-04 | T-08, T-09, T-12 | PASS |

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
| T-06 | responsive layout | Set browser to 320 CSS px and measure document width | No horizontal page overflow | `innerWidth=320`, `scrollWidth=320` | PASS | In-app browser, local |
| T-07 | responsive layout | Measure mobile nav at 320 CSS px | All nav items fit/wrap; no hidden scroll content | Nav client and scroll widths both 293px; links wrap to two rows | PASS | In-app browser, local |
| T-08 | links | Inspect internal and GitHub links | Internal targets exist; one approved public contact link | Anchors and public profile link present | PASS | Python unittest, local |
| T-09 | links | Inspect GitHub link security attributes | New tab uses `noopener noreferrer` | Both attributes are present | PASS | Python unittest, local |
| T-10 | forms | Check for forms/endpoints | No unintended data collection | No form or remote submission endpoint; omission is intentional | PASS | Python unittest, local |
| T-11 | accessibility | Check landmarks, skip link, focus and keyboard-native locale controls | Page can be reached and operated without a pointer | Landmarks/skip/focus pass; locale uses native buttons | PASS | Python unittest and browser AX tree |
| T-12 | privacy/security | Scan site files for student-ID and phone-number patterns; inspect travel-site wording | No detected student-ID/phone patterns; planned project is not claimed as done | No matching patterns; the travel site is explicitly a future idea. This scan does not detect all possible private information. | PASS | Python unittest, local |
| T-13 | accessibility | Check every locale for required Kazakh letters and all copy values for markup | Script glyphs render; text is plain text for safe insertion | All nine required letters present; no HTML fragments in locale values | PASS | Python unittest, local |
| T-14 | Chromium browser smoke check | Open page, assets and locale switch in an in-app Chromium browser | Core content and interaction work in the browser | Page loaded and kk/ru/en interaction worked; Safari/Firefox not tested | PASS | In-app browser (Chromium), local |
| T-15 | translation integrity | Check Russian locale for gendered forms not supplied by the author | Copy avoids assumptions about the author | No tested gendered forms remain | PASS | Python unittest, local |
| T-16 | error handling | Request unsupported locale `xx` | Fall back to English | English title and lang applied | PASS | Node 24 VM harness, local |
| T-17 | error handling | Load page without a contact backend/image assets | Page remains usable without remote services | No backend or required external assets; static page rendered | PASS | In-app browser, local |
| T-18 | maintainability/performance | Check local asset references and dependency policy | No remote scripts/fonts or runtime packages | All runtime assets are local; no package/dependency files | PASS | Python unittest, local |
| T-19 | deployed-site | Open the public HTTPS site and check its response | A working InfinityFree HTTPS URL is available | Not run: no InfinityFree URL/account/SSL deployment exists | FAIL | Not deployed |
| T-20 | content/traceability | Check the stated career direction in all three locale dictionaries | Each locale expresses the author's stated wish to work in her field | All three expected statements are present | PASS | Python unittest, local |
| T-21 | accessibility/contrast | Calculate accent text contrast on both paper backgrounds | Small accent text has at least 4.5:1 contrast | Automated calculation passes after text accent darkening | PASS | Python unittest, local |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `python -m unittest discover -s tests -p test_site.py -v` | 21 local site/locale/privacy/behavior assertions | PASS, 21 tests, 0 failures |
| Python `html.parser` | Parse the UTF-8 HTML document | Parsed `site/index.html` successfully |
| HTML Tidy (`tidy -qe -errors`) | Local HTML syntax check | Exit 2; this installed legacy Tidy does not recognize HTML5 elements such as `header`, `nav`, `main`, `section` and inline SVG, so it is not a valid HTML5 conformance verdict |
| `python tests/check_tsis.py --json` | 26 assignment checks against this folder | Latest run: 18 PASS, 8 FAIL, 0 ERROR; failing IDs: E1, E2, A1, L1, L4, L13, L14, L15 |
| Lighthouse, W3C Nu Validator, axe, link checker | Not run | No hosted URL; no suitable HTML5/axe validator configured locally. Deployed checking remains for CP5. |

```text
Local site suite: Ran 21 tests in 0.247s — OK
Python HTMLParser: parsed site/index.html successfully
Tidy: exit 2; reports HTML5 semantic elements and SVG as unrecognized.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Pending — not performed yet | A classmate should switch all three languages, navigate to the future idea and inspect the page at phone width | No observation has been collected yet | No correction can be attributed to another tester yet |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending | Local preview is HTTP; public InfinityFree URL and certificate are not set up. |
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
| Constraints | Three locales, original light-brown/open design, only facts the author approved, travel site not yet made, no ID/address/phone/grades/documents, no unapproved third-party content, no cost, no credentials. |
| Relevant files | `site/index.html`, `site/assets/css/site.css`, `site/assets/data/translations.js`, `site/assets/js/site.js`, `tests/test_site.py`, `report.md`, and design sources. |

### 8.2 The agentic review

The independent read-only reviewer was asked to inspect the local `tsis-01/` tree against requirements, privacy/security, accessibility and maintainability, then return strengths, prioritized findings with file locations, declined-to-judge items, and evidence-based recommendations. The exact dispatch text was not retained as a separate transcript, so the following is only a prompt summary, not a verbatim transcript:

```text
Review the local tsis-01 static portfolio against the approved requirements, privacy and security,
accessibility, responsive behavior, and maintainability. Return strengths, prioritized findings with
file locations, items you could not assess, and concrete evidence-based recommendations. Say whether
you ran the tests; do not claim unverified behavior.
```

Review outcome: important findings were (1) state the author's field-related career direction explicitly, (2) use a text accent with at least 4.5:1 contrast for normal-sized text, and (3) make the privacy test's narrow scan scope explicit. Minor findings were to label the browser test specifically as Chromium and to leave translation accuracy, classmate usability, and deployment for human verification. The reviewer did not run the tests.

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | State the real future career direction in each locale | corrected | Added the author's actual wish to work in Information Systems; no narrower job title was invented. | `translations.js` key `careerDirection`; T-20 |
| 2 | Darken small text accents to meet WCAG AA contrast | accepted | Decorative terracotta remains, while small text uses a darker text-specific token. | `site.css` token `--terracotta-ink`; T-21 computes contrast on both paper colors |
| 3 | State the privacy scanner's exact scope and label T-14 as a Chromium check | accepted | Prevents overstating automated privacy coverage or cross-browser verification. | T-12 and T-14 wording in §7.2 |
| 4 | Add a regression check for career-direction copy in all locales | accepted | Makes the content correction traceable and repeatable. | `test_site.py`, T-20 |
| 5 | Reject one review suggestion | none | The independent reviewer explicitly reported no rejected recommendations; inventing a rejection would misrepresent the review. This assignment criterion remains incomplete. | Reviewer outcome above |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | Pending: no InfinityFree account/subdomain/SSL deployment has been performed. |
| Final commit | Pending: no CP5 launch commit. Current implementation will be recorded at the CP4 commit. |
| Release tag | Pending: no release tag until a real launch. |
| Launch date | Pending: not launched. |
| Hosting limitations | Free InfinityFree account, subdomain, file upload and SSL activation have not been configured by the owner. |
| Known limitations | No public deployment, no deployment screenshots, no other-person usability test, and no author translation review. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | FAIL | Not run against a hosted site; three locales were exercised locally. |
| Every navigation path | FAIL | Not run against a hosted site; local anchors were checked. |
| Every asset (images, fonts, styles) | FAIL | Not run against a hosted site; local files have no remote assets. |
| Every form | FAIL | Not run against a hosted site; there is intentionally no form. |
| Mobile layout | FAIL | Not run against a hosted site; local Chromium was checked at 320 CSS px. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| T-19 / deployed-site checks | FAIL: no public HTTPS deployment, therefore no deployed locale/navigation/asset/form/mobile checks. |
| E1-E2 / launch screenshots | ERROR: no deployed desktop/mobile or locale screenshots captured. |
| A1 / six complete AI exchanges | ERROR: the chat provides no raw transcript export; do not fabricate complete prompt/response pairs. |
| L13 / one rejected review recommendation | FAIL: the reviewer explicitly rejected none; fabricating a rejection would be inaccurate. |
| L15 / 400–600-word reflection | ERROR: the required reflection must be the student's own writing. |
| L11 / classmate user test | ERROR: no classmate test has been performed. |
| Translation review | Pending author action; no claim of self-review is made. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

**Pending student-authored work.** Write 400–600 words in your own words after reviewing the code, translations, actual test output and eventual deployment. Do not submit an AI-written reflection as personal experience.
