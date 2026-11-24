# UI and State Contract (current)

Consolidated from the [V1 contract](../../001-trip-status/contracts/ui-and-state.md)
and the [V2 contract](../../002-truthful-updates/contracts/ui-and-state.md), plus the
A4-CR-1 dispatch draft review. No external HTTP or notification API.

## Domain commands (`applyCommand`, pure; unchanged by CR-1)

| Command | Inputs | Effect / errors |
| --- | --- | --- |
| `updateTrip` | tripId, eta (null or 0..1439), status, acceptedChange | Unchanged ETA/status is a no-op. Otherwise at most one notice, by priority: unavailable → delay → elapsed → recovery → accepted change. No notice for terminal legs. Window immutable. |
| `sendChange` | tripId, accepted | Rejects unless accepted; creates a change snapshot notice. |
| `setClock` | minute | Cannot move backwards; creates no notice. |
| `setChannel` | channel | Future attempts only. |
| `setOutcome` | noticeId, outcome | Allowed transitions only. |
| `retryNotice` | noticeId | Latest unreachable attempt only; history preserved. |
| `contact` / `reviewRequest` | | 1–500 trimmed chars with snapshot; review marks the request only. |
| `reset` / `loadScenario` | fixture | Replaces the synthetic session; the adapter keeps the revision monotonic. |

`commit(expectedRevision, command)` serializes updates. `STALE_REVISION` returns an
error and emits the newest state; it never applies a command to unreviewed data.

## Derived presentation (unchanged)

`tripCondition(trip, now)`, `noticeTiming(notice, now)`, labeled attempt history and
the stable acknowledgement control (FR-017..019) behave as in V2.

## Dispatch draft review helpers (A4-CR-1, pure, UI state only)

| Helper | Contract |
| --- | --- |
| `editorValues(trip)` | `{eta: timeInput(trip.eta), status, acceptedChange: false}` |
| `startDraft(values, revision, base)` | New draft with `original = values`, no choice; `base` = this leg's saved ETA/status when the draft started (used for `legChanged`) |
| `editDraft(draft, values)` | Edits go to `candidate` when the choice is `'latest'`; otherwise to `original`. Never both. |
| `chooseCandidate(draft, choice, trip, revision)` | `'keep'` → choice keep at `revision`; `'latest'` → `candidate = editorValues(trip)`, at `revision`. `original` untouched. |
| `draftReview(draft, trip, revision)` | `{stale, savedFrom, latestRevision, draft:{eta,etaInvalid,etaText,status,acceptedChange}, latest:{eta,status}, etaDiffers, statusDiffers, legChanged, choice, choiceCurrent, formValues}`. ETAs are minutes or null, and null displays "Estimate unavailable". `etaDiffers`/`statusDiffers` compare the draft with the latest saved values (shown as a "Different" tag). `legChanged` compares the latest saved values with `base`. |
| `submission(draft, revision)` | Not stale → `{values: original, revision: draft.revision}`. Stale with no choice → `null` (UI must block). Stale with a choice → `{values: formValues, revision: choiceRevision}`, even if outdated, so the store rejects it. |

## UI contract for the stale pickup editor

- The comparison region appears in the editor with the changed-data warning, with no
  extra activation. It contains a heading, the saved revision change (`N → M`), and a
  table with rows ETA / Vehicle status / Driver acceptance and columns "Your unsaved
  draft" / "Latest saved". Acceptance in the latest column reads "Not part of the
  saved record". It also notes whether this leg's saved values changed.
- Buttons `#review-keep` "Keep my draft" and `#review-latest` "Use latest saved
  values" are native buttons with aria-pressed. Only a current choice is pressed.
  `#review-status` describes the state: no choice yet / previewing latest / keeping
  draft / previous choice outdated.
- Save with no current choice: error in `#trip-error`, polite announcement, no commit.
  Focus stays on Save.
- Save outcomes are announced: saved; no change needed (matches latest); or rejected
  as stale (choose again; draft and candidate kept). After a STALE rejection, focus
  moves to `#review-keep` (the first choice button), never to the body.
- The destructive refresh control is not rendered for the pickup editor. Contact,
  clock and channel forms keep "Refresh this form".
- Focus capture/restore by element id continues across re-renders (peer updates,
  choices). If a focused `review-*` control disappears because the save succeeded,
  focus falls back to `#save-trip`. This was added after the walkthrough found focus
  dropping to the body.
