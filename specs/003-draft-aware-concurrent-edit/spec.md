# Feature Specification: Draft-aware concurrent editing (A4-CR-1)

**Feature directory**: `specs/003-draft-aware-concurrent-edit` · **Branch**: `a4-accumulated-alt-js`

**Created**: 2026-11-30 · **Status**: Draft for review before planning

**Input**: Change request A4-CR-1 from Frank (dispatcher) and its refined quality requirement A4-QR-01 with acceptance criteria AC-1..AC-3, supplied as the task input for this change.

**Maintenance mode**: accumulated changes (flow-forward). `specs/001-trip-status` and `specs/002-truthful-updates` are frozen and stay byte-identical. This spec states **only what changes** and **what must not change**. Every rule in 001 and 002 that this file does not name remains in force with its original wording; where a rule here conflicts with an earlier paragraph, this file takes precedence for the dispatch pickup-information editor only.

## Why this change

Today a dispatcher with an unsaved pickup-information edit (001 FR-005, AS-15; 002 AS-25) sees *"The demo data changed. Review fresh values before saving."* and one action, **Refresh this form**, which discards the draft. Saving the draft is rejected as stale. The dispatcher cannot see the newer saved ETA/status beside their own draft, so they either discard a correct update or retype an outdated one, and the rider can receive a wrong pickup time during a disruption.

The change is a **change of intent** for the dispatch editor: a stale draft must become *reviewable and recoverable*, not only refreshable. It does not weaken the stale-write guard.

## User Scenarios & Testing

Shared fixture conditions: two tabs in one browser profile and origin, shared mode shown in the footer, reset V2 data (demo clock 08:45; Outbound window 09:00–09:20; Return window 17:00–17:30). Tab A enters the draft without saving; tab B, starting from the same reset, saves the peer ETA/status with its acceptance checkbox unchecked.

| Fixture | Leg | Draft ETA | Draft status | Draft acceptance | Peer ETA | Peer status |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Outbound | 09:15 | en-route | false | 09:18 | en-route |
| F2 | Return | 17:25 | en-route | true | 17:40 | en-route |
| F3 | Return | 17:25 | en-route | false | unavailable | scheduled |
| F4 | Return | 17:20 | scheduled | false | 17:15 | en-route |
| F5 | Return | unavailable | en-route | true | 17:20 | en-route |

### US-A4-1 — See what changed without losing my draft (P1)

A dispatcher whose draft has become stale sees the latest saved values next to their draft immediately, without opening anything and without the draft being changed.

**Independent test**: run any fixture; after tab A shows the change, read the comparison without pressing anything; then confirm no write, no notice and no draft change happened.

- **AS-26**: Given a stale editor draft on a leg, when the saved revision changes, then the editor shows, without any extra activation, a comparison that distinguishes four facts: *your draft ETA*, *your draft status*, *latest saved ETA*, *latest saved status*. The latest values are labelled as the current saved record with its revision and as-of time — never taken from a historical notice. An empty ETA reads **Estimate unavailable** on either side. Fields whose saved value differs from the value the draft started from are marked as changed in text, not by colour alone.
- **AS-27**: Showing, reading and leaving the comparison makes zero saved-state writes, creates zero notices and leaves the draft ETA, status and acceptance checkbox exactly as typed.
- **AS-28**: The comparison does not move focus when it appears (001 AS-16). Its controls are native, named buttons reachable with Tab/Shift+Tab and operable with Enter/Space; the change is announced in the existing polite status region.

### US-A4-2 — Keep my draft and save it against the version I reviewed (P1)

**Independent test**: from the warning, choose **Keep my draft** and **Save pickup update** (2 activations, no re-typing); a fresh peer view shows the draft values.

- **AS-29**: Choosing **Keep my draft** records the displayed saved revision as the reviewed revision and leaves all three draft fields unchanged. The next save is submitted against that reviewed revision and is accepted when no newer revision exists. Existing validation, no-op, notice-generation and terminal-state rules (001 FR-010/011/012, 002 FR-010 revised) apply to the saved values unchanged.
- **AS-30 (race)**: Given F2 and tab A has chosen to keep its draft against revision *r*, when tab B saves 17:50 before A saves, then A's save is rejected by the existing stale guard, A's candidate values are retained, and the comparison returns showing 17:50 as latest saved. Only a fresh explicit choice against the new revision allows the next save. No write ever uses an unreviewed revision.
- **AS-31**: While a comparison is unresolved, **Save pickup update** makes no write and tells the dispatcher to choose first.

### US-A4-3 — Preview the latest values, go back, or adopt them (P1)

