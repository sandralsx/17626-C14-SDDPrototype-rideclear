# Research: Draft-aware concurrent editing

Design decisions for [spec.md](./spec.md). Each records the decision, why, and what was rejected.

## R1 — Where review logic lives

- **Decision**: a new pure module `frontend/review.js` that takes and returns plain draft objects.
- **Rationale**: `node --test` can cover F1–F5, restore and re-review without a browser; `app.js` stays a rendering layer.
- **Rejected**: inline logic in `app.js` event handlers (untestable without a DOM); extending `domain.js` (that module models saved trip state, and review state must never be persisted).

## R2 — What "reviewed version" means

- **Decision**: the draft's `revision` field becomes the *reviewed* revision. A review choice sets it to the saved revision shown in the comparison; the save passes it to `store.commit(expectedRevision, …)`.
- **Rationale**: the store already compares the expected revision with the latest saved revision inside the lock (001 FR-005). Reusing it gives the race check (AS-30) without touching the store.
- **Rejected**: a separate "reviewed" flag or a store-side review token (duplicates the guard and changes the store contract).

## R3 — Saving while the comparison is unresolved

- **Decision**: block in the client with a message and no store call (AS-31).
- **Rationale**: the store would reject anyway; blocking first avoids a pointless error cycle and keeps "choose first" feedback clear.
- **Rejected**: disabling the Save button (removes it from the tab order and hides why).

## R4 — Marking which fields changed

- **Decision**: store a `base` snapshot (saved ETA/status) when the draft is first edited, and refresh it to the reviewed saved values after a choice. Compare the latest saved values with `base` to label "Changed since you started" / "Changed since you reviewed".
- **Rationale**: a revision change can come from the other leg (A4-PA-01); labels tell the dispatcher whether this leg actually differs. Text labels satisfy the non-colour rule (001 FR-006).
- **Rejected**: inferring the previous value from the newest notice (notices are immutable history and are not created for every save).

## R5 — Original draft and restore

- **Decision**: on the first review choice, copy `{ revision, values }` to `original`. **Restore my original draft** puts those values back and the old revision, so the comparison reappears. `original` survives further peer updates and is cleared only by a successful save.
- **Rationale**: FR-024 (recoverable without re-entry until save) and AS-33.

## R6 — Driver acceptance for adopted values

- **Decision**: adopting latest values sets `acceptedChange: false`. The comparison shows the draft's checkbox state, and on the saved side says acceptance is not stored with the trip.
- **Rationale**: acceptance is an operator assertion, not stored trip data (FR-023, 001 FR-008).

## R7 — Presentation and focus

- **Decision**: a `<table>` with a caption and row/column headers inside a labelled group at the top of the editor form; three native buttons. Focus moves to **Save pickup update** after Keep/Use latest and to **Keep my draft** after Restore; the comparison appearing never moves focus. Results go to the existing `#feedback` polite region.
- **Rationale**: table semantics read draft vs saved per field for screen-reader users; native buttons give Enter/Space and Tab order for free.

## R8 — No-op feedback

- **Decision**: after a trip-form save, compare revisions before and after; if unchanged, announce that the values already matched the latest saved record and nothing new was saved.
- **Rationale**: AS-34; the existing message ("Pickup information saved…") would be inaccurate for a no-op.
