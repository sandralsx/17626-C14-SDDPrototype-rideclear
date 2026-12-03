# Evidence for Discarded spec (Step 5)

- **Member:** Qingyuan Yao (qingyuay)
- **Mode:** discarded
- **Branch:** `a4-discarded-qingyuan`. The setup script pushed the starting point `4b6d5b9` at 01:29 on 2026-12-03, created from the V2 tag `v2` (`fd85ce8`). The evaluated history is `4a22ef4` spec, then `0182823` plan, then `5c95ba1` tasks, then `dabd9dd` implementation.
- **Claude Code model:** Claude Opus 5.5 (`claude-opus-5-5`) in every session. I read it from the `model` field that the logs record for each agent response.
- **Effort level:** medium in the evaluated implementation session and in the probe, as the group agreed. Two earlier sessions ran at high effort by mistake. Neither left a commit on the branch. The session table below gives the details.
- **Time spent:** about 2 hours 10 minutes, from the setup push at 01:29 to the last hand spot check at about 03:37. This includes about 20 minutes of PowerShell installation and the abandoned first attempt. The agent sessions took 24 minutes (attempt 1), 3 minutes (aborted start), 27 minutes (attempt 2) and 12 minutes (probe).
- **Session logs:** [`session-logs-discarded/`](session-logs-discarded/), five files, copied after Step 5 with `bash a4-kit/a4-setup.sh save-logs discarded`.
- **Files the setup script listed for review:** none. The pushed starting point holds only `frontend/`, `tests/`, `scripts/`, `package.json`, Spec Kit tooling (`.specify/`, `.agents/skills/`, `.claude/skills/`), the course settings file, `.openai/hosting.json`, `.gitignore`, `.gitattributes` and the stub `README.md`.

## Sessions

| Session log | Role | Time (ET, Dec 3) | Model | Effort | Outcome |
| --- | --- | --- | --- | --- | --- |
| `1ccd5b03` | Claude Code start before sign-in | 01:53:02 | none | none | No prompt and no model call |
| `5640265e` | Attempt 1, implementation | 01:53:51 to 02:17:15 | `claude-opus-5-5` | high (I set `/effort high` at 01:56:29) | The session ran in auto mode, the default, from the start. The agent implemented the change in one turn without a spec. It made one commit, `7164871`. I did not push it. I archived it outside the working folder and removed it from the branch (see section 3) |
| `3f687d9b` | Aborted start | 02:26:01 to 02:29:06 | `claude-opus-5-5` | high | I sent the first message at high effort by mistake and stopped it. Plan mode was on, so nothing was written |
| `6419441b` | Attempt 2, implementation (evaluated) | 02:29:25 to 02:56:12 | `claude-opus-5-5` | medium (`/effort medium` at 02:30:44) | Spec, plan, tasks and implementation commits |
| `efb99a79` | Fresh-session probe | 03:05:38 to 03:17:18 | `claude-opus-5-5` | medium | Read-only. No file changed |

**Environment notes**

- **Permission modes.** Attempt 2 started in plan mode, so the first message could not edit files. I declined the agent's first plan, which was an implementation plan. Each later stage ran in auto mode after I approved that stage's plan. The course settings file applied throughout: no auto memory, the Git deny list, and no reads outside the working folder.
- **Memory and personal context.** `/memory` showed auto memory off and no project instruction file. My user-level Claude Code skill `jason-working-mode` was still loaded automatically in attempt 1 (01:57), attempt 2 (02:31) and the probe (03:06). The skill holds my general working-style preferences. It holds no RideClear or course-project content.
- **Git use.** Besides staging and committing, attempt 2 ran `git ls-files` twice. Attempt 1 also ran `git log` once. The probe ran `git ls-files` and `git show`. All of these are read-only.
- **Spec Kit.** This repository's Spec Kit helper scripts are PowerShell only. I installed PowerShell 7.7.0 before attempt 2, and the agent used `pwsh` for the Spec Kit setup scripts.

**How the checks were run.** I ran the scripted checks myself on my Mac at 02:57 (branch) and 02:59 (V2), using `run-checks.mjs`. The script drove Google Chrome through Playwright, with two tabs in one browser profile at a 1280×900 viewport. It served the working folder at `dabd9dd` with the project's own `node scripts/serve.mjs`. Every fixture started from "Reset normal trips", with the demo clock at 08:45. Tab A typed the draft without saving. Tab B saved the peer values with acceptance unchecked. Every decision activation used the real controls: clicks on the pointer route, and Tab, Shift+Tab and Enter on the keyboard route. The script read `localStorage` only to record revisions and notice counts. It predicted the revision and notices after each save from V2's own domain rules. It ran the regression flows on my branch and on a copy of V2 made with `git archive v2`. The implementing session reported no result that I used here.

