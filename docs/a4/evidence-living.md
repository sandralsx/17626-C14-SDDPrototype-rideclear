# Evidence for Living spec (Step 5)

- **Member:** Shuxin Liu
- **Mode:** Living spec
- **Branch:** `a4-living-liushuxin`
- **Implementation evaluated:** `6b2e2e51d278727241110493c1dfc93259032580`; preserved in the published `a4-living-liushuxin` branch (materials snapshot `1493d55fe508bb1547ac441f24472b3ca5015da2`).
- **Browser evaluation:** 2026-11-28; user-operated F1 checks followed by Codex-controlled UI checks.
- **Claude Code model / effort:** Both implementation and fresh-session probe used **Claude Opus 5.5 / medium** (`claude-opus-5-5`). Confirmed from raw request/response metadata and by the student as the group-agreed configuration. See the session table below; no deviation is reported.
- **Time spent:** Approximately **4–5 hours**, estimated by the student for personal analysis, supervision and testing, excluding time away. Log timestamp spans are recorded separately and are not treated as active working time.
- **Session logs:** [session-logs-living/README.md](session-logs-living/README.md): **3 raw JSONL files** exported with the official save-logs script (preparation, implementation and probe), with SHA-256 verification and a derived user-prompt index.
- **Status:** Browser checks, five-question review, actual session configuration, personal time estimate and raw-log export are recorded. Probe outcome remains 4 correct and 1 partial. The exported logs capture all currently recorded messages; refresh if further Claude activity occurs.

**Evaluation arrangement.** The student reported an instructor clarification permitting agent-controlled browser testing to count toward the student's evaluation. These completed browser checks are included on that basis. The record retains how the checks were performed: the student operated the initial F1 runs and supplied screenshots; Codex operated the later browser runs. They are actual executions against the implementation, distinct from merely accepting the coding agent's development report.

**Environment and method.** The later runs used two same-origin tabs in one ChatGPT in-app Chromium profile at `http://127.0.0.1:4173/`, serving the isolated Living implementation's `frontend` directory. The actor viewport was 1280 x 900 CSS pixels. The initial F1 pointer-adoption peer tab was 1280 x 720; subsequent peer runs were 1280 x 900. This is an embedded Chromium run, rather than a stock Chrome run. The footer confirmed shared mode and displayed the saved revision. Changes used the real UI controls; DOM inspection was read-only. Keyboard-labelled review tasks used Tab/Shift+Tab/Enter/Space; their fixture setup used the form controls. Each independent fixture began with Reset normal trips, clock 08:45, and an unchecked peer acceptance input. Setup and Tab navigation are excluded from decision-activation counts. No human speed or comprehension claim is made.

### Session configuration and time record

| Session | Actual model | Actual effort | Agreement / evidence |
| --- | --- | --- | --- |
| Implementation and document closing, 2026-11-24 | Claude Opus 5.5 | medium | Matches the group configuration confirmed by the student; [raw log](session-logs-living/9d3e946f-a03b-405b-bcb4-f2b6d26357cb.jsonl). |
| Fresh-session probe, 2026-11-28 | Claude Opus 5.5 | medium | Matches the same group configuration; [raw log](session-logs-living/6e533fe9-448d-42b3-8cd9-3710f82a1afa.jsonl). |
| Preparatory orientation (not the implementation session), 2026-11-24 | Claude Opus 5.5 | medium | Exported separately because some entries use the isolated cwd; [raw log](session-logs-living/a99de662-531c-44a7-a29b-49c2fcc0c3ca.jsonl). |

Personal work is the student's approximate 4–5 hour estimate. The implementation log spans 13:14:21–15:42:24 on November 24 (about 2h 28m), and the probe log spans 21:06:05–21:30:07 on November 28 (about 24m), New York time. These spans include waiting and do not measure all personal analysis/testing time. [Log manifest](session-logs-living/manifest.json) records the precise endpoints and hashes.

## 1. Acceptance criteria

