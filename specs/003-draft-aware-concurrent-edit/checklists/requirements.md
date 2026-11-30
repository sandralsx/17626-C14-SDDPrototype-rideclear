# Requirements Checklist: Draft-aware concurrent editing (A4-CR-1)

**Purpose**: Requirements-quality review of `spec.md` before planning
**Created**: 2026-11-30
**Feature**: [spec.md](../spec.md)

**Review Ownership**: Reviewer-owned. Mark an item `[x]` only after the reviewer confirms the criterion against `spec.md`. A checked item does not mean implementation is complete.

## Flow-forward scope

- [ ] CHK001 The spec states only what changes and what must not change; it does not restate 001/002 behaviour beyond naming the rule it relies on.
- [ ] CHK002 Every earlier rule the change touches is cited by ID (001 AS-15, FR-001/005/006/008/010/011/015; 002 FR-010/017/018/019, AS-25).
- [ ] CHK003 The single revised earlier statement (001 AS-15 "refresh prompt") is named explicitly and limited to the dispatch editor.
- [ ] CHK004 `specs/001-trip-status` and `specs/002-truthful-updates` are byte-identical to the starting commit.

## Completeness and testability

- [ ] CHK005 Each new rule FR-020..FR-025 maps to at least one acceptance scenario AS-26..AS-35.
- [ ] CHK006 Fixtures F1–F5 and the F2 race are stated with legs, draft values and peer values.
- [ ] CHK007 Success criteria SC-A4-01..03 carry the AC-1..AC-3 target values (activations, re-entry, writes, notices).
- [ ] CHK008 Unavailable ETA is handled explicitly on both the draft and the saved side.
- [ ] CHK009 Keyboard-only operation and focus destinations are specified for every review control.

## Integrity boundaries

- [ ] CHK010 The stale-write guard is preserved; no scenario allows a write against an unreviewed revision.
- [ ] CHK011 Driver acceptance is never inferred for adopted values; the original checkbox is preserved and restorable.
- [ ] CHK012 Review actions produce no writes or notices; identical candidates stay no-ops.
- [ ] CHK013 Out-of-scope items (per-field merge, autosave, persistent drafts, production concurrency, real delivery) are listed.
- [ ] CHK014 Assumptions A4-PA-01..03 are labelled as engineering interpretations, not stakeholder confirmation.

## Notes

- Leave an item unchecked if it needs clarification, and record the change in `spec.md` before planning.
