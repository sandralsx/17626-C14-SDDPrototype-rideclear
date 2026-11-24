# Data Model (current)

Consolidated from [V1 data model](../001-trip-status/data-model.md) and the
[V2 revision](../002-truthful-updates/data-model.md), plus the A4-CR-1 per-tab draft.
All values are fictional, single-service-day fixtures. Saved `schemaVersion` is 1;
V2/A4 use storage key `rideclear:a3:v2:state` and never read the V1 key.

## DemoState (shared, persisted)

`schemaVersion` 1; `revision` (nonnegative integer, incremented only for material
mutations); `now` (minutes 0..1439, monotonic within a scenario); `serviceDate`
`2026-11-07`; `timezone` `America/New_York`; `channel` `sms|phone|email`; `trips`
(two TripLeg); `notices`; `requests`; `nextId`; `scenario` (`normal`, `early-delay`,
`late-discovery`, `unknown`, `elapsed-eta`, `late-delivery`). Reset/load replaces the
demo, but the adapter keeps the revision monotonic, so old editors remain stale.

## TripLeg

`id` `outbound|return`; `direction`, `origin`, `destination`, `vehicle`, `windowStart`,
`windowEnd` (immutable; start < end); `status` `scheduled|en-route|arrived|completed`;
`eta` null or 0..1439; `updatedAt` = simulated now at a material ETA/status update.

Derived condition (`tripCondition(trip, now)`, not stored): completed → arrived →
unknown (eta null) → elapsed (now > eta) → delayed (eta > end) → ahead (eta < start)
→ within window. An actual arrival is never inferred.

## Notice and Attempt

Notice: `id`, `tripId`, `kind` (`delay|recovery|unavailable|elapsed|change`), `eta`,
`windowStart`, `windowEnd`, `createdAt`, `earlyNoticeMiss`, `attempts`. Snapshots are
immutable. One material command creates at most one notice, by FR-010 priority.

Attempt: `channel`, `sentAt`, `outcome` (`sent|delivered|acknowledged|unreachable`),
`deliveredAt`, `acknowledgedAt`, `unreachableAt`. Allowed transitions: sent → delivered
→ acknowledged; sent → unreachable → retry (appends a new sent attempt on the current
channel). Derived `noticeTiming(notice, now)` (delay only): discovery before/late;
delivery before/late/pending/missing; followUp.

## ContactRequest

`id`, `tripId`, `eta` snapshot, `message` (1–500 trimmed chars, rendered as text),
`createdAt`, `reviewed`, `reviewedAt`. Review changes only the request.

## Per-tab UI state (not shared, not persisted)

Role, selected leg and unsent contact/clock/channel form text, as before.

**DispatchDraft** (A4-CR-1, one per leg, key `editor-<leg>`):

| Field | Meaning |
| --- | --- |
| `revision` | Saved revision the draft was started from |
| `original` | `{eta: 'HH:MM' or '', status, acceptedChange}`: the dispatcher's own draft, never overwritten by a preview |
| `choice` | `null`, `'keep'` or `'latest'` |
| `choiceRevision` | Saved revision displayed when the choice was made (the "reviewed version") |
| `candidate` | Values shown in the form for `'latest'`: the latest saved ETA/status with `acceptedChange: false`, plus any later edits |

Rules: the draft is stale when `revision !== state.revision`. While stale, the
comparison is shown. A choice authorizes a save only while `choiceRevision ===
state.revision`. A newer revision leaves `original`, `choice` and `candidate` in
place but outdated, so a save attempt at the old revision is rejected by the store.
Choosing `'keep'` shows `original`. Choosing `'latest'` rebuilds `candidate` from the
current trip. A successful or no-op save deletes the draft. A scenario load or reset
clears drafts.

## Persistence/consistency

Unchanged: the adapter re-reads storage under a Web Lock and rejects a stale
`expectedRevision` before invoking the pure command (`STALE_REVISION`). It then
persists the complete new state, or leaves durable state unchanged on failure. Other
tabs update through storage events. Without storage/locks the mode is temporary and
single-tab.