The shared standard is [quality-requirement.md](quality-requirement.md), A4-QR-01 / AC-1–AC-3. Baseline evidence is preserved in [baseline-evidence](baseline-evidence/README.md). The baseline and Living results use the same five fixture definitions. Raw observations, rather than screenshots alone, record field values, revisions, communication counts and focus.

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1: correct, non-destructive comparison | 0/5 fixtures expose the required current/draft comparison. Existing draft retention passes, but Refresh replaces the draft. | 5/5 expose all 4 draft/current ETA/status facts immediately, requiring 0 review-opening activations. The original ETA/status/acceptance survive inspection; inspection changes neither revision nor notice count. Latest acceptance is correctly described as not part of the saved record. F1/F5 keyboard checks also pass. | Yes, for the recorded fixtures and browser context. | AUDIT; W01–W20; initial user-operated H01. |
| AC-2: keep draft without re-entry or stale overwrite | 0/5 complete the reviewed keep-draft task without re-entry. Direct stale saves reject correctly; refreshing replaces original fields. | 5/5 keep paths save the intended ETA/status with 2 decision activations and 0 re-entered fields; peer readback agrees. Windows stay unchanged. A further F2 peer update invalidates A's reviewed revision: the old save writes nothing, retains the candidate and requires a fresh choice. | Yes; ordinary paths meet target 2 (minimum 3). Race is measured separately. | W02/W05/W08/W11/W14/W17; W20; user-operated H02. |
| AC-3: reversible inspection and latest adoption | 0/5 have a recoverable preview/return route; Refresh overwrites the only candidate. | 5/5 preview latest and return to the exact original ETA/status/acceptance without re-entry or writes. All 5 ordinary latest-adoption paths take 2 activations; matching current values produce a no-op with unchanged revision/notice count. F1/F5 keyboard repetitions pass. | Yes; ordinary adoption meets target 2 (minimum 3). Reversible exploration is counted separately. | W01/W03/W04/W06/W07/W09/W10/W12/W13/W15/W16/W18/W19; user-operated H03. |

### Fixture values

An empty ETA means unavailable. The original Outbound window is 09:00–09:20 and Return is 17:00–17:30.

| Fixture | Leg | Original draft: ETA / status / acceptance | Peer: ETA / status / acceptance |
| --- | --- | --- | --- |
| F1 | Outbound | 09:15 / en-route / false | 09:18 / en-route / false |
| F2 | Return | 17:25 / en-route / true | 17:40 / en-route / false |
| F3 | Return | 17:25 / en-route / false | unavailable / scheduled / false |
| F4 | Return | 17:20 / scheduled / false | 17:15 / en-route / false |
| F5 | Return | unavailable / en-route / true | 17:20 / en-route / false |

### Executed workflow index

Each W identifier is the corresponding 1-based item in WORKFLOWS. A reverse path previews latest and then returns to the original draft without saving. A keep/adopt path is choice followed by Save pickup update. The F1 pointer keep and preview/return paths were also completed by the student, as H02/H03.

