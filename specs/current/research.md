# Research and decisions (current)

V1/V2 decisions remain in [V1 research](../001-trip-status/research.md) and
[V2 research](../002-truthful-updates/research.md). They are still in force: explicit
simulation, pure commands with revision-guarded persistence, an elapsed warning
rather than rejecting past input, and delivery evidence derived from existing
timestamps.

## A4-CR-1

- **Inline comparison vs. a review dialog**: inline was chosen. It meets the AC-1
  target of 0 opening activations, avoids focus trapping, and keeps the draft fields
  in place.
- **Whole-form choice buttons vs. radio group**: native buttons with aria-pressed
  were chosen. One Enter/Space press is one counted decision activation, and Tab
  order is predictable. Per-field merge is out of scope.
- **Integrity mechanism**: reuse the store's `expectedRevision` guard by submitting
  at `choiceRevision`. An obsolete choice is therefore rejected by the same code path
  that already prevents stale overwrites. No new store code is needed.
- **Adopt-latest acceptance**: the checkbox is cleared because the peer's acceptance
  is not stored. Returning to the draft restores the draft's checkbox.
- **Where the helpers live**: in `domain.js` as pure functions, to keep the five-file
  public asset list and make them unit-testable. They never read or write `DemoState`.