**Independent test**: choose **Use latest saved values**, then **Restore my original draft** and confirm the three original values return without typing; repeat and save the latest values.

- **AS-32**: Choosing **Use latest saved values** places the latest saved ETA and status in the form as a candidate, with the acceptance checkbox **unchecked** (peer acceptance is not a stored fact and is never invented). This is a preview: no write, no notice.
- **AS-33**: Before the final save, **Restore my original draft** returns the exact original draft ETA, status and acceptance and shows the comparison again. The same control is available after **Keep my draft** and after a further peer update.
- **AS-34**: Saving an adopted candidate that equals the current saved record remains a no-op (001 FR-010): no revision increase, no notice, and the feedback says nothing new was saved.
- **AS-35**: After any review choice, focus moves to a meaningful control (Save after a choice; the first comparison choice after Restore), never to the document body.

## Requirements

New rules (numbering continues after 002 FR-019):

| ID | Rule | Traces to | Acceptance |
| --- | --- | --- | --- |
| **FR-020** | A stale dispatch-editor draft shows an inline draft/latest comparison of ETA and status with no extra activation; latest values come from the current saved trip and show revision and as-of; unavailable ETA is explicit; changed fields are labelled in text. | A4-CR-1; A4-QR-01; 001 FR-005, FR-002 | AS-26, AS-28 |
| **FR-021** | Review actions (show, keep, preview latest, restore) are client-only: no store write, no notice, no change to the original draft. | A4-QR-01 | AS-27, AS-32, AS-33 |
| **FR-022** | A save is allowed only against a revision the dispatcher explicitly reviewed; a newer saved revision invalidates the review and requires a fresh choice, retaining the candidate and the original draft. | A4-QR-01; 001 FR-005 | AS-29..31 |
| **FR-023** | Whole-form choice: keep the draft or adopt latest saved ETA/status. Adopted values never carry a driver-acceptance assertion; the dispatcher's own checkbox is preserved for the kept draft and restored with the original. | A4-QR-01; 001 FR-008 acceptance gate | AS-29, AS-32 |
| **FR-024** | The original draft is recoverable without re-entry until a successful save. | A4-QR-01 | AS-33 |
| **FR-025** | Review controls are keyboard-operable named buttons, keep a logical order, never drop focus to the body, and announce results in the existing status region. | 001 FR-006, 002 FR-019 | AS-28, AS-35 |

Revised rule (dispatch editor only): 001 AS-15's *"it receives a refresh prompt"* becomes *"it receives the FR-020 comparison"*. Discarding a draft is still possible by adopting the latest values.

## What must not change

- Store revision protection: every write still compares its expected revision with the latest saved revision inside the lock (001 FR-005, SC-005: zero silent overwrites).
- Immutable original windows (001 FR-001); rider display, wording and timestamp meanings (002 FR-017/018).
- Notice generation rules and priority, no-op behaviour, notice snapshots and attempt history (001 FR-010/011/015, 002 FR-010 revised).
- Meaning of the driver-acceptance checkbox and the accepted-change gate (001 FR-008).
- Contact, clock and channel forms keep their existing stale hint and refresh behaviour.
- Keyboard operation, labels, visible focus and polite announcements (001 FR-006/AS-16, 002 FR-019).
- Fictional-only simulation; no real send, reschedule or transport action (001 FR-009, constitution IV).

## Out of scope

Per-field merging, autosave, persistent draft storage across reload, production concurrency, cross-device sync and real message delivery.

## Assumptions

- **A4-PA-01**: "Saved version changed" is detected by the store revision. A revision change caused by another record (for example the other leg) still opens the comparison; the changed-field labels show whether this leg's values differ.
- **A4-PA-02**: Drafts remain in tab memory only, as in V2; a reload still discards them.
- **A4-PA-03**: The draft's starting values are taken from the saved trip at the moment the draft is first edited; they are used only to label changed fields.

## Success Criteria

- **SC-A4-01 (AC-1)**: F1–F5 each show all four facts immediately after the warning with 0 review-opening activations, 0 changed draft fields, 0 writes and 0 new notices; F1 and F5 complete by keyboard only.
- **SC-A4-02 (AC-2)**: F1–F5 keep-draft tasks succeed with 0 re-entered fields and ≤2 decision activations; the F2 race produces 0 writes on an unreviewed revision, 0 lost draft fields and 0 fabricated or duplicate notices.
- **SC-A4-03 (AC-3)**: F1–F5 previews are reversible with 0 re-entered fields and 0 writes or notices before the final decision; adopt-latest needs ≤2 activations; identical candidates remain no-ops.
