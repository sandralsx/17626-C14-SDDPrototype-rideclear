# Tasks: RideClear current (A4-CR-1 increment)

**Input**: [spec.md](spec.md) (approved `43ab95b`), [plan.md](plan.md),
[data-model.md](data-model.md), [contract](contracts/ui-and-state.md).
Historical task lists: [V1](../001-trip-status/tasks.md) (T001..),
[V2](../002-truthful-updates/tasks.md) (V2-T01..08). All are complete and remain the
record of how FR-001..019 were built. Unchecked means pending, not a claim.

Format: `[ID] [P?] [Story] Description`

## Phase 1: Specification (done before any code)

- [x] A4-T01 Consolidate V1/V2 specs into `specs/current/spec.md`; mark the old dirs historical (`91dbcf2`)
- [x] A4-T02 Revise current spec for A4-CR-1: FR-020, AS-26..30, AC-1..3 (`43ab95b`); human review approval recorded
- [x] A4-T03 Current plan, research, data model, contract and quickstart consistent with the spec

## Phase 2: Tests first (US8)

- [x] A4-T04 [US8] `tests/a4-draft-review.test.js`: helper contract (original never overwritten by a preview; acceptance cleared for latest and restored for keep; null ETA preserved; no-choice submission blocked; outdated choice submits its old revision)
- [x] A4-T05 [US8] Same file: F1–F5 keep-draft and adopt-latest outcomes through the real store with two store instances (final ETA/status, revision, notice count; adopt-latest is a no-op; immutable window)
- [x] A4-T06 [US8] Same file: F2 race. B saves 17:50 after A chooses → A's save is rejected with STALE, no write, draft kept; a fresh choice then saves
- [x] A4-T07 Run the suite and confirm the new tests fail before the implementation

## Phase 3: Implementation (US8)

- [x] A4-T08 [US8] `frontend/domain.js`: draft-review helpers per contract (pure, UI state only)
- [x] A4-T09 [US8] `frontend/app.js`: draft object, comparison region, choice buttons, save gating, no-op/STALE feedback and focus; remove the destructive refresh for the pickup editor only
- [x] A4-T10 [P] [US8] `frontend/styles.css`: comparison table and pressed choice state with existing tokens

## Phase 4: Verification and documentation

- [x] A4-T11 `node --test` (all suites), `node --check` on frontend modules, `node scripts/build.mjs`
- [x] A4-T12 Browser walkthrough in two same-origin tabs: F1–F5 keep/adopt/reversibility, F2 race, F1/F5 keyboard-only. Record actual activations, values, revisions, notice counts and viewport in `docs/verification-a4/` — done; one focus defect found and fixed (see docs/verification-a4)
- [x] A4-T13 Update still-active docs to point to the current spec: README. `docs/implementation-map.md` (V1) and `docs/v2-requirements-change-register.md` are version-specific historical records, so they were left unchanged; the CR-1 trace lives in the spec (FR-020) and `docs/verification-a4/`. Historical V1/V2 evidence untouched
- [x] A4-T14 Stage and commit (no push)

## Dependencies

T04–T07 come before T08–T10; T11 comes before T12; T13–T14 come last. T10 is
independent of T08/T09.
