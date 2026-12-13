# Week 13 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 4abb062 |
| Stack (language, framework, test runner) | TypeScript, React, Vitest |
| Test command | npx vitest run |
| My GitHub username | ullii04 |
| My reviewer's GitHub username (reviews my PR) | Assylbek-Uzakbayev |
| The classmate whose PR I review (GitHub username) | Assylbek-Uzakbayev |
| AI chat for Parts 7–8 (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | not displayed |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | npm ci |
| Test command in `app/README.md` | npx vitest run |
| What `app/.gitignore` excludes | .env, .env.*, node_modules and dist |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:25:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
RUN  v3.2.4 /Users/elshibaiulzhalgas/Documents/Codex/2026-11-19/checked-with-the-instructor-yes-33/work/week13-build/week-13/app

 ✓ src/booking.test.ts (22 tests) 2ms
 ✓ src/explain.test.ts (12 tests) 4ms

 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at  05:56:50
   Duration  232ms (transform 33ms, setup 0ms, collect 45ms, tests 6ms, environment 0ms, prepare 131ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | Bookings cannot be longer than 120 minutes. | No test pins the wording. |
| Expected behaviour | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | C3 pins reason and wording. |
| Acceptance criteria | AC2: keep limit; AC6: actionable feedback | Assert C3 wording and C2 available |
| Owner (assignee) | ullii04 | ullii04 |
| Labels | bug | enhancement |
| Status (board column or open / closed) | open | open |
| Linked to | https://github.com/ullii04/se-practice/issues/20 | https://github.com/ullii04/se-practice/issues/21 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at 4abb062 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 956c284 | fix: explain the entered duration, limit and remedy (#20) | #20 |
| 80e677b | test: pin 121-minute feedback and seven decisions (#21) | #21 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| app/src/booking.ts | Changes the text on the existing duration branch. | #20 |
| app/src/duration-feedback.test.ts | Tests the new C3 feedback and fixed decisions. | #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | Bookings cannot be longer than 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time | invalid_time | PASS |
| C2 | 11:30, 120 min | available | available | available | PASS |
| C3 | 11:30, 121 min | too_long | too_long · Bookings cannot be longer than 120 minutes. | too_long · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap | overlap | PASS |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked | room_blocked | PASS |
| C6 | 13:00, 60 min | available | available | available | PASS |
| C7 | Check B1 and B2 after C1–C6 | unchanged | unchanged | unchanged | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

The test command and its **real** output on the branch:

```text
RUN  v3.2.4 /Users/elshibaiulzhalgas/Documents/Codex/2026-11-19/checked-with-the-instructor-yes-33/work/week13-build/week-13/app

stdout | src/duration-feedback.test.ts > Week 13 fixed scenarios > C3: too_long
121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.

 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C1: invalid_time 1ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C2: available 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C3: too_long 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C4: overlap 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C5: room_blocked 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C6: available 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C7: both bookings remain unchanged after C1–C6 0ms
 ✓ src/duration-feedback.test.ts > Week 13 fixed scenarios > C3: 121 minutes is too_long and feedback gives the input, limit and remedy 0ms
 ✓ src/booking.test.ts > canBook > T01: accepts a request touching the existing booking end 1ms
 ✓ src/booking.test.ts > canBook > T02: rejects a start equal to now 0ms
 ✓ src/booking.test.ts > canBook > R2 AC1: rejects availability when the current time is non-finite 0ms
 ✓ src/booking.test.ts > canBook > T03: rejects equal start and end 0ms
 ✓ src/booking.test.ts > canBook > T04: rejects an end earlier than the start 0ms
 ✓ src/booking.test.ts > canBook > T05: rejects an end beyond minute 1440 0ms
 ✓ src/booking.test.ts > canBook > T06: accepts a duration of exactly 120 minutes 0ms
 ✓ src/booking.test.ts > canBook > T07: rejects a duration of 121 minutes 0ms
 ✓ src/booking.test.ts > canBook > T08: accepts a request touching the existing booking start 0ms
 ✓ src/booking.test.ts > canBook > T09: rejects a partial overlap 0ms
 ✓ src/booking.test.ts > canBook > T10: rejects a request containing the existing booking 0ms
 ✓ src/booking.test.ts > canBook > T11: rejects a request contained in the existing booking 0ms
 ✓ src/booking.test.ts > canBook > T12: rejects an identical booking interval 0ms
 ✓ src/booking.test.ts > canBook > T13: rejects an otherwise valid request when the room is blocked 0ms
 ✓ src/booking.test.ts > canBook > T14: accepts a request when the bookings list is empty 0ms
 ✓ src/booking.test.ts > canBook > AC5: returns true without saving or changing booking data 0ms
 ✓ src/booking.test.ts > canBook > X1: accepts minute 1440 as the end boundary 0ms
 ✓ src/booking.test.ts > canBook > X2: rejects an overlap with the second booking in the list 0ms
 ✓ src/booking.test.ts > canBook > N1: rejects a negative start independently of the future rule 0ms
 ✓ src/booking.test.ts > canBook > N2: rejects a start before now without booking conflicts 0ms
 ✓ src/booking.test.ts > canBook > BUG-A: accepts a request touching bookings on both sides 0ms
 ✓ src/booking.test.ts > canBook > BUG-B: an available non-touching request leaves bookings unchanged 0ms
 ✓ src/explain.test.ts > Explain availability > E1 F1 F2: touching the prior booking is available and explained 2ms
 ✓ src/explain.test.ts > Explain availability > E2 F2: overlapping slot is unavailable and the explanation mentions overlap 0ms
 ✓ src/explain.test.ts > Explain availability > E3 F2: a blocked room is explained as blocked 0ms
 ✓ src/explain.test.ts > Explain availability > E4 F2: a reversed interval receives the invalid-time explanation 0ms
 ✓ src/explain.test.ts > Explain availability > E5 F2: a past slot receives the past-time explanation 0ms
 ✓ src/explain.test.ts > Explain availability > E6 F3: rejects a blank room label before invoking the adapter 1ms
 ✓ src/explain.test.ts > Explain availability > E7 F3: rejects a 500-character room label 0ms
 ✓ src/explain.test.ts > Explain availability > E8 F4: unresolved adapter reaches fallback at the deadline 1ms
 ✓ src/explain.test.ts > Explain availability > E9 F4: an adapter error returns the overlap fallback 0ms
 ✓ src/explain.test.ts > V1 F2: contradictory output cannot override the explanation verdict 0ms
 ✓ src/explain.test.ts > V2 F2: a wrong reason or an invented time uses the overlap fallback 0ms
 ✓ src/explain.test.ts > V3 F3: rejects an array masquerading as a reason code before calling the adapter 0ms

 Test Files  3 passed (3)
      Tests  42 passed (42)
   Start at  05:57:26
   Duration  212ms (transform 48ms, setup 0ms, collect 77ms, tests 9ms, environment 0ms, prepare 146ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/ullii04/se-practice/pull/22 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Improve 121-minute feedback |
| Issues linked | #20 and #21 |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

[Assylbek-Uzakbayev's disclosed AI-assisted GitHub review](https://github.com/ullii04/se-practice/pull/22#pullrequestreview-6305148772) is a COMMENT. Formal approval is pending.

| Reviewer suggestion | Response and resulting change |
| --- | --- |
| Include the unit in the final recovery instruction. | Changed the message and C3 assertion to “Choose 120 minutes or less.” |
| Run the booking checks inside C7 to avoid depending on other tests. | C7 now checks C1–C6 against a fresh copy and compares the bookings with the original. |

The reviewer later posted a [supplemental technical approval](https://github.com/ullii04/se-practice/pull/22#pullrequestreview-6305278487), reporting 42/42 at `e8937407`. The review explicitly leaves the human merge gate pending.

Both changes are in commit `e893740`. The feature suite passed 42/42 and C7 passed on its own. See `evidence/peer-retest.txt`.


| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

Codex checked the diff and posted an explicitly AI-assisted comment at https://github.com/Assylbek-Uzakbayev/se-practice/pull/14#pullrequestreview-6305097601 requesting C2 and C7 evidence. Human approval is pending.

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Assylbek-Uzakbayev commented; formal approval pending. |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
```

The answer, unedited:

```text
Work in an isolated checkout of fix/duration-feedback. Read booking.ts and the relevant tests. Use fictional Room A-101 and pin the too_long code and feedback for a 121-minute request. Confirm that 120 minutes still works. Run only focused tests and the local Vitest suite. Return the diff, real output and a draft PR description. Stop for human review before any merge.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #21: pin the 121-minute rejection and feedback. |
| Allowed files | app/src/duration-feedback.test.ts; inspect app/src/booking.ts. |
| Allowed commands | git status, git diff, local file reads, npx --no-install vitest run. |
| Runtime limit | 10 minutes; stop if blocked. |
| Sandbox | Isolated feature checkout, network disabled, fictional data. |
| Forbidden | Credentials, dependency changes, push, merge and deploy. |
| Must return | A diff, actual test output and a draft PR description. |
| Human approval | A human reviewer must approve before merge. |
| Rollback | Discard the isolated checkout or revert its focused commit after review. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR #22 links issues #20 and #21. |
| Diff is focused; no secrets or unrelated changes | yes | Only booking feedback and its tests changed. See evidence/fix.diff. |
| Required tests pass and evidence is visible | yes | 42/42 in evidence/after-tests.txt. |
| Reviewer questions are answered | no | Both comments were addressed in e893740; follow-up approval is pending. |
| Human reviewer approves before merge | no | No classmate approval recorded. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | GitHub requires the reviewer to be a collaborator. Obtain classmate review and approval before merging. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 6d2563d week-13: record test evidence and unmet review gates
* d4d683f week-13: preserve baseline and feature test evidence
* 4abb062 week-13: freeze Week 12 baseline and document setup
* 9f77545 Update README.md
* e109edb Initialize course repository
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20 and #21 |
| Branch | fix/duration-feedback |
| Commit IDs | 956c284, 80e677b |
| Pull request | https://github.com/ullii04/se-practice/pull/22 |
| Reviewer | |
| Test result | 42/42 tests passed on the feature branch. |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | no test for 121 checks too_long and a message naming 120 - Issue #2's test (Part 4) |
| E1 | no evidence/issues.png |
| E2 | no evidence/before.png; no evidence/after.png |
| E3 | no evidence/pr-....png |
| L3 | section 3.1: link the issues: #20 in Issue #2's row, or #21 in Issue #1's; 3.2: what issues.png shows |
| L4 | section 4.3: "app/src/duration-feedback.test.ts" is not a file in app/ |
| L5 | section 5: 5.3: what before.png and after.png show |
| L6 | section 6 needs: the description, pasted |
| L7 | section 7.1 needs: the reviewer's GitHub username; 2+ substantive comments (5+ words) with your answer and what changed (found 0); one answer after **Decision:** - approve, request changes or reject; the reviewer's justification, 5+ words |
| L8 | section 7.2 needs: the URL of the PR you reviewed; 2+ substantive comments (5+ words) with the author's answer (found 0); one answer after **Decision:** - approve, request changes or reject; your justification, 5+ words |
| L9 | section 8.1: the prompt you sent; 8.1: the answer (50+ words); 8.2: 3+ complete findings: reviewer, finding, a file in app/ and its line, severity, classification, what you checked in 3+ words (found 0) |
| L10 | section 9.2: forbidden must name production; 9.2: must return a branch |
| L12 | section 9.4 needs: reviewer |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

This practice taught me that software engineering is not only about changing one line of text; it is also about making each step traceable and each result verifiable. For C3, I clarified the 120-minute limit and explained what the user should do next. I used a regression test to confirm that the reason code and booking behavior stayed unchanged. Running the baseline and branch tests, linking the work to issues, and asking a classmate to review it helped reveal problems early. The merge gates showed me why a change should not be merged until its evidence and review are complete. AI review and background agents can be useful, but their suggestions still need human checking. I should report failed or incomplete tests honestly instead of hiding them. In future projects, I will keep changes focused, preserve evidence, respond to reviewer feedback, and merge only after the checks have passed.
