# AI Usage Disclosure — Week 12

| Tool | Exact model / plan | Used for | Files or systems touched |
| --- | --- | --- | --- |
| Codex | not displayed | Reused the unchanged Week 11 baseline, prepared the shared contract, implemented the code-side UI and validation, configured the Google Sheet, ran tests and collected evidence. | `app/src/App.tsx`, `app/src/lib/validation.ts`, `app/src/lib/sampleData.ts`, worksheet, `evidence/`, `lowcode/` and draft report. |
| Google Sheets | Free features | Formula calculation. No built-in AI was used. | Private Checker worksheet. |
| Codex separate read-only reviewer | not displayed | Comparison from the shared contract and evidence. | None. |

The baseline and contract were committed before implementation. Both builds used identical booking rules; PASS verdicts came from actual browser and Sheet formula results. Codex tested only the local app and the new private workbook. The report distinguishes Codex checks from the student's own review. The student reviewed the recorded results, confirmed the code-based recommendation, and supplied the reflection in §10.
