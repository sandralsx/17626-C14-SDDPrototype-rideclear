# Implementation Plan: RideClear current (A4-CR-1 increment)

**Branch**: `a4-living-liushuxin` | **Date**: 2026-11-24 | **Spec**: [spec.md](spec.md)

**Input**: current living spec approved at `43ab95b`. Historical plans:
[V1](../001-trip-status/plan.md), [V2](../002-truthful-updates/plan.md). This plan
describes the whole current system and the CR-1 increment. Written by hand in the
plan-template structure. `setup-plan.ps1` was not run because it would overwrite
this file with the template.

## Summary

The V2 system stays as it is: pure domain commands, a revision-guarded localStorage
store with Web Locks, and a DOM app with rider and dispatch views. CR-1 replaces the
destructive "Refresh this form" control for a stale dispatch pickup draft with an
inline comparison. It shows the draft and the latest saved ETA/status, and has two
whole-form choice buttons, "Keep my draft" and "Use latest saved values". Each
choice is bound to the revision it was made against. Saving submits the chosen
candidate with that revision, so the existing store guard rejects any choice that a
newer peer save has made obsolete.

## Technical Context

**Language/Version**: JavaScript ES modules. Node ≥22 is declared. In this
workspace the host default is v14 and the tests run on `C:\Software\nodejs` v20.16.0;
the README's bundled 24.22.1 is not present.
**Primary Dependencies**: none (no packages)
**Storage**: browser localStorage + Web Locks (unchanged key `rideclear:a3:v2:state`)
**Testing**: `node --test` (domain/store unit tests) plus a manual browser walkthrough
**Target Platform**: desktop/narrow browsers. Static assets: 5 files, unchanged list.
**Constraints**: no new files in the public asset list, no new runtime packages, no
schema change, no persisted drafts.

## Constitution Check

| Principle | Status |
| --- | --- |
| I Traceable needs | FR-020 traces to A4-CR-1 (Frank) and G05/G02/G06. A4-PA-01..06 are labeled engineering interpretations. |
| II Specify first | Spec revised and approved (`43ab95b`) before this plan, the tasks and any code. |
| III Accessible, truthful | Comparison labels sources and shows "Estimate unavailable"; acceptance is never invented; keyboard-operable named buttons with aria-pressed; focus is kept by the existing capture/restore. |
| IV Bounded simulation | No new send, transport or schedule action. Choice/preview is UI state only. |
| V Evidence-based | New unit tests are written first. The browser walkthrough is recorded as agent engineering verification, not student evaluation. |

Gate: pass, no violations.

## Design

1. **Pure draft-review helpers** (`frontend/domain.js`, new section, UI state only):
   `editorValues(trip)`, `startDraft(values, revision)`, `editDraft(draft, values)`,
   `chooseCandidate(draft, choice, trip, revision)`, `draftReview(draft, trip, revision)`
   and `submission(draft, revision)`. They never touch `DemoState`.
2. **App** (`frontend/app.js`): the editor draft becomes a `draft` object (see
   data-model). When it is stale, render the comparison region (`role="group"`,
   heading, table, two choice buttons with aria-pressed, a choice status line)
   in place of the refresh hint. The fields show the original draft or the latest
   candidate according to the choice. Save:
   - with no current choice: reject in the UI with an associated error, no commit;
   - with a choice: commit `updateTrip` with the candidate at the choice's revision.
   A no-op commit (unchanged revision) clears the draft and announces that nothing
   changed. A STALE rejection keeps the draft and candidate, marks the choice
   outdated and asks for a fresh choice.
3. **Styles**: comparison table and choice-button pressed state using the existing tokens.
4. **No store/schema change**: the store's revision guard is the integrity mechanism.

## Project Structure

```text
specs/current/   spec.md, plan.md, research.md, data-model.md, contracts/, quickstart.md, tasks.md
frontend/        domain.js (+ draft-review helpers), app.js (editor review UI), styles.css
tests/           a4-draft-review.test.js (new); existing suites unchanged
```

## Complexity Tracking

None. Risks: this is a manual UI walkthrough, not an automated browser test.
Drafts are lost on reload (accepted under FR-020's scope).