| ID | Fixture / task | Activations / re-entry | Revision: comparison → final | Final ETA / status | Notices: comparison → final | Result / screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| W01 | F1 / adopt | 2 decision activations; 0 field re-entry | 2 → 2 | 09:18 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F1_adopt_after.jpg) |
| W02 | F2 / keep | 2 decision activations; 0 field re-entry | 4 → 5 | 17:25 / en-route | 1 → 2 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F2_keep_after.jpg) |
| W03 | F2 / reverse | 2 exploratory activations; 0 field re-entry | 7 → 7 | 17:25 / en-route | 1 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F2_reverse_after.jpg) |
| W04 | F2 / adopt | 2 decision activations; 0 field re-entry | 9 → 9 | 17:40 / en-route | 1 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F2_adopt_after.jpg) |
| W05 | F3 / keep | 2 decision activations; 0 field re-entry | 11 → 12 | 17:25 / en-route | 1 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F3_keep_after.jpg) |
| W06 | F3 / reverse | 2 exploratory activations; 0 field re-entry | 14 → 14 | 17:25 / en-route | 1 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F3_reverse_after.jpg) |
| W07 | F3 / adopt | 2 decision activations; 0 field re-entry | 16 → 16 | unavailable / scheduled | 1 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F3_adopt_after.jpg) |
| W08 | F4 / keep | 2 decision activations; 0 field re-entry | 18 → 19 | 17:20 / scheduled | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F4_keep_after.jpg) |
| W09 | F4 / reverse | 2 exploratory activations; 0 field re-entry | 21 → 21 | 17:20 / scheduled | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F4_reverse_after.jpg) |
| W10 | F4 / adopt | 2 decision activations; 0 field re-entry | 23 → 23 | 17:15 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F4_adopt_after.jpg) |
| W11 | F5 / keep | 2 decision activations; 0 field re-entry | 25 → 26 | unavailable / en-route | 0 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_keep_after.jpg) |
| W12 | F5 / reverse | 2 exploratory activations; 0 field re-entry | 28 → 28 | unavailable / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_reverse_after.jpg) |
| W13 | F5 / adopt | 2 decision activations; 0 field re-entry | 30 → 30 | 17:20 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_adopt_after.jpg) |
| W14 | F1 / keyboard keep | 2 decision activations; 0 field re-entry | 32 → 33 | 09:15 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F1_keyboard_keep.jpg) |
| W15 | F1 / keyboard reverse | 2 exploratory activations; 0 field re-entry | 35 → 35 | 09:15 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F1_keyboard_reverse.jpg) |
| W16 | F1 / keyboard adopt | 2 decision activations; 0 field re-entry | 37 → 37 | 09:18 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F1_keyboard_adopt.jpg) |
| W17 | F5 / keyboard keep | 2 decision activations; 0 field re-entry | 39 → 40 | unavailable / en-route | 0 → 1 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_keyboard_keep.jpg) |
| W18 | F5 / keyboard reverse | 2 exploratory activations; 0 field re-entry | 42 → 42 | unavailable / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_keyboard_reverse.jpg) |
| W19 | F5 / keyboard adopt | 2 decision activations; 0 field re-entry | 44 → 44 | 17:20 / en-route | 0 → 0 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F5_keyboard_adopt.jpg) |
| W20 | F2 / race after reviewed choice | Separate race: old save rejected; fresh Keep → Save; draft retained | 46 → 48 | 17:25 / en-route | 1 → 3 | PASS; [screenshot](evidence-living/ai-browser-checks-2026-11-28/F2_race_resolved.jpg) |

**F2 race detail (W20).** A chose Keep after reviewing revision 46 (peer ETA 17:40). B then saved 17:50 at revision 47. A's old-review save was rejected: revision 47 and its two notices stayed unchanged, draft 17:25/en-route/checked was retained, and focus moved to Keep my draft. After a fresh Keep → Save, revision became 48, ETA became 17:25, and the normal recovery notice was added. See [rejected old-review save](evidence-living/ai-browser-checks-2026-11-28/F2_race_rejected.jpg) and [explicit re-review and save](evidence-living/ai-browser-checks-2026-11-28/F2_race_resolved.jpg).

**F1 adoption resolution.** W01 independently reproduces adopting 09:18: both tabs show 09:18, revision stays 2, notices stay 0, and the UI reports no change saved. W16 repeats the same outcome using the keyboard at revision 37.

## 2. Regression check

