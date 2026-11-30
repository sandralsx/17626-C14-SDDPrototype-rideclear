# Implementation Plan: Draft-aware concurrent editing (A4-CR-1)

**Branch**: `a4-accumulated-alt-js` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-draft-aware-concurrent-edit/spec.md`. Earlier plans in `specs/001-trip-status` and `specs/002-truthful-updates` are frozen and remain the record of the existing architecture; this plan describes only the delta.

## Summary

When a dispatcher's pickup-information draft becomes stale, replace the editor's discard-only *Refresh this form* hint with an inline comparison of the draft and the latest saved ETA/status, plus three client-only review actions: **Keep my draft**, **Use latest saved values** and **Restore my original draft**. A save is submitted against the revision the dispatcher explicitly reviewed, so the existing store guard (001 FR-005) still rejects any write on an unreviewed revision. Review state lives in a new pure module so it can be unit-tested without a browser.

## Technical Context

**Language/Version**: JavaScript ES modules in the browser; Node 22+ for tests and the static build (unchanged)

**Primary Dependencies**: none (unchanged; no new runtime or dev packages)

**Storage**: unchanged `localStorage` + Web Locks shared demo state. Drafts and review state stay in tab memory only (A4-PA-02); the persisted schema and `STORAGE_KEY` do not change.

**Testing**: `node --test` (existing runner); new unit tests for the review module and a store race test

**Target Platform**: desktop Chrome at 1280×900 for the acceptance fixtures; existing narrow-screen layout must keep working

**Project Type**: static single-page web prototype (`frontend/` → `dist/`)

**Performance Goals**: no new goal; review actions are synchronous re-renders with no I/O

**Constraints**: fictional demo only; no write or notice from review actions; keyboard operable; whole-form choice only

**Scale/Scope**: one editor form, two trip legs, five fixtures plus one race check

## Constitution Check

*GATE: checked before research and re-checked after design.*

| Principle | Check | Result |
| --- | --- | --- |
| I. Traceable stakeholder needs | Every new rule FR-020..025 traces to A4-CR-1 / A4-QR-01 and to the 001/002 rules it relies on. No new stakeholder testimony is invented; A4-PA-01..03 are labelled interpretations. | Pass |
| II. Specify before implementation | spec.md committed (b8e8138) before this plan; plan and tasks precede code. Earlier specs are not edited — the change enters as a new feature directory, as the flow-forward mode requires. | Pass |
| III. Accessible, truthful communication | Comparison uses text labels (not colour), named native buttons, defined focus targets and the existing polite live region. Adopted values never assert driver acceptance. | Pass |
| IV. Bounded simulation | No real send, reschedule or transport action; review is client-side only. | Pass |
| V. Evidence-based verification | Unit tests cover F1–F5, race, restore and no-op; browser walkthrough is listed separately in quickstart.md. Agent checks are not presented as the student's evidence. | Pass |

Post-design re-check: the design adds one module and changes no persisted state or store contract; all gates still pass.

## Project Structure

### Documentation (this feature)

```text
specs/003-draft-aware-concurrent-edit/
├── spec.md
├── plan.md              # this file
├── research.md          # design decisions R1–R8
├── data-model.md        # EditorDraft and review transitions
├── quickstart.md        # how to run F1–F5 and the race check
├── contracts/
│   └── ui-and-state.md  # delta to the 001/002 UI and state contracts
├── checklists/
│   └── requirements.md
└── tasks.md             # from the tasks step
```

### Source Code (repository root)

```text
frontend/
├── review.js     # NEW: pure draft/review state transitions and comparison facts
├── app.js        # CHANGED: editor renders comparison, review buttons, save gate, focus, no-op feedback
├── styles.css    # CHANGED: comparison table and review banner styles
├── domain.js     # unchanged
├── store.js      # unchanged (revision guard reused as-is)
└── index.html    # unchanged
scripts/build.mjs # CHANGED: copy review.js into dist/
dist/             # rebuilt output
tests/
├── review.test.js        # NEW: FR-020..025 on F1–F5, restore, re-review
└── store.test.js         # CHANGED: add F2 race against the real store guard
```

**Structure Decision**: keep the existing flat `frontend/` module layout. Isolating review logic in `review.js` keeps `app.js` a rendering layer and lets Node tests cover the rules without a DOM.

## Complexity Tracking

No constitution violations to justify. The one structural addition (`review.js`) is listed in the build allow-list so the build's "unexpected public asset" guard keeps working.
