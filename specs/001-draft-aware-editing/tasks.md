---

description: "Task list for draft-aware concurrent editing"
---

# Tasks: Draft-Aware Concurrent Editing

**Input**: Design documents from `/specs/001-draft-aware-editing/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [UI contract](contracts/dispatch-editor-ui.md)

**Tests**: Included, because the spec defines fixtures and the plan calls for `tests/draft-review.test.js`.

**Organization**: Tasks are grouped by user story. Stories 2 and 3 build on the comparison from Story 1.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: The user story the task belongs to

## Phase 1: Setup

- [ ] T001 Run `npm test` from the repository root and confirm that the 25 existing tests in `tests/` pass before any change

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The draft rules that every story uses

- [ ] T002 Add the exported pure helper `draftCandidate(draft)` to `frontend/domain.js`. It returns `draft.latest` when `draft.choice` is `latest`, and `draft.values` otherwise
- [ ] T003 In `frontend/app.js`, make `dispatchEditor` fill the form from `draftCandidate`. Make the `input` handler keep a trip draft's `revision`, `choice` and `latest` when it stores typed values. Other forms keep their current behavior

**Checkpoint**: `npm test` passes and the editor behaves as before

---

## Phase 3: User Story 1 - Compare without losing the draft (Priority: P1) 🎯 MVP

**Goal**: The dispatcher sees the draft and the latest saved values together as soon as another tab saves

**Independent Test**: For F1–F5, all four facts are correct with no extra click, and the draft, saved revision and notice count do not change

- [ ] T004 [US1] In `frontend/app.js`, add the comparison to the trip form in place of `staleHint` text. Show it when the draft's revision differs from the saved revision. Use the heading, table, labels and named group in `contracts/dispatch-editor-ui.md`. Read saved values from the trip record and show an absent ETA as "Estimate unavailable". Keep the "Refresh this form" button until T010
- [ ] T005 [US1] In the `input` handler in `frontend/app.js`, update the draft column in place as the dispatcher types, without a full render
- [ ] T006 [P] [US1] Style the comparison in `frontend/styles.css` using the existing warning palette. It must fit the editor column at 1280×900 and in a narrow window

**Checkpoint**: Frank's request is met: both versions are visible and the draft is intact

---

## Phase 4: User Story 2 - Keep the draft and save it safely (Priority: P1)

**Goal**: The dispatcher keeps the draft and saves it against the version they reviewed, with no re-entry

**Independent Test**: F1–F5 save the draft in two activations. In the F2 race, the outdated save is rejected and nothing is lost

### Tests for User Story 2

> Write these first and confirm that they fail

- [ ] T007 [US2] Create `tests/draft-review.test.js`, using two stores that share one storage and lock, as `tests/store.test.js` does. For F1–F5, keep the draft, save it, and check the saved values, fixed window and expected notices from `spec.md`. Add the F2 race: the 17:50 update blocks the save, the draft is unchanged, and the save succeeds only after a new review

### Implementation for User Story 2

- [ ] T008 [US2] Add the exported pure helper `reviewDraft(draft, choice, trip, revision)` to `frontend/domain.js`. For `draft`, it returns a copy with the reviewed `revision` and `choice` set, `latest` empty and `values` unchanged
- [ ] T009 [US2] In `frontend/app.js`, add the **Keep my draft** toggle button and its click handling. Apply the choice only if the button's revision is current and no save is in progress. Keep the comparison visible after a choice, keep focus on the button, and show the contract's status line and message
- [ ] T010 [US2] In `frontend/app.js`, remove "Refresh this form" from the trip form only. The clock, channel and contact forms keep it
- [ ] T011 [US2] In `run()` in `frontend/app.js`, when a trip save fails with `STALE_REVISION`, move focus to the comparison group and do not mark the ETA invalid. Keep the existing error message
- [ ] T012 [US2] In `frontend/app.js`, skip the store subscriber's render while this tab is saving, and read the newest store state when the save finishes. This stops the comparison from flashing after a successful save

**Checkpoint**: The dispatcher can compare, keep and save safely

---

## Phase 5: User Story 3 - Preview or adopt the latest values (Priority: P2)

**Goal**: The dispatcher can preview the latest values, return to the exact draft, or finish with the latest values

**Independent Test**: For F1–F5, previewing and returning restores all three draft fields. Adopting takes two activations and creates no saved revision or notice

### Tests for User Story 3

> Write these first and confirm that they fail

- [ ] T013 [US3] In `tests/draft-review.test.js`, for F1–F5, preview the latest values and return, and check that ETA, status and acceptance match the original draft. Then adopt the latest values and check that acceptance starts as false and that the revision and notices do not change. Also check that a further update during a preview keeps both the candidate and the original draft

### Implementation for User Story 3

- [ ] T014 [US3] Extend `reviewDraft` in `frontend/domain.js` for `latest`. Copy the trip's ETA (through `timeInput`) and status into `latest`, set its `acceptedChange` to false, and leave `values` unchanged
- [ ] T015 [US3] In `frontend/app.js`, add the **Use latest saved values** toggle button, with the contract's status line and message
- [ ] T016 [US3] In `frontend/app.js`, lock ETA and status while the latest values are the candidate, and make sure that the locked status is still submitted. Acceptance stays editable and is stored in `latest`, not in `values`
- [ ] T017 [US3] In `run()` in `frontend/app.js`, show the contract's "already saved" message when a trip save does not change the revision
- [ ] T018 [P] [US3] Style the selected choice and the locked fields in `frontend/styles.css`

**Checkpoint**: All three stories work

---

## Phase 6: Polish & Verification

- [ ] T019 Run `npm test` and `npm run build` from the repository root, and fix any failure in `frontend/` or `tests/`
- [ ] T020 Run the Verification Protocol in `specs/001-draft-aware-editing/spec.md` in Chrome with two tabs: F1–F5 for AC-1 to AC-3, then the F2 race. Record the actual window size, activations, re-entry, revisions and notices in `specs/001-draft-aware-editing/verification.md`, including any failure
- [ ] T021 Repeat the F1 and F5 paths using only Tab, Shift+Tab, Enter and Space. Record the route and focus at each step in `specs/001-draft-aware-editing/verification.md`
- [ ] T022 Check the rider view, the other dispatch forms and a narrow window, as listed in `specs/001-draft-aware-editing/quickstart.md`. Record the results in `specs/001-draft-aware-editing/verification.md`

---

## Dependencies & Execution Order

- **Setup → Foundational → US1 → US2 → US3 → Verification**
- US2 and US3 need the comparison from US1 (T004).
- US3 needs the choice handling from US2 (T008, T009).
- Within US2 and US3, the tests come before the implementation.
- T020 to T022 write to the same file, so run them in order.

### Parallel Opportunities

Most tasks edit `frontend/app.js`, so few can run in parallel. The two styling tasks can, once the UI contract's structure is agreed:

```text
US1: T006 (styles.css) alongside T004 and T005 (app.js)
US2: none
US3: T018 (styles.css) alongside T014 to T017 (domain.js, app.js)
```

## Implementation Strategy

1. **MVP**: Complete T001 to T006. Frank can compare both versions. "Refresh this form" stays until there is a safe replacement.
2. **Safe saving**: Add US2. This is the smallest version worth releasing, because it lets the dispatcher save the draft after comparing.
3. **Preview and adopt**: Add US3.
4. **Accept**: Complete T019 to T022 before calling the change done.