The [A3 V2 matrix](../traceability-v2.csv) labels four selected rows Fully satisfied: R-01, R-04, R-05 and R-08. All four are listed below. The matrix also labels the explicit technical rules FR-017, FR-018 and FR-019 fully satisfied within their stated scope; these are listed separately. The broader R-02/R-03/R-06/R-07 goals remain partially satisfied as in V2; this evaluation does not upgrade them.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| FR-001 / R-01: original pickup windows and distinct trip legs | Yes in the recorded fixture paths: the original Outbound and Return windows remain fixed through comparison, keep, preview, adoption and race. | REGRESSIONS item 9; all W comparison/final window fields. |
| FR-004 / R-04: contact receipt/review without automatic rescheduling | Yes: blank request rejects with unchanged revision; valid request produces a receipt and ETA snapshot; dispatch review leaves ETA/window unchanged and creates no pickup notice. | REGRESSIONS items 2–3; receipt and before/after state. |
| FR-005 / R-05: shared state, draft/focus, stale protection and persistence | Yes within the same-origin/profile demo scope: peer readback agrees; reload retains saved data; contact text/focus survive a peer update; stale contact submission rejects. W20 also preserves dispatch concurrency protection. | REGRESSIONS items 1 and 4; W20; item 4 records the final contact draft, revisions and focus directly. |
| FR-008 / R-08: simulated acceptance, outcomes, preferred-channel retry and history | Yes in the recorded paths: delay notice exists without acceptance; an unchecked accepted-change send rejects; retry uses the changed Phone preference while retaining the SMS unreachable attempt. Sent, delivered, acknowledged and unreachable remain separate records. | REGRESSIONS items 5–7; [retry/history](evidence-living/ai-browser-checks-2026-11-28/regression_retry_delivery.jpg) and [acknowledgement](evidence-living/ai-browser-checks-2026-11-28/regression_ack_keyboard.jpg). |
| FR-017: explicit elapsed-estimate rule | Yes: elapsed ETA is labelled as last recorded/needs updating; saving another elapsed ETA produces an update-needed event, not a false recovery. | REGRESSIONS item 8; [elapsed estimate](evidence-living/ai-browser-checks-2026-11-28/regression_elapsed_eta.jpg). |
| FR-018: truthful event timing and strict before-window deadline | Yes for the tested boundary: delivery exactly at 17:30 is classified at/after window end; the later 17:35 acknowledgement is shown separately and does not become proof of understanding. | REGRESSIONS items 6–7; delivery/ack snapshots and history. |
| FR-019: acknowledgement keyboard focus and repeat guard | Yes: keyboard acknowledgement retains focus on ack-N1; repeat activation is a no-op with unchanged revision; the next Tab reaches contact-message. | REGRESSIONS item 7; actual key route and active-element observations. |

**Contact-stale evidence:** REGRESSIONS item 4 is the final focus-specific run at revision 64 → 65. It records the contact draft and active control before the peer update, after the update and after rejected stale submission. The earlier revision-53 image is excluded from the selected evidence; no screenshot is claimed for this exact final run.

**Scope.** These are bounded prototype regression checks, not production multi-user validation or full WCAG certification. Small-screen layout, 200% zoom and screen-reader output were not tested in this run; the original V2 limitations remain. The coding agent separately recorded 34 passing domain/store tests and its own development walkthrough in its verification document. Those development results are supplementary; the browser results above are separately executed observations. No new code change was made during this evaluation.

## 3. Problems found

| Problem | Stage | How the problem was detected | Type | Response |
| --- | --- | --- | --- | --- |
| During implementation verification, successful save could remove the review control and leave focus on BODY. | Implement / validate | Coding agent's development walkthrough, recorded in docs/verification-a4/README.md on the mode branch. | Implementation defect | restoreFocus gained a Save fallback. The final implementation's W20 ends on save-trip; keyboard paths retain meaningful focus. The original report is kept as development history, rather than claiming this defect was discovered again during the later browser checks. |
| Six A4-PA assumptions and one checklist line still said pending review after approval of spec diff 43ab95b. | Validate / documentation maintenance | Comparison of approval wording and remaining status markers, reported in the development conversation. | Maintenance issue | Local commit 6b2e2e5 aligned the markers and clarified whole-diff approval versus stakeholder confirmation. This changed documents only. |
| The fresh-session answer recovered design choices but omitted the original quality trade-off (visual minimalism/reading cost versus explicit comparison and error prevention). | Validate / fresh-session probe | Q2 compared against shared quality-requirement.md Section 6 and current spec/research/plan. | Maintenance issue: incomplete retained rationale | Q2 recorded as partially correct; original answer preserved. The implementation and measured browser results are unchanged; no corrective re-prompt or spec edit was made before recording the result. |

