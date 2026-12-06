# TSIS #01 — AI Evidence (transcript status)

The assignment requires six complete, verbatim prompt/response exchanges spanning planning,
implementation, testing, debugging, refactoring and review. This Codex chat does not provide a raw
assistant-turn export in the saved task files. I will not reconstruct or label summaries as verbatim
prompts or responses. Therefore this evidence requirement is **incomplete**, and the checker should
report A1 as a failure until the author can export and paste the real exchanges.

## Verifiable artifacts available

| Phase | Evidence that is actually retained | Limitation |
| --- | --- | --- |
| Planning | The full assignment request and the author's answers about name, major, motivation, web graphics, future travel-site idea, visual preference and GitHub contact are summarized in `report.md` §§2–3. | The assistant's complete replies to the planning questions are not preserved as a raw transcript here. |
| Design | Approved design is reflected in the source diagrams and responsive wireframes in `design/`. | The design conversation is not reproduced verbatim in this file. |
| Implementation | First usable version is recorded at commit `9b8d13108b38046f61d5d94b5c46ffeb2bad4132`; the source is in `site/`. | Generated file contents are artifacts, not a verbatim assistant response transcript. |
| Testing | `tests/test_site.py` and `tests/locale_harness.cjs` preserve executable checks; actual latest run is recorded in `report.md` §7.3. | Test output is recorded; it does not replace the prompt/response transcript. |
| Debugging | Regression cases were written before fixes for the career-direction copy and small-text contrast. | The original debug prompt and complete assistant response were not exported. |
| Review | A separate read-only reviewer returned findings captured in `report.md` §8.2; the review did not run the tests. | The exact agent dispatch text and a raw structured transcript are not retained. |

**Author action:** if the chat transcript can be exported, replace this status note with at least six
exact, complete exchanges and the author's own evaluation of each. Do not count this summary as an
exchange or claim `runs_unedited: yes` before doing so.
