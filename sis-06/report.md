# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Print Desk Quote, a fictional campus printing estimator |
| The feature (one line) | Calculate the price for one print job. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | HTML and JavaScript ES modules, no framework |
| Low-code platform and plan | Google Sheets, free features |
| Assistant (tool) | Codex |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS, Chrome, Codex, Node.js 24 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

A student volunteer at a fictional campus print desk needs to tell a visitor the price of a small print job before accepting it. Today the volunteer reads a rate card and multiplies the rate by the page count. That is easy for one page, but it is also easy to use the monochrome rate for a colour job or quote a number when the rate card is unavailable. The feature produces one quote from a quantity, a print mode and the status of the desk’s rate card.

The two versions use the same fictional rates and the same integer-cent arithmetic. The application returns a machine-readable status, a total in cents when a quote exists, and a sentence that explains the outcome. Input validation comes first, so an invalid job is reported consistently even during a rate-card outage. The outage input represents whether the desk currently has an approved rate card. It is a normal feature input and can be exercised without relying on a live outage.

This exercise covers one job at a time, one currency and two print modes. Taking payment, collecting names, storing quotes, contacting a printer and retrieving live rates are out of scope. Repeating a request should give the same output without changing the card.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Price matches quantity and mode using integer cents. | normal | T1–T4 |
| AC2 | Accept only canonical integers 1–100 and the two exact modes. | invalid input | T5 and T6 |
| AC3 | A valid request with an unavailable rate card returns no total and a clear message. | failure | T8 |
| AC4 | Identical repeated requests return the same result. | normal | T7 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | pages: text matching 1–100 without leading zeros; mode: mono or color; rateCardReady: boolean. |
| Outputs | D4 status, E4 cents, F4 message. |
| Rules | D4 validates, then checks card state. E4 applies fixed rates. |
| Error feedback | invalid_input: Enter 1–100 pages and select a print mode. rate_unavailable: The rate card is unavailable. Try again later. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 10, mono, true | quoted / 120 |
| 2 | 4, color, true | quoted / 140 |
| 3 | 1, color, true | quoted / 35 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validation.mjs | Validates page count and mode. |
| Core logic | code/quote.mjs | Returns integer cents or a failure status. |
| User-facing output | code/ui.mjs | Renders a fixed message using textContent. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
python3 -m http.server 4206 --bind 127.0.0.1
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-quote.png` shows a 120-cent browser quote.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | User supplied the SIS 06 two-build brief. | Preserve a shared contract and actual observations. |
| 2 | decision | Codex chose a dependency-free quote calculator. | The same fixed rates work in a visual sheet. |
| 3 | edit | Separated quote logic and rendered fixed feedback as text. | Keep arithmetic and presentation testable separately. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google Sheets features |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | formulas.txt |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | A4 text or whole page count, B4 mode, C4 checkbox. |
| Rules | D4 validates before checking the card; E4 calculates the total. |
| Outputs | D4 status, E4 total in cents, F4 message. |
| Sample data | Rows 5–13 exercise T1–T8, with two rows for T7. |
| Expressions | Exact formulas pasted from D4:F4 below. |

`evidence/lowcode-quote.png` shows the running worksheet.

```text
=IF(OR(NOT(REGEXMATCH(TO_TEXT(A4),"^([1-9][0-9]?|100)$")),NOT(OR(EXACT(B4,"mono"),EXACT(B4,"color"))),NOT(ISLOGICAL(C4))),"invalid_input",IF(C4,"quoted","rate_unavailable"))
=IF(D4="quoted",VALUE(A4)*IF(B4="mono",12,35),"")
=SWITCH(D4,"quoted","Quote calculated.","invalid_input","Enter 1–100 pages and select a print mode.","The rate card is unavailable. Try again later.")
```

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Grid editors can change formula cells. | Keep file private for this exercise and record checked formulas in Git. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

None. The unavailable-rate state is a real contract input and the workbook calculated the error from that input.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
 | T1 | normal | 10, mono, true | quoted / 120 | quoted · 120 · Quote calculated. | PASS | quoted · 120 · Quote calculated. | PASS | 
 | T2 | normal | 4, color, true | quoted / 140 | quoted · 140 · Quote calculated. | PASS | quoted · 140 · Quote calculated. | PASS | 
 | T3 | boundary | 1, color, true | quoted / 35 | quoted · 35 · Quote calculated. | PASS | quoted · 35 · Quote calculated. | PASS | 
 | T4 | boundary | 100, mono, true | quoted / 1200 | quoted · 1200 · Quote calculated. | PASS | quoted · 1200 · Quote calculated. | PASS | 
 | T5 | invalid | 0, mono, true | invalid_input / blank | invalid_input · — · Enter 1–100 pages and select a print mode. | PASS | invalid_input · — · Enter 1–100 pages and select a print mode. | PASS | 
 | T6 | invalid | 1.5, color, true | invalid_input / blank | invalid_input · — · Enter 1–100 pages and select a print mode. | PASS | invalid_input · — · Enter 1–100 pages and select a print mode. | PASS | 
 | T7 | repeated | 10, mono, true (twice) | quoted / 120 on both checks | quoted · 120 · Quote calculated. (twice) | PASS | quoted · 120 · Quote calculated. (twice) | PASS | 
 | T8 | error | 10, mono, false | rate_unavailable / blank | rate_unavailable · — · The rate card is unavailable. Try again later. | PASS | rate_unavailable · — · The rate card is unavailable. Try again later. | PASS | 

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

A separate Codex reviewer was explicitly restricted to reading the committed snapshot, contract, formula export and stored runtime evidence. The worktree was clean before and after the review.

What you sent, exactly:

```text
Act as an independent software engineering reviewer for my SIS 06 project, "Print Desk Quote", a printing quote calculator.
GitHub PR: [https://github.com/ullii04/se-practice/pull/18](https://github.com/ullii04/se-practice/pull/18)
IMPORTANT: This is a READ-ONLY review. Do not create, edit, delete, rename, or modify any files. Do not commit, push, merge, or change the repository in any way. Only inspect the existing code, documentation, and test evidence.
Review the project in these five areas:
1. Correctness: Check whether the calculator follows the requirements and calculates printing prices correctly. Review input validation, formulas, and edge cases.
2. Security: Identify unsafe inputs, exposed sensitive information, dependency risks, and possible vulnerabilities.
3. Maintainability: Evaluate code structure, readability, naming, duplication, and how easily the project can be updated.
4. Testing: Review existing tests and evidence. Identify missing test cases and check whether the reported results are supported.
5. Failure handling: Check how the calculator handles invalid inputs, missing values, calculation errors, and unexpected situations.
Compare the JavaScript and Google Sheets implementations where relevant.
For each finding, provide:
- The affected file or section.
- A short explanation of the problem.
- Severity: High, Medium, or Low.
- A recommended improvement.
Clearly distinguish confirmed problems from possible risks. Do not invent test results or claim that tests passed without evidence.
Finish with an overall assessment and state whether the project is ready for submission.
Do not fix any problems. Report findings only and wait for my instructions.
```

The answer, pasted unedited:

```text
I inspected the repository snapshot, shared contract, formula export, and recorded results. The saved observations support the eight reported cases. Coverage is limited to those inputs, and this review did not execute any tests or change files.

| # | Area | Status | Severity | File or section | Finding and recommendation |
|---|---|---|---|---|---|
| 1 | Correctness | Confirmed by inspection | Medium | `code/quote.mjs:3–6`, `lowcode/formulas.txt:1` | The JavaScript entry point uses truthiness for `rateCardReady`, so a string such as `"false"` reaches the quote branch. The worksheet rejects non-booleans with `ISLOGICAL`. Validate the argument type before checking availability and add a regression test. |
| 2 | Correctness | Confirmed by inspection | Medium | `code/validation.mjs:1–2`, report §2.3 | The regular expression coerces arguments to strings. Numbers and arrays can therefore satisfy the check even though the JavaScript contract specifies canonical text. Require a string before applying the expression. The browser normally supplies a string, so this primarily affects callers of the exported function. |
| 3 | Maintainability | Confirmed by inspection | Low | `code/index.html`, `code/quote.mjs:6` | The displayed rates and the calculated rates are maintained separately. A future change could update one without the other. Keep a shared rate table on the code side and add a contract check against the Sheet. |
| 4 | Testing | Confirmed by inspection | Medium | Report §5, `code/`, `tests/` | The recorded tests cover the shared scenarios. The Python scripts check coursework files, and there is no repeatable application-level test suite in the code folder. Add executable cases for non-boolean readiness, invalid mode, and invalid input with an unavailable card. |
| 5 | Security | Plausible | Medium | `lowcode/formulas.txt`, report §7.2 | If the Sheet is later shared with editors, editing the rate or result formulas could affect quote integrity. The formula export gives no evidence of live range protection. Verify sharing and protected ranges before granting editor access. |
| 6 | Failure handling | Confirmed by inspection | Low | `code/ui.mjs:10–15` | Any unrecognized status falls through to the success message, and an exception bypasses result rendering. The current quote function returns only three known statuses. If it gains new failure paths, map success explicitly and render a clear fallback. |

The builds show consistent results for the recorded happy paths, boundaries, repeated inputs and expected errors. Fix findings 1 and 2 first and re-run the shared cases. The coursework is still pending the review follow-up, student reflection, and completed declaration.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Non-boolean flag quotes | correctness | Ran assertion with string false | confirmed | code/quote.mjs and evidence/review-before.txt |
| 2 | Non-text pages pass regex | correctness | Ran assertions with number and array inputs | confirmed | code/validation.mjs and evidence/review-before.txt |
| 3 | Rates appear twice | maintainability | Compared displayed and calculated rates | confirmed | code/index.html and code/quote.mjs each contain 12 and 35. |
| 4 | Initial tree lacks automated app suite | testing | Inspected committed pre-fix code tree | confirmed | The pre-fix code/README.md listed only the local server command; T1–T8 had saved observations but no automated runner. |
| 5 | Future editors may change rates | security | Inspected exported formulas and sharing assumptions | plausible | No non-owner access was exercised. |
| 6 | Unknown status uses success fallback | failure handling | Read message fallback and status producers | confirmed | code/ui.mjs default is Quote calculated; no unknown state exists in current logic. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Validate the readiness flag as a boolean before deciding whether rates are available.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/quote.mjs b/sis-06/code/quote.mjs
index d2b0eec..dcf6db4 100644
--- a/sis-06/code/quote.mjs
+++ b/sis-06/code/quote.mjs
@@ -1,7 +1,7 @@
 import { validRequest } from './validation.mjs';
 
 export function quote(pages, mode, rateCardReady) {
-  if (!validRequest(pages, mode)) return { status: 'invalid_input', totalCents: null };
+  if (!validRequest(pages, mode) || typeof rateCardReady !== 'boolean') return { status: 'invalid_input', totalCents: null };
   if (!rateCardReady) return { status: 'rate_unavailable', totalCents: null };
   return { status: 'quoted', totalCents: Number(pages) * (mode === 'mono' ? 12 : 35) };
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 33.231333
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Reject non-text page counts before applying the canonical page pattern.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validation.mjs b/sis-06/code/validation.mjs
index aabb008..b885317 100644
--- a/sis-06/code/validation.mjs
+++ b/sis-06/code/validation.mjs
@@ -1,3 +1,3 @@
 export function validRequest(pages, mode) {
-  return /^(?:[1-9][0-9]?|100)$/.test(pages) && (mode === 'mono' || mode === 'color');
+  return typeof pages === 'string' && /^(?:[1-9][0-9]?|100)$/.test(pages) && (mode === 'mono' || mode === 'color');
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 33.231333
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional price rates and accuracy of displayed quotes. |
| Trust boundaries | Browser form or editable worksheet input enters deterministic rules. |
| Attack surfaces | Page form and editable workbook cells. |
| Likely misuse | Wrong page count or unauthorized changing of formula cells if the Sheet is shared. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Compared observed invalid and error cases. | ok | T5, T6 and T8 returned no total in both builds. |
| Injection or XSS | Reviewed text sinks and checked literal markup in own builds. | ok | Both returned invalid_input; app renders fixed text. |
| Permissions | Reviewed local server and worksheet editors. | issue | Loopback server. Sheet inputs and formula cells use the same editor permissions. |
| Public sharing | Created a private Sheet and bound code to loopback. | ok | No public sharing was enabled during setup. |
| Secrets | Reviewed tracked app and formula files. | ok | Only fictional rates and static local modules. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source without executing it. | Read DOM output and validation code. | No HTML sink for user input; browser sends text to validation. |
| DAST | Check behavior of running software. | Ran literal markup on both owned implementations. | Both returned invalid_input and no total. |
| SCA | Inventory third-party dependencies and check advisories. | Checked application imports, browser resources and package manifests. | No project packages or external scripts; hosted Sheets updates are managed by Google. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Codex edited the worktree, ran local commands, and configured the private workbook with the connected account. The application passes no form values to a model. During review, treat source comments and worksheet inputs as data, provide a read-only snapshot, and keep write, publishing and permission tools out of the review.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not fully timed | Not fully timed |
| Implementation | Not fully timed | Not fully timed |
| Debugging | Not fully timed | Not fully timed |
| Testing | Not fully timed | Not fully timed |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Runtime evidence in §5. |
| Customization | Custom browser form | Editable cell grid | Both screenshots. |
| Maintainability | Separate modules | Three formulas with relative row references | Source and formulas.txt. |
| Security controls | Loopback and plain text results | Account permissions and formula validation | §7.2. |
| Portability / versioning | Git and local static server | Formula snapshot in Git and workbook history | code/README.md and formulas.txt. |
| Cost | No purchases | Free Sheets features | No hosting cost measured. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

Student-confirmed decision. Both builds delivered 8/8 acceptance results. For a shared print desk I would choose the small code version because its rule, validation and output changes are visible in Git and the calculation runs offline. The Sheet is convenient for inspection but editors can overwrite its rate formulas. No speed advantage is claimed.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Findings 1–4 and 6. |
| Fixes | Findings 1 and 2 fixed; two new tests went from failing to passing. |
| Remaining limitations | One job per check, no persistence or external rate source. |
| Residual security risks | Sheet editors can change the formulas and rate constants. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Student-confirmed decision. Limit use to the local fictional demo. T5 and T6 reject invalid inputs and T8 returns an explicit unavailable status with no total. Before wider use, review residual findings 3, 5 and 6 and verify the limits of editor access.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

AI helped me develop and review the Print Desk Quote project using JavaScript and Google Sheets. During the read-only review, AI evaluated correctness, security, maintainability, testing, and failure handling. It identified potential risks and suggested improvements without modifying any files.

One useful finding was that spreadsheet editors might accidentally change important formulas. However, this risk was not fully verified because access was not tested using a non-owner account. Therefore, I consider it a potential risk rather than a confirmed security problem.

I reviewed the calculation logic, input validation, and recorded test results. Both implementations passed all eight acceptance tests. However, passing these tests does not guarantee that every possible problem has been identified.

I prefer the code-based implementation because it provides better control over the calculation logic, testing, and future development. My release decision is Ready with conditions, limited to a local demonstration.

In the future, I would add more edge-case tests, verify spreadsheet permissions using another account, protect important formula cells, and record development time more accurately. This project taught me that AI recommendations should always be checked against actual evidence before making engineering decisions.

**Next improvement:** Add an automated check for exact quote parity when the fictional rate policy changes.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-02 |
| Exact model | not displayed |
| Prompt (summary) | Build and compare the same feature from the SIS 06 brief. |
| Output I used | JavaScript implementation, worksheet formulas and runtime checks. |
| Problems I found in it | First report generation omitted observed values. |
| Changes I made | Codex populated §5 using saved runtime output. |
| Verification sources | evidence/code-runtime.json and evidence/lowcode-runtime.json |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex, 2026-12-02 |
| Exact model | not displayed |
| Prompt (summary) | Student’s five-area read-only prompt in §6.1. |
| Output I used | Six findings in §6.2. |
| Problems I found in it | Range protection and future editor behavior remained unverified. |
| Changes I made | Codex applied type guards for findings 1 and 2 after reproducing both. |
| Verification sources | evidence/review-before.txt and evidence/review-after.txt |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L13 | Whole minutes were not recorded consistently across every phase. |