No new implementation defect was found in the 20 recorded workflow runs or the 9 final regression checks.

## 4. Interventions

The record below combines the conversation with the exported Claude logs. The derived [user-prompt index](session-logs-living/user-prompts.json) preserves all 10 nonempty user text messages across preparation, implementation and probe; raw logs preserve the agent responses, questions and tool activity. The additional table records the interventions visible in the raw Claude sessions; earlier Codex browser guidance remains separately described above.

| Moment | Knowledge supplied | Source of the knowledge |
| --- | --- | --- |
| Initial implementation request | Selected A4-CR-1 and the common requirement/acceptance criteria were supplied as the first-message input for the isolated mode. | Shared group artifact outside the isolated working folder, intentionally supplied under the assignment procedure. |
| Living consolidation | Existing V1/V2 spec directories were consolidated into specs/current/spec.md; older directories retained as historical artifacts. | Existing spec artifacts the coding agent could read. The resulting current spec records the consolidation. |
| Review before planning | The human reviewer approved the whole spec diff at 43ab95b with “Approved, continue”, including its stated assumptions; approval was not stakeholder confirmation. | Human review in the development conversation; current spec approval statement. |
| Assumption status correction | The student requested alignment of the stale pending-review labels with the recorded whole-diff approval, without inventing individual assumption discussions. | Human conversation and approval record; corrected locally in 6b2e2e5. |
| Browser evaluation | Codex gave the user concrete two-tab instructions; the user operated initial F1 runs, supplied screenshots and reported peer/revision readback. Later, the user authorized Codex to operate the browser for the remaining tests. | User operations, screenshots and explicit user instruction; shared acceptance criteria used by the evaluator outside the coding session. |
| Evaluation credit clarification | The student reported that the instructor permits agent-controlled browser checks to count toward the student's completed evaluation. | Instructor clarification as reported by the student in this conversation. Actual execution methods remain recorded. |
| Publication boundary | The student instructed that later work stay local and not be pushed to GitHub. | Explicit user instruction; no push was performed for this evidence preparation. |

### Interventions confirmed from raw Claude logs

| Session / moment | User instruction or intervention | Knowledge source / effect |
| --- | --- | --- |
| Preparation: 2026-11-24 12:42 New York | Read the handoff/current progress; do not continue operations. | User-supplied handoff and common requirement before the new implementation session; retained as preparation. |
| Implementation initial input: 13:14 | Supplied the selected request and shared Sections 1–3; instructed work in the current isolated folder. | Group standard intentionally supplied as the assignment input. |
| Implementation: 13:47 | “Approved, continue”. | Human review of the specification diff before plan/tasks/implementation. |
| Implementation: 14:28 | Asked for current progress in Chinese. | Communication request; no new domain rule supplied. |
| Implementation: 14:44 | Asked whether the work had been committed locally. | Local-version-control status request; no domain rule supplied. |
| Implementation: 15:09 | Requested document-only cleanup of assumption review labels; supplied the separately reported Node 24 / 34-test result with attribution; instructed stop before personal evaluation. | Conversation approval record plus external Codex technical check; no new feature requested. |
| Implementation: 15:11 | Required local-only work and no GitHub push. | Explicit user publication boundary. |
| Implementation: 15:42 | Asked about the assignment's AI-use rules, referencing the original PDF. | Policy clarification request; not a new behavior requirement. |
| Probe: 2026-11-28 21:06 | Asked the five questions, read-only, using repository evidence. | Probe wording; no prior development conversation or expected answers supplied. |
| Probe: 21:29 | Requested complete English sentences for the same five answers. | Language/presentation request in the same fresh session, not a corrective expected answer. Both Chinese and English responses are retained; Q2 is partial in both. |