I then repeated two fixtures by hand in Chrome. F1 by mouse matched the scripted result. In my first manual F5 run, both tabs kept the status at Scheduled, because my written steps left the status out. That run therefore did not follow the fixture, and the reloaded peer tab still showed 5:20 PM with no notice, so the final save was not recorded. I did not find the cause. A second run that followed F5 exactly matched the scripted result.

Raw records and screenshots: [`evidence-discarded/checks-branch/`](evidence-discarded/checks-branch/summary.md). My V2 baseline run: [`evidence-discarded/checks-v2-baseline/`](evidence-discarded/checks-v2-baseline/summary.md).

## 1. Acceptance criteria

The shared standard is [quality-requirement.md](quality-requirement.md): A4-QR-01, AC-1 to AC-3, fixtures F1 to F5.

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1: correct, non-destructive comparison | 0/5 fixtures show the latest saved values beside the draft, on the pointer route and on the F1 and F5 keyboard runs. The draft survives the peer update, but the editor offers only "Refresh this form". This matches the group baseline (B04, B05). | 5/5 fixtures, plus the F1 and F5 keyboard runs, show all four facts right after the warning "Saved data changed while you were editing", with 0 review-opening activations. Each draft stays intact. Inspection changes neither the revision nor the notice count. On the keyboard route, Use latest saved values is one Shift+Tab from the arrival-time field and Keep my draft is two. Focus never falls to the page body. | Yes, target | `checks-branch/raw/AC1-*.json`, `screens/AC1-*` |
| AC-2: keep the draft without re-entry or stale overwrite | 0/5 keep-draft tasks. A direct save is rejected with "The data changed in another view. Review the latest values and try again." No route keeps the draft, and the race cannot be run. | 5/5 fixtures save the draft with 2 decision activations (Keep my draft, Save pickup update) and 0 re-entered fields. The revision and notices match V2's rules: F2 adds a recovery notice, F3 and F5 add an unavailable notice, and F1 and F4 add none. A reloaded peer tab shows the draft values. The F1 and F5 keyboard runs also take 2 activations. **Race (F2):** B saved 17:50 after A chose the draft. A's old save wrote nothing and kept all three draft values, and the comparison updated to 5:50 PM. A could save only after choosing Keep my draft again. | Yes, target. Race passes | `raw/AC2-*.json`, `raw/AC2-race-F2-pointer.json` |
| AC-3: inspect or adopt the latest values while keeping the original | 0/5 reversible previews. Refresh shows the saved values but discards the draft, with no way back. | 5/5 fixtures, plus the F1 and F5 keyboard runs, pass. Use latest saved values shows B's arrival time and status with acceptance unticked. Keep my draft brings back the exact original values, for example 17:25, On the way and ticked in F2. Nothing is written and no notice appears before the decision. Adopting takes 2 activations (Use latest saved values, Save pickup update). V2's no-op rule holds: no new revision and no notice, with the message "These values were already saved. No update or notice was created." | Yes, target | `raw/AC3-*.json`, `screens/AC3-*` |

## 2. Regression check

