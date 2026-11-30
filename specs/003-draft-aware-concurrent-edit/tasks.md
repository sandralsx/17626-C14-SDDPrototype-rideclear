# Tasks: Draft-aware concurrent editing (A4-CR-1)

**Input**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/ui-and-state.md](./contracts/ui-and-state.md)

**Tests**: requested — the spec's success criteria need automated coverage of F1–F5, the race and the no-op rule. Write each story's tests first and confirm they fail.

Unchecked means not done. Checked items were completed and checked by the implementing agent; they are not the student's acceptance evidence. Files in `specs/001-trip-status` and `specs/002-truthful-updates` must not be touched by any task.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: US1 = see what changed, US2 = keep draft, US3 = preview / restore / adopt

## Phase 1: Setup

- [x] T001 Record the starting commit and confirm `node --test` passes (25/25) before code changes
- [x] T002 Add `review.js` to the asset allow-list in `scripts/build.mjs`

## Phase 2: Foundational (blocks all stories)

- [x] T003 Create `frontend/review.js` with `createDraft`, `editDraft`, `needsReview` and `comparison` per data-model.md (no store or DOM access)
- [x] T004 In `frontend/app.js`, create and update the trip-form draft through `createDraft` / `editDraft` so `base`, `original` and `choice` survive typing

**Checkpoint**: existing tests still pass; editor behaviour unchanged.

## Phase 3: US1 — See what changed without losing my draft (P1) 🎯 MVP

### Tests

- [x] T005 [P] [US1] `tests/review.test.js`: for F1–F5, `comparison` returns the four facts (draft ETA/status, saved ETA/status), saved revision and as-of; unavailable ETA is `""` on either side; `changed` flags match the peer change
- [x] T006 [P] [US1] `tests/review.test.js`: `needsReview` and `comparison` do not mutate the draft or the saved state (deep-equal before/after)

### Implementation

- [x] T007 [US1] In `frontend/app.js`, render `#review-panel` (heading, captioned table, changed-field text) in place of `staleHint` for `#trip-form` only; keep `staleHint` for the other forms
- [x] T008 [US1] In `frontend/styles.css`, style the comparison table and changed labels with the existing palette (text cue, not colour alone)
- [x] T009 [US1] Confirm the panel appearing does not move focus and the existing peer-update announcement still fires

**Checkpoint**: F1–F5 show all four facts with 0 activations and 0 writes.

## Phase 4: US2 — Keep my draft and save against the reviewed version (P1)

### Tests

- [x] T010 [P] [US2] `tests/review.test.js`: `keepDraft` keeps all three values, sets `revision` to the saved revision, stores `original`, refreshes `base`
- [x] T011 [P] [US2] `tests/store.test.js`: F2 race — keep against revision r, peer saves 17:50 (r+1), save with r is rejected `STALE_REVISION`, saved ETA stays 17:50, notice count unchanged; a save after re-review with r+1 succeeds
- [x] T012 [P] [US2] `tests/review.test.js`: a further peer update makes `needsReview` true again for a kept draft, with candidate and `original` retained

### Implementation

- [x] T013 [US2] Add `keepDraft` to `frontend/review.js`
- [x] T014 [US2] In `frontend/app.js`, wire `#review-keep`, show `#review-banner`, move focus to `#save-trip`, announce the choice
- [x] T015 [US2] In `frontend/app.js`, block `#trip-form` submit while review is needed (no store call; message in `#trip-error` and the live region)
- [x] T016 [US2] In `frontend/app.js`, on a rejected stale trip save keep the draft and move focus to `#review-keep`

**Checkpoint**: keep path = 2 activations; race blocks the obsolete save.

## Phase 5: US3 — Preview, restore or adopt the latest values (P1)

### Tests

- [x] T017 [P] [US3] `tests/review.test.js`: `adoptLatest` gives saved ETA/status with `acceptedChange: false` for F1–F5; `restoreOriginal` returns the exact original values and revision; both are pure
- [x] T018 [P] [US3] `tests/review.test.js`: adopting values identical to the saved record then applying `updateTrip` is a no-op (same state object, no notice)

### Implementation

- [x] T019 [US3] Add `adoptLatest` and `restoreOriginal` to `frontend/review.js`
- [x] T020 [US3] In `frontend/app.js`, wire `#review-latest` (focus `#save-trip`) and `#review-restore` (focus `#review-keep`), with announcements
- [x] T021 [US3] In `frontend/app.js`, announce "nothing new was saved" when a trip-form save leaves the revision unchanged

**Checkpoint**: adopt path = 2 activations; restore needs no typing.

## Phase 6: Polish and verification

- [x] T022 Run `node --test`; all existing and new tests pass
- [x] T023 Run `node scripts/build.mjs` and confirm `dist/` matches `frontend/`
- [x] T024 Confirm `git diff --stat <start> -- specs/001-trip-status specs/002-truthful-updates .specify/memory` is empty
- [x] T025 Browser smoke check of F2 keep/adopt/race and F5 keyboard path following quickstart.md (agent check only; the student's own evidence is recorded separately)

## Dependencies

- T001–T004 before any story. US1 (T005–T009) before US2 and US3, because their buttons live in the comparison panel.
- US2 and US3 are independent of each other after US1. Within a story, tests before implementation.
- T022–T025 last.