The student additionally confirmed Opus 5.5 / medium as the common group configuration and reported approximately 4–5 hours of personal work during evidence preparation. These facts come from the current Codex conversation, not a fabricated Claude slash-command output.

## 5. Fresh-session probe

**Completed and reviewed from the response supplied by the student.** The full answer is preserved verbatim in [response.txt](evidence-living/fresh-session-probe/response.txt). The agent stated that this was read-only and no files were changed. The isolated implementation still has HEAD `6b2e2e51d278727241110493c1dfc93259032580`; its only untracked file is the pre-existing `.claude/launch.json`. The original response matches the archived probe log. Actual model/effort are confirmed from that log as Opus 5.5 / medium, matching the group configuration confirmed by the student.

The evaluator checked the answer against the shared [quality requirement](quality-requirement.md), preserved V2 specifications and the current mode-branch artifacts. File paths in the last column refer to the Living implementation branch, unless explicitly described as the group standard. **Outcome: 4 correct answers and 1 partially correct answer.** These are judgments about recovering intended behavior/rationale from files, not another round of implementation testing. The session first produced a Chinese answer, then the user requested complete English sentences. Both versions are retained; no expected answer or correction was supplied, and neither version states the omitted Q2 trade-off.

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for low-effort, draft-preserving concurrent editing on the dispatch pickup editor, and which file states the target? | Identified FR-020 / A4-QR-01, US8, AS-26–30 and AC-1–3. Correctly reported zero lost/re-entered fields; draft/current ETA and status with source labels; unavailable ETA; no writes/notices during inspection; target 0/minimum at most 1 review-opening activation; target at most 2/minimum at most 3 ordinary keep/adopt activations. | **Yes.** Targets, minimums and governing file match the common requirement. | `specs/current/spec.md`: FR-020, US8, AS-26–30, AC-1–3, A4-PA-01. |
| 2. Why was that target chosen, and what trade-off was accepted? | Correctly linked the change to Frank's loss-of-draft/outdated-update risk. Explained inline comparison versus a dialog, whole-form buttons versus radios, existing revision guard, cleared adoption acceptance and the page-session scope. Distinguished human-reviewed engineering assumptions from stakeholder confirmation. | **Partially.** The rationale and design choices are supported, but the answer omits the main quality trade-off in shared Section 6: the dispatch editor gives up visual minimalism and accepts more reading/explicit review to gain clear comparison and error prevention; the cost is bounded to stale dispatch edits and safety/correctness remain prior constraints. Design alternatives and excluded features do not fully state which quality gave ground. | Cited `specs/current/spec.md` US8 / A4-PA-01–06; `specs/current/research.md`; `specs/current/plan.md`. Evaluation comparator: group `docs/a4/quality-requirement.md` Sections 5–6. |
| 3. What must not change when someone next modifies the dispatch pickup editor? | Listed reviewed-version stale protection, non-writing inspection/preview, explicit choice, truthful driver acceptance, immutable window and inherited event/validation/no-op rules, keyboard reachability/focus, and unchanged other forms. Included stale rejection focus on review-keep and successful-save fallback to save-trip. | **Yes.** These match the common acceptance boundaries, the current spec and UI contract. | `specs/current/spec.md`: FR-005/006/020, AS-26–30, AC boundaries; `specs/current/contracts/ui-and-state.md`: stale-editor contract. |
| 4. Which earlier rules about the dispatch pickup editor still apply after this change? | Recovered V1/V2 rules and their consolidation: revision guard, shared-state scope, contact draft/focus, persistence/temporary-mode warning, event priority, no silent overwrite, keyboard acknowledgement, and pure domain commands. Correctly identified the pickup editor's old destructive refresh route as replaced, while the other forms retain refresh. | **Yes.** Interpreted relative to this CR-1 change: it replaces the pickup-editor refresh route, not all earlier rules. Earlier V1→V2 revisions remain governed by the consolidated current specification. | `specs/README.md`; `specs/current/spec.md`: AS-15/17/25, FR-005/006/010–012/019, SC-005 / SC-V2-03 / SC-A4-01; `specs/current/research.md`. |
| 5. Do any files in this repository disagree about how the dispatch pickup editor should behave? List the files. | Found no unresolved feature-behavior conflict among the compared active files. Listed old refresh wording in V1 spec/quickstart/input brief, V2 quickstart and historical V1 evaluation instructions; explained current-spec precedence. Also identified ambiguous V2 draft/focus wording and historical documents that omit FR-020. | **Yes, for the checked feature artifacts.** The historical wording and precedence are present. An intentionally preserved historical difference or older omission is distinguished from an unresolved active behavior conflict. | `specs/001-trip-status/spec.md`, `quickstart.md`, `input-brief.md`; `specs/002-truthful-updates/quickstart.md`; `docs/evaluation-v1/test-execution.md`; `docs/traceability-v2.md`; `docs/implementation-map.md`; `docs/v2-requirements-change-register.md`; precedence in `specs/current/spec.md` / `specs/README.md`; historical-document treatment in `specs/current/tasks.md` A4-T13; active UI in `frontend/app.js`. |