The A3 matrix ([traceability-v2.md](../traceability-v2.md)) marks FR-001, FR-004, FR-005 and FR-008 fully satisfied. It also marks the revised FR-017, FR-018 and FR-019 fully satisfied against the revised spec. I re-verified each one by running the same scripted flow on V2 and on this branch and comparing what each did.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| FR-001: original pickup windows stay fixed | Yes. Every save in AC-2, the race and the AC-3 adoptions kept Outbound at 09:00 to 09:20 and Return at 17:00 to 17:30. | `raw/AC2-*.json`, `raw/AC3-*.json` |
| FR-004: a rider contact request is reviewed without rescheduling | Yes, same as V2. "Demo request received. Dispatch can review it; your schedule has not changed.", then "Request marked reviewed. The trip schedule is unchanged." Both trips stayed unchanged. | `raw/regression-app.json`, `checks-branch/summary.md` |
| FR-005: shared demo, kept draft, no stale overwrite, reload persists | Yes, same as V2. A direct save after a peer update, with no review step, wrote nothing: the revision stayed at 2, the saved time at 9:18 and the draft fields were kept. The state persisted after a reload. The AC-2 race check also passed. | same, plus `raw/AC2-race-F2-pointer.json` |
| FR-008: simulated outcomes and retry keep separate attempt history | Yes, same as V2. The early-delay notice went to delivered and then acknowledged, with separate times. A second run went to unreachable and then retry, which added attempt 2 and kept the unreachable time. | `raw/regression-app.json` |
| FR-017: an elapsed estimate is flagged and not treated as arrival | Yes, same as V2. The rider view shows "The recorded estimate has passed. Arrival is not confirmed." and "Last recorded estimated arrival". | same |
| FR-018: truthful delivery timing | Yes, same as V2. The late-delivery notice shows "Delivery recorded at or after window end" and "Recorded delivery is not proof of acknowledgement or understanding." | same |
| FR-019: acknowledgement keeps keyboard focus, and a repeat is a no-op | Yes, same as V2. After Enter on Acknowledge, focus stays on the same button. The next Tab reaches the message box, and a second Enter writes nothing. | same |
| Existing automated tests | Yes. `node --test` passes 37 of 37: the 25 V2 tests unchanged, plus 12 new tests in `tests/draft-review.test.js`. V2 passes 25 of 25. My own terminal run after the session also gave 37 of 37. | `checks-branch/tests.txt`, `checks-v2-baseline/tests.txt` |

## 3. Problems found

| Problem | Stage | How the problem was detected | Type | Response |
| --- | --- | --- | --- | --- |
| In attempt 1, the agent implemented the change in one turn, straight from the first message, with no spec, plan or tasks (commit `7164871`, high effort, auto mode) | Specify (skipped) | `git log` and `ls specs` after the session: one code commit and no `specs/` folder | Maintenance issue. In discarded mode, nothing in the repository directs spec-first work: no specs, no constitution and no instruction file. The required first message ends with "Implement this change". Claude Code started in auto mode by default, so no permission prompt stopped the first code edit. | I archived the commit outside the working folder (`attempt-1/`), reset the branch to `4b6d5b9` and removed the commit from the reflog and object store. I then reran the session with plan mode on for the first message (attempt 2). |
| After any save in another tab, even a channel change, the editor announces "Trip information updated in another view" (`frontend/app.js:140`). `spec.md` (lines 82 to 86) says the message must not claim that this trip's arrival time or status changed. | Validate | Fresh-session probe, question 5. I confirmed it by reading both files. | Implementation defect, minor. The spec does not name which message it means. The comparison's own heading, "Saved data changed while you were editing", is neutral. | Recorded, not fixed in this sprint |
| `spec.md` "Current behavior" (lines 17 to 25) still describes the old warning and its "Refresh this form" button, which the change removed | Validate | Probe, question 5. Confirmed by reading the file. | Maintenance issue: stale statement | Recorded |
| `checklists/requirements.md` says "Nothing has been implemented or measured yet". `tasks.md` and `verification.md` record the work as done. | Validate | Probe, question 5. Confirmed by reading the files. | Maintenance issue: two artifacts disagree | Recorded |
| FR-010 means no-op saves in the new `spec.md` (line 111). It means recovery notices in the surviving test name `tests/v2-requirements.test.js:30` ("FR-010 revised"). | Validate | Probe, question 5. Confirmed with `grep`. | Maintenance issue: reused identifier. The old requirement IDs survive only in test names, so the new spec reused one. | Recorded |
| No file in the branch explains why the limits are 2 and 3 activations. The group's trade-off (a busier editor in exchange for explicit review) appears nowhere. | Validate | Probe, question 2 | Maintenance issue: missing rationale. That reasoning lives in sections 5 and 6 of the quality requirement, which this mode never received. | Recorded |

## 4. Interventions

The evaluated session (attempt 2) received no domain knowledge from outside the working folder. The agent asked no questions. Every intervention concerned the procedure.

