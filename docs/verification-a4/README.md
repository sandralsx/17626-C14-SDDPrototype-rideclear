# A4-CR-1 engineering verification (coding agent)

Date 2026-11-24. These are checks the coding agent ran against the current spec
([spec.md](../../specs/current/spec.md), FR-020, AS-26..30, AC-1..3). This is **not**
the student's evidence file, Step 5 independent check or Learning Log. The human
performs the independent Step 5 checks. Earlier V1/V2 evidence (`docs/evaluation-v1`,
`docs/verification-v2`) is historical and was not edited.

## Commits

`91dbcf2` consolidation → `43ab95b` CR-1 spec (approved by the human reviewer in
chat) → `b714877` plan/tasks → implementation commit (this document's commit).

## Automated checks

| Command | Result |
| --- | --- |
| `node --test` before implementation (new test file added, helpers absent) | 25 pass, 1 fail: `a4-draft-review.test.js` failed to load (`does not provide an export named 'chooseCandidate'`) |
| `node --test` after implementation | **34 tests, 34 pass, 0 fail** (25 existing + 9 new) |
| `node --check` on `frontend/app.js`, `domain.js`, `store.js` | pass |
| `node scripts/build.mjs` | 5 static assets (59625 bytes); asset list unchanged |

Node used: `C:\Software\nodejs\node.exe` **v20.16.0**. The default `node` on PATH is
v14.21.3 (too old). `package.json` declares ≥22; the bundled 24.22.1 mentioned in the
README is not present. Node ≥22 itself was therefore **not** exercised by this agent.

**Additional technical re-check by Codex (separate tool, not this agent).** The human
reported in chat on 2026-11-24 that Codex re-ran the existing tests with **Node
24.22.3** and that **all 34 passed**. This agent did not perform or observe that run.
The human did not perform it personally either. No output log of it is stored in this
repository. It is recorded here as a reported supplementary check. It does not
replace the Node 20.16.0 results above, and it is not part of the human's Step 5
independent checks, which remain to be done.

The new tests use two store instances sharing one storage to stand in for two tabs.
They cover: the helper contract; F1–F5 keep-draft and adopt-latest outcomes (final
values, revision, notice kinds, immutable window); the F2 race (STALE rejection, no
write, draft kept, fresh choice saves); a change to the other leg; and null ETA
preserved on both sides.

## Browser walkthrough

**Environment.** The Claude desktop app's built-in browser, Chromium
(`Chrome/156.0.8078.100`, an embedded browser, not stock Chrome), two tabs on
`http://localhost:4173` (`node scripts/serve.mjs`). Viewport emulated at 1280×900
CSS px; the pane scaled the screenshots down. The footer showed "Same-browser shared
demo · revision N" in both tabs. Each run started with "Reset normal trips". Reset
increments the revision but restores the fixture values: outbound 09:10 en route,
return 17:15 scheduled, clock 08:45, 0 notices.

**Method.**
- Setup (reset, view/leg selection, entering the draft in tab A, the peer save in
  tab B with acceptance unchecked) used the real form fields with dispatched
  input/change events and the real Save button.
- Counted decision activations used the real review and Save buttons.
- F1 keep path: real pointer clicks.
- Other pointer-path runs: `element.focus()` + `element.click()` on the same buttons
  (a UI test exercising the same controls).
- F1/F5 keyboard runs: real Tab/Shift+Tab/Space/Enter key presses only.
- Values were read from the DOM and from localStorage. No human completion times
  were measured.

**Observation.** The storage event reached the background tab with a visible delay
(under 1 s). Measurement started once tab A showed the warning.

### AC-1 comparison (5/5)

In every fixture the comparison appeared with the warning, with **0 review-opening
activations**. The four facts were correct and labeled. The draft fields, the saved
revision and the notice count were unchanged by inspection.

| Fixture | Draft column | Latest saved column | "Different" tags | Rev before / after inspection | Notices |
| --- | --- | --- | --- | --- | --- |
| F1 | 9:15 AM · On the way · Not checked | 9:18 AM · On the way | ETA | 25/25 (adopt run) | 0 |
| F2 | 5:25 PM · On the way · Checked | 5:40 PM · On the way | ETA | 13/13 | delay (from B) |
| F3 | 5:25 PM · On the way · Not checked | Estimate unavailable · Scheduled | ETA, status | 16/16 | unavailable (from B) |
| F4 | 5:20 PM · Scheduled · Not checked | 5:15 PM · On the way | ETA, status | 19/19 | 0 |
| F5 | Estimate unavailable · On the way · Checked | 5:20 PM · On the way | ETA | 22/22 | 0 |

Acceptance in the latest column read "Not part of the saved record". The heading read
"Saved revision changed from N to M".

### AC-2 keep draft (5/5) and race

| Fixture | Activations | Re-entry | Saved result (peer view) | Rev | Notices after | Window |
| --- | --- | --- | --- | --- | --- | --- |
| F1 (pointer) | 2 (Keep, Save) | 0 | 09:15 en route (read back in tab B) | 2→3 | none | 540–560 |
| F2 | 2 | 0 | 17:25 en route | 13→14 | delay, recovery | 1020–1050 |
| F3 | 2 | 0 | 17:25 en route | 16→17 | unavailable (no new) | 1020–1050 |
| F4 | 2 | 0 | 17:20 scheduled | 19→20 | none | 1020–1050 |
| F5 | 2 | 0 | unavailable, en route | 22→23 | unavailable | 1020–1050 |
| F1 keyboard | 2 (Space on Keep, Enter on Save) | 0 | 09:15 en route | 43→44 | none | 540–560 |

**Race (F2), run after the focus fix below:**
1. A chose Keep at rev 9.
2. B saved 17:50, giving rev 10. A's status line read "Your earlier choice was made
   for revision 9, but revision 10 is now saved…", and both choice buttons were
   unpressed.
3. A pressed Save: rejected with "The data changed in another view… Your draft and
   your choice are kept…". Rev stayed 10, notices stayed delay, delay. The draft
   (17:25, en route, checked) was intact and focus moved to "Keep my draft".
4. A chose Keep again, then Save: rev 11, 17:25 saved, notices delay, delay, recovery.

Result: 0 writes using an unreviewed revision, 0 lost draft fields, 0 duplicate
notices. The extra race activations are recorded separately.

### AC-3 preview/return (5/5) and adopt latest (5/5)

**Reversibility, preview latest → Keep my draft, no save:**
- F1 (rev 35), F2 (rev 5), F3 (rev 37), F4 (rev 39) and F5 (rev 41; and rev 46
  keyboard-only).
- The preview showed the peer's ETA/status with acceptance unchecked.
- Returning restored the exact original ETA, status and acceptance, with 0 typing.
- Revision and notices were unchanged.
- F1 also tried Save before any choice: it was blocked with "Choose … before
  saving. Nothing was saved."

**Adopt latest (Use latest saved values → Save):** 2 activations in every fixture
(F1–F5 pointer; F5 keyboard: Enter, Enter). Every one was a no-op:
- the revision was unchanged (25, 27, 29, 31, 33, 48);
- no notice was added and `updatedAt` was unchanged;
- the feedback read "No change saved: these values already match the latest saved
  version (revision N). No notice was created.";
- acceptance stayed unchecked.

### Keyboard and focus

- Tab order inside the editor: "Keep my draft" → "Use latest saved values" → ETA
  (hour, minute and AM/PM segments are separate native stops) → Vehicle status →
  Driver accepted → Save.
- Focus stayed on the activated named control after each choice. It moved to "Keep
  my draft" after a stale rejection, and stayed on Save after save or no-op.
- A visible focus ring was observed on Save.

**Defect found and fixed during the walkthrough.** In the first race run, focus fell
to `BODY` after a successful save made the review buttons disappear. `restoreFocus`
now falls back to Save when a `review-*` control has gone. The race was re-run and
focus ended on `save-trip`.

### Other observations

No console errors. The rider view still showed the window, ETA and status. At 1280
px, `scrollWidth` 1265 ≤ `innerWidth` 1280.

## Not verified / limitations

- No stock Chrome, no 375 px or 200% zoom check, no screen reader. This agent ran no
  Node ≥22 test; Codex's reported Node 24.22.3 run (above) is the only ≥22 data point.
- The human's Step 5 independent checks have not been done yet.
- Pointer-path activations other than F1 were programmatic clicks on the real
  controls, not physical mouse input.
- Drafts are lost on reload (out of scope by FR-020).
- The race was exercised with B saving after A had chosen. The case "B saves before
  A's first choice" is covered by the tests and the comparison updates.
- Public deployment was not updated.