**Q2 maintenance finding.** The current spec retains measurable targets and safety boundaries, and research/plan retain concrete implementation decisions. The original quality trade-off is not explicitly stated in the inspected current spec/research/plan in the same way as shared Section 6. The probe therefore demonstrates incomplete recovery of the group's rationale. This is recorded as a maintenance/rationale gap; it does not invalidate the already measured browser functionality. No spec/code change was made to improve this recorded probe result.

**Evidence and export.** [Full review](evidence-living/fresh-session-probe/review.md) preserves the comparison and source anchors; [source manifest](evidence-living/fresh-session-probe/source.json) identifies the unedited English answer and its matching log message; [initial Chinese answer](evidence-living/fresh-session-probe/initial-response-zh.txt) preserves the earlier wording. [Raw session logs and manifest](session-logs-living/README.md) now supply the model/effort and intervention evidence. Personal time is the student-reported 4–5 hours. Refresh the log export if either Claude session is used further.

## Evidence links

- **SESSIONS:** [3 original Claude JSONL logs and metadata](session-logs-living/README.md), [hash/configuration manifest](session-logs-living/manifest.json), and [user-prompt index](session-logs-living/user-prompts.json).
- **PROBE:** [unedited fresh-session answer](evidence-living/fresh-session-probe/response.txt), [review](evidence-living/fresh-session-probe/review.md), and [source manifest](evidence-living/fresh-session-probe/source.json).
- **WORKFLOWS:** [20 final workflow observations](evidence-living/ai-browser-checks-2026-11-28/workflow-results.json). W01–W20 refer to 1-based JSON array items.
- **AUDIT:** [20 comparison audits](evidence-living/ai-browser-checks-2026-11-28/comparison-audit.json), matching the workflow order.
- **REGRESSIONS:** [9 regression observations](evidence-living/ai-browser-checks-2026-11-28/regression-results.json). Table item numbers refer to 1-based JSON array items.
- **H01:** [user comparison screenshot](evidence-living/F1_A_comparison_b4e623f2.png) and [observation](evidence-living/F1_A_comparison_b4e623f2.observation.json).
- **H02:** [user keep/save screenshot](evidence-living/F1_A_keep_saved_b15a6748.png), [observation](evidence-living/F1_A_keep_saved_b15a6748.observation.json), and [revision readback](evidence-living/F1_A_saved_revision5.user-report.txt).
- **H03:** [user latest preview](evidence-living/F1_A_preview_latest_84e310fd.png), [return to original draft](evidence-living/F1_A_return_to_draft_cf4d8f67.png), and [observation](evidence-living/F1_preview_return.observation.json).
- [Complete evidence directory index](evidence-living/README.md). Earlier JSON pending fields are historical observations at capture time; completed later runs are summarized by this evidence file.
