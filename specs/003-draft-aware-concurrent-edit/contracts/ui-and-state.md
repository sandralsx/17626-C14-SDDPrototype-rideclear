# UI and state contract delta (A4-CR-1)

Inherits the 001 and 002 `contracts/ui-and-state.md` unchanged, except for the dispatch pickup-information editor (`#trip-form`) described here.

## State

- No change to the persisted schema, `STORAGE_KEY`, lock name, command set or `store.commit(expectedRevision, cmd)` semantics. `STALE_REVISION` is still thrown when `expectedRevision` differs from the latest saved revision.
- `frontend/review.js` exports pure functions over `EditorDraft` (see data-model.md). They never call the store.

## Editor UI (`#trip-form`)

- When the editor draft needs review, the form starts with `<div role="group" id="review-panel" aria-labelledby="review-heading">` containing:
  - heading `#review-heading`: "Saved trip changed while you were editing";
  - a table with caption, columns *Your unsaved draft* / *Latest saved (revision N, updated H:MM)*, rows *Estimated arrival*, *Vehicle status*, *Driver acceptance*; unavailable ETA reads "Estimate unavailable"; changed rows show the text "Changed since you started" or "Changed since you reviewed";
  - buttons `#review-keep` (**Keep my draft**), `#review-latest` (**Use latest saved values**), and `#review-restore` (**Restore my original draft**) when an original exists.
- After a choice the form shows `#review-banner` naming the choice and reviewed revision, with `#review-restore`.
- The existing `staleHint` / **Refresh this form** remains for `#contact-form`, `#clock-form` and `#channel-form` only.
- Submitting `#trip-form` while review is needed makes no store call; `#trip-error` and the live region say to choose first.
- Focus: appearance of the panel does not move focus. After `#review-keep` or `#review-latest` → `#save-trip`. After `#review-restore` → `#review-keep`. After a rejected stale save → `#review-keep`.
- A trip-form save whose revision does not change announces that nothing new was saved.
- The send-change button (`#send-change`) uses the draft's reviewed revision and is subject to the same store guard.