| Moment | Knowledge supplied | Source of the knowledge |
| --- | --- | --- |
| 02:31, first message | Sections 1 to 3 of `quality-requirement.md` and the required sentence. This is the shared input, not an intervention. | The group's shared input |
| 02:34, plan mode | I declined the agent's implementation plan, because the mode requires a spec before code. | Assignment handout (agent could not see) |
| 02:34 | `/speckit-specify` with the instruction to recover existing behavior from the code and tests, write the spec only and commit it | Handout procedure (agent could not see). The folder content was visible to the agent. |
| 02:38 | I approved the agent's plan to write only the spec, and switched to auto mode | No knowledge supplied |
| 02:41 | `/speckit-plan`, with the instruction to continue without creating a constitution | Handout procedure, plus my own decision (my memory) |
| 02:43 | I approved the plan-stage plan | No knowledge supplied |
| 02:44 | `/speckit-tasks`, with the instruction to commit the tasks | Handout procedure |
| 02:47 | I approved the agent's own implementation plan. I did not send `/speckit-implement`. After the tasks commit, the agent proposed the implementation itself. It then worked through all 22 tasks in `tasks.md` without running the `/speckit-implement` skill. | No knowledge supplied |

Attempt 1 had no interventions. The agent finished in a single turn.

## 5. Fresh-session probe

I asked in a new Claude Code session in the working folder after the final commit, with Claude Opus 5.5 at medium effort and plan mode on. All five questions went in one message. The full answer is in [`evidence-discarded/probe-response.txt`](evidence-discarded/probe-response.txt). The substitutions reuse the accumulated evidence's wording, so the two probes are comparable: **[feature]** = *editing pickup information (ETA/status) in the dispatch editor when another tab saves a change to the trip*; **[quality]** = *usability / error prevention of concurrent editing: decision effort and draft loss*.

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for [quality] on [feature], and which file states the target? | Success criteria SC-001 to SC-005: 0 activations to open the comparison (minimum 1), at most 2 to keep and save (minimum 3), at most 2 to adopt (minimum 3), no lost or re-entered draft fields and no save against an unreviewed version. It added that `verification.md` reports all targets met. | Yes. These match AC-1 to AC-3. | `specs/001-draft-aware-editing/spec.md` (lines 136 to 143) |
| 2. Why was that target chosen, and what trade-off was accepted? | The reason is Frank's risk: a dispatcher discards a correct update or resubmits an outdated one. It stated that no file explains the 2 and 3 limits and that the source, A4-QR-01, is not in the repository. As the trade-off it named the locked preview (arrival time and status are read-only while previewing) and the rejected one-click save. | Partly. The reason is right, and the missing rationale is reported truthfully. The group's trade-off (section 6: a busier editor in exchange for explicit review) is absent. The trade-off it names is a design choice, not the requirement-level one. | `spec.md` (line 15), `research.md` (lines 13 to 19 and 29 to 37) |
| 3. What must not change when someone next modifies [feature]? | Inspection and preview never change the draft, save anything or create a notice. Only an explicit choice counts as a review, and a newer save invalidates it. Acceptance never carries over to the latest values. No-op saves stay no-ops. Every review action works by keyboard and results are perceivable. It noted that the tests cover the rules but not the interface. | Mostly. The new feature's rules are right. The older limits, such as stale-save rejection and fixed windows, appear only under question 4. | `spec.md` (FR-004, FR-006 to FR-012), `data-model.md` (line 26), `tests/draft-review.test.js` |
| 4. Which earlier rules about [feature] still apply after this change? | Outdated saves are rejected. Arrival-time validation, unknown estimates, terminal statuses, fixed pickup windows and notice rules are unchanged. Delay notices do not wait for driver acceptance, but change notices need it. The rider view, timestamp meanings and the contact workflow are unchanged. It noted that the original project documents were removed. | Yes. These match V2's rules and the boundaries in AC-1 to AC-3. It recovered them from code and tests. | `frontend/store.js` (lines 40 to 43), `frontend/domain.js` (lines 119 to 133), `tests/store.test.js`, `tests/v2-requirements.test.js`, `spec.md` (FR-013, FR-014), `README.md` |
| 5. Do any files in this repository disagree about how [feature] should behave? List the files. | Yes: the announcement wording (`app.js:140` against `spec.md:84` and `plan.md:103`), the stale "Current behavior" section (`spec.md:17-25`), the checklist's "nothing implemented" note (`checklists/requirements.md:35` against `tasks.md` and `verification.md`), and FR-010 reused (`spec.md` against `tests/v2-requirements.test.js:30`) | Yes. I confirmed each disagreement by reading the files (section 3). | The files listed |

Result: 3 answers correct, 1 mostly correct and 1 partly correct. I judged each answer against `quality-requirement.md` and the V2 specs. In discarded mode the V2 specs are not in the working folder. The probe still recovered V2's rules from code and tests. What it could not recover is the reasoning behind the numbers and the accepted trade-off, because that reasoning was never in the folder.
