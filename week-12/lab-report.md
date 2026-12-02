# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | e557afc |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Google Sheets (formula-driven form) |
| Assistant (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | Local Mac |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | b53b507 (Week 11 source) |
| The availability function (file and name) | `src/booking.ts`, `canBook` and `availabilityReason` |
| The booking data the page holds now | One fictional Amphitheatre room with B1, 10:00–11:00 |
| The behaviour I expect, in one sentence | It evaluates a start/end interval and displays the decision without modifying the existing booking. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
npx --no-install vitest run
RUN  v3.2.4 /Users/elshibaiulzhalgas/Documents/Codex/2026-11-19/checked-with-the-instructor-yes-33/work/week12-build/week-12/app

 ✓ src/booking.test.ts (22 tests) 2ms
 ✓ src/explain.test.ts (12 tests) 4ms

 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at  01:10:03
   Duration  262ms (transform 34ms, setup 0ms, collect 45ms, tests 6ms, environment 0ms, prepare 178ms)
```

### 2.3 The baseline screenshot

The baseline screenshot shows the inherited Amphitheatre, one booking and separate start and end time controls.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a start time and duration so that I can plan a study session.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Start/current time inputs show `past_time` at or before now. | Start and now cells feed a formula that returns `past_time` at or before now. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Duration input rejects nonintegers, zero, negative values and ends after midnight via `invalid_time`; over 120 otherwise gives `too_long`. | Duration cell uses the same validation order and displays the matching reason. |
| SC3 | Overlapping bookings are unavailable. | Strict interval overlap with B1 or B2 gives `overlap`; touching is allowed. | Formula compares strict inequalities against both booking rows. |
| SC4 | Blocked room is unavailable. | Blocked checkbox gives `room_blocked` after time checks. | Blocked checkbox feeds the same ordered check. |
| SC5 | Display a clear decision without changing existing bookings. | Result shows all three outputs; check reads the bookings. | Output cells recalculate from the booking table and leave its rows intact. |
| SC6 | Invalid input receives understandable feedback. | Result displays a sentence explaining invalid input. | Message cell displays plain text for invalid input. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | HH:MM | Time input | Plain-text cell |
| `durationMinutes` | Whole minutes | Number input | Input cell |
| `roomBlocked` | Boolean | Checkbox | Checkbox |
| `now` | HH:MM | Time input | Plain-text cell |
| `bookings` | B1 10:00–11:00 and B2 14:00–15:00 | Fixed array | Fixed table |
| `isAvailable` | Boolean | Result text | Boolean formula cell |
| `reasonCode` | One of six fixed codes | Result text | Reason formula cell |
| `message` | Sentence | Result text | Message formula cell |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/lib/validation.ts` → `parseTimeToMinutes`, `parseDuration` | Parse inputs as strict HH:MM and positive whole minutes. |
| Availability calculation | `src/booking.ts` → `availabilityReason`, `bookingRejectionReason` | Apply unchanged ordered deterministic checks to the calculated interval. |
| UI display | `src/App.tsx` and `src/components/ResultBanner.tsx` | Collect inputs and render the decision, reason code and message. |

### 4.2 How to run it

```text
npm ci
npm run dev
npx vitest run
npm run lint
npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript project (Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Contract context: README.md §3, including frozen T1–T8.

The assignment supplied the deck prompt. Codex implemented its instructions directly in the working session. A separate student-sent implementation exchange is pending.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
No separate unedited assistant answer is available for a student-sent implementation exchange. Codex changed App.tsx, validation.ts and sampleData.ts. The actual Git diff and browser results record the changes.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/App.tsx` | Start, duration, current time and visible result fields | accept | Codex assessment: the browser produced all eight frozen outcomes. |
| `app/src/lib/validation.ts` | Strict parsing before the booking rules | accept | Codex assessment: invalid inputs returned clear feedback. |
| `app/src/lib/sampleData.ts` | Room A-101 and the two fixed bookings | accept | Codex assessment: both bookings remained after all checks. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

The desktop and 390 px screenshots show the same contract running in a browser. The form stacks at narrow width. `npm run build`, `npm run lint` and Vitest completed successfully (34/34 existing unit tests).

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Google Sheets free features, existing account; no subscription purchased. |
| Built-in AI used (`no`, or `yes` and for what) | no; Codex created the configuration and formulas |
| Export (what is in `lowcode/`) | Actual formulas in `formulas.txt`, fixed booking data in `bookings.csv` |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | A4 `start`, plain text HH:MM |
| Duration control | B4 `durationMinutes`, positive whole minutes |
| Room-status control | C4 `roomBlocked` checkbox |
| Current-time control | D4 `now`, 09:00 for the frozen cases |
| Bookings data (where B1 and B2 live) | I4:K5, fixed data in minute units |
| Availability workflow (the rules, in order) | `invalid_time` → `past_time` → `too_long` → `room_blocked` → `overlap` → `available` |
| Expressions or scripts (paste each one) | E4, F4, G4. Exact expressions below. |

```text
Google Sheets · Checker tab · en_US
A4 start (plain text), B4 durationMinutes, C4 roomBlocked (checkbox), D4 now (plain text).
J4:K5 booking boundaries in minutes. The three formulas below are live in the specified cells.

E4: =F4="available"
F4: =IFERROR(LET(s,60*VALUE(LEFT(A4,2))+VALUE(RIGHT(A4,2)),n,60*VALUE(LEFT(D4,2))+VALUE(RIGHT(D4,2)),d,VALUE(B4),e,s+d,IFS(OR(NOT(REGEXMATCH(TO_TEXT(A4),"^([01][0-9]|2[0-3]):[0-5][0-9]$")),NOT(REGEXMATCH(TO_TEXT(D4),"^([01][0-9]|2[0-3]):[0-5][0-9]$")),NOT(REGEXMATCH(TO_TEXT(B4),"^[0-9]+$")),d<=0,e>1440),"invalid_time",s<=n,"past_time",d>120,"too_long",C4,"room_blocked",COUNTIFS($J$4:$J$5,"<"&e,$K$4:$K$5,">"&s)>0,"overlap",TRUE,"available")),"invalid_time")
G4: =SWITCH(F4,"available","Room A-101 is available.","overlap","The requested interval overlaps an existing booking.","room_blocked","Room A-101 is blocked.","too_long","A booking can last at most 120 minutes.","past_time","Choose a start time later than now.","Enter valid times and a positive whole-minute duration that ends by midnight.")
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| none | SC1–SC6 were exercised by the acceptance cases. The Sheet has a flat form, no code UI timeline was required by the common contract. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

None for SC1–SC6. The seven decision cases ran on copied live formulas and T8 read the actual fixed cells after those runs.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `available`; see browser evidence | PASS | `available`; see worksheet readback | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `overlap`; see browser evidence | PASS | `overlap`; see worksheet readback | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `room_blocked`; see browser evidence | PASS | `room_blocked`; see worksheet readback | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `invalid_time`; see browser evidence | PASS | `invalid_time`; see worksheet readback | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | `too_long`; see browser evidence | PASS | `too_long`; see worksheet readback | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | `past_time`; see browser evidence | PASS | `past_time`; see worksheet readback | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `available`; see browser evidence | PASS | `available`; see worksheet readback | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | B1 and B2 intact (`unchanged`) | PASS | B1 and B2 intact (`unchanged`) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not timed separately | Not timed separately |
| Implementation | Not timed separately | Not timed separately |
| Debugging | Not timed separately | Not timed separately |
| Testing | Not timed separately | Not timed separately |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 2 tracked findings: inherited nested buttons and dependency audit | 1 configuration finding: editor can overwrite booking/formula cells |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Git diff, Vitest and browser checks | Inspect formulas, permissions and calculated cells |
| How it is exported | Source tree and Vite build | Formula text, CSV and workbook export supported |
| How it is version-controlled | Git history | Drive version history and Git snapshots of formulas |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 frozen tests. | measured |
| The compact Sheet was easy to inspect for this calculation. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Ran abc, -5 and literal markup in duration. | ok | ok | React used static text and the sheet returned a fixed message. All three gave invalid_time. |
| Permissions and public sharing | Reviewed app access and Sheet permission metadata. | ok | issue | Code served on loopback. Sheet is owner-only, but inputs, bookings and formulas share one editable grid. |
| Secrets | Reviewed tracked source and builder formulas. | ok | ok | Fictional data and local calculation. No credentials needed. |
| Connector access | Reviewed data flow. | n/a | n/a | Neither calculation uses an external data connector. |
| Dependency and platform updates (SCA) | Ran npm audit and reviewed the Sheet setup. | issue | n/a | 24 npm audit findings (3 critical, 12 high, 7 moderate, 2 low). Google operates the hosted platform, and the workbook installs no packages. |
| Safe manual runtime checks (DAST) | Submitted abc, -5 and markup only to our builds. | ok | ok | Browser and native Sheet outputs returned invalid_time; no third-party scanning. |

**Only my own builds and my own account were tested:** yes (Codex used only this local app and the account’s own worksheet)

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 and both runtime evidence files |
| Build and repair time | Not measured separately | Not measured separately | No phase-by-phase time comparison claimed |
| Customization | Responsive React form | Editable input grid with direct outputs | Desktop, narrow and Sheet screenshots |
| Security controls | Loopback access, typed parsing, dependency findings | Owner-only, formula validation, editable fixed cells | §8 |
| Versioning / portability | Git and local build | Version history, formulas and data exports | §7.3 |
| Ongoing cost | No purchase for this run | No purchase for this run | Running and maintenance costs unmeasured |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
