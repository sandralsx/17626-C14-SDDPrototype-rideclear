# Implementation Plan: Draft-Aware Concurrent Editing

**Branch**: `a4-discarded-qingyuan` | **Date**: 2026-12-03 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-draft-aware-editing/spec.md`

## Summary

When saved data changes during an unsaved trip edit, the dispatcher needs to compare the draft with the latest saved values, choose one and save it safely. The trip editor's stale warning becomes an inline comparison with two choices. The choices change only the open tab. The existing Save button and the store's revision check finish the task.

Each path needs 0 activations to open the review and 2 to finish (choose, then save), which meets the targets in SC-001 to SC-003.

## Technical Context

**Language/Version**: JavaScript (ES modules) in the browser; Node.js 22 or later for tests and scripts

**Primary Dependencies**: None, and none will be added

**Storage**: Browser `localStorage`, with Web Locks to serialize saves. The stored format does not change

**Testing**: `node --test` for draft and save rules; Chrome with two tabs for the editor

**Target Platform**: Desktop Chrome at 1280×900 for acceptance; existing narrow layouts must still work

**Project Type**: Static single-page web application

**Performance Goals**: None beyond current behavior. The spec makes no latency claim

**Constraints**: No change to stale-write rejection, notice rules or the rider view. `scripts/build.mjs` and `scripts/serve.mjs` allow only five named frontend files

**Scale/Scope**: One form, two trip legs, one browser profile

## Constitution Check

`.specify/memory/constitution.md` does not exist, so there are no constitution gates to evaluate, before or after design. It was not created, as instructed.

## Project Structure

### Documentation (this feature)

```text
specs/001-draft-aware-editing/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
├── contracts/dispatch-editor-ui.md
└── tasks.md                        # Created later by /speckit-tasks
```

### Source Code (repository root)

```text
frontend/
├── domain.js                       # Add pure draft-review helpers
├── app.js                          # Comparison, choices, input and save feedback
├── styles.css                      # Comparison, selected choice and locked fields
├── store.js                        # Unchanged
└── index.html                      # Unchanged
tests/
├── draft-review.test.js            # New
└── (existing tests)                # Unchanged
```

**Structure Decision**: Keep the current structure. The helpers go in `domain.js` so that they can be tested without a browser and the build and serve file lists stay the same.

## Design

### Draft rules (`frontend/domain.js`)

Add two pure helpers: one returns the draft after a review choice, and the other returns the candidate values that the form shows and saves. They reuse `timeInput`. `applyCommand` does not change. See [data-model.md](data-model.md).

### Editor (`frontend/app.js`)

1. **Render**: `dispatchEditor` shows the comparison when the draft is out of date or a choice has been made. Form fields come from the candidate. Other forms keep `staleHint`.
2. **Choose**: The click handler applies the choice only if the button's revision is still current and no save is in progress. Otherwise the comparison is shown again.
3. **Type**: The `input` handler currently replaces the whole draft entry. For the trip form it must keep the review state, write to the active candidate and update the draft column in place. A full render would interrupt typing.
4. **Save**: The submit handler passes the form's revision, as it does now. During a preview, the locked status field must still be submitted.
5. **Report**: `run()` moves focus to the comparison after a stale save, and uses a separate message when nothing changed.
6. **Avoid a flash**: `store.commit` notifies the page before `run()` removes the saved draft, which would briefly show the comparison. Skip that intermediate render, then read the newest store state when the save finishes.

Exact labels, focus and messages are in [contracts/dispatch-editor-ui.md](contracts/dispatch-editor-ui.md).

### Requirement coverage

| Requirements | Covered by |
| --- | --- |
| FR-001 to FR-003, SC-001 | Inline comparison |
| FR-004 to FR-007, SC-002, SC-003 | Local choices, with the original draft stored separately |
| FR-008, FR-009, SC-004 | Reviewed revision plus the existing store check |
| FR-010 | Existing no-op save, with its own message |
| FR-011, FR-012, SC-005 | Native buttons, stable focus and the existing live status message |
| FR-013, FR-014 | No change to `applyCommand`, `store.js` or the rider view; existing tests |

## Risks

| Risk | Handling |
| --- | --- |
| A held Enter key rejects a save, then approves the new version | Focus moves to the comparison group, which does nothing on Enter |
| A peer update arrives while a choice button has focus | Both choices become unselected and the table shows the new revision. The next press applies to what is displayed |
| The warning appears after an unrelated saved change | The message says that saved data changed, not that the ETA or status did |
