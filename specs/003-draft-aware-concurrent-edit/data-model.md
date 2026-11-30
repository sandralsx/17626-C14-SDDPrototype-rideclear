# Data Model: Draft-aware concurrent editing

Only tab-memory review state is new. The persisted demo state (trips, notices, requests, `revision`) defined in 001/002 is unchanged.

## EditorDraft (tab memory, one per leg: key `editor-<legId>`)

| Field | Type | Meaning |
| --- | --- | --- |
| `revision` | integer | Saved revision the draft is based on, or — after a review choice — the revision the dispatcher reviewed. Passed to `store.commit` on save. |
| `values.eta` | `"HH:MM"` or `""` | Candidate ETA; `""` means unavailable. |
| `values.status` | one of 001 `STATUSES` | Candidate vehicle status. |
| `values.acceptedChange` | boolean | Dispatcher's own driver-acceptance assertion for this candidate. |
| `base` | `{ eta, status }` | Saved ETA/status when the draft started, refreshed to the reviewed saved values after a choice. Used only for changed-field labels. |
| `original` | `{ revision, values } \| null` | Exact first draft, kept from the first review choice until a successful save. |
| `choice` | `null \| "draft" \| "latest"` | Last review choice; `null` while unresolved or before any review. |

**Derived**: `needsReview(draft, savedRevision)` is true when `draft.revision !== savedRevision`.

## Transitions (all pure, no store call)

| Transition | From | Result |
| --- | --- | --- |
| `createDraft(trip, revision, values)` | first edit | `{ revision, values, base: trip ETA/status, original: null, choice: null }` |
| `editDraft(draft, values)` | typing in the form | replaces `values`; keeps `revision`, `base`, `original`, `choice` |
| `keepDraft(draft, trip, revision)` | stale draft | `original ??= {revision, values}`; `revision = savedRevision`; `base = saved`; `choice = "draft"`; values unchanged |
| `adoptLatest(draft, trip, revision)` | stale draft | `original ??= …`; `values = { saved ETA, saved status, acceptedChange: false }`; `revision`, `base` as above; `choice = "latest"` |
| `restoreOriginal(draft)` | any draft with `original` | `values` and `revision` from `original`; `original = null`; `choice = null` (comparison reappears if saved revision moved) |
| successful save | reviewed draft | draft deleted (existing behaviour) |
| peer update | reviewed draft | nothing changes in the draft; `needsReview` becomes true again because the saved revision moved |

## Comparison facts (`comparison(draft, trip, revision)`)

`{ draft: { eta, status, acceptedChange }, saved: { eta, status, updatedAt, revision }, changed: { eta, status } }` — `eta` values are `"HH:MM"` or `""`; `changed.*` compares saved values with `draft.base`.
