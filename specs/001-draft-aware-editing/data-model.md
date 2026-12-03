# Data Model: Draft-Aware Concurrent Editing

Only tab-local draft data changes. The stored trip, notice and revision formats stay the same.

## Trip draft

There is one per trip leg, held in memory under the existing `editor-<leg>` key.

| Field | Meaning |
| --- | --- |
| `revision` | The saved revision the draft started from or was last reviewed against |
| `values` | The dispatcher's own `eta`, `status` and `acceptedChange` |
| `choice` | Empty, `draft` or `latest` |
| `latest` | The saved values being previewed, with `acceptedChange` starting as false. Empty unless `choice` is `latest` |

**Derived values**

- **Candidate**: `latest` when `choice` is `latest`; otherwise `values`. The form shows and saves the candidate.
- **Needs review**: `revision` differs from the current saved revision.
- **Show comparison**: the draft needs review, or `choice` is set.

**Rules**

- A choice never changes `values`.
- Typing changes `values`, except during a preview, when only the acceptance in `latest` can change.
- Only an explicit choice moves `revision` forward.
- ETA uses the form's `HH:MM` text. An empty string means unavailable.

## States

| State | Comparison | Can save? |
| --- | --- | --- |
| **Editing**: revision is current, no choice | Hidden | Yes |
| **Needs review**: revision is out of date | Shown, neither choice selected | No, the store rejects it |
| **Draft kept**: revision is current, `choice` is `draft` | Shown | Yes |
| **Previewing latest**: revision is current, `choice` is `latest` | Shown | Yes, as a no-op |

| From | Event | To |
| --- | --- | --- |
| Any state | Saved revision changes | Needs review, with the candidate and `values` kept |
| Needs review, Previewing latest | Keep my draft | Draft kept |
| Needs review, Draft kept | Use latest saved values | Previewing latest |
| Any state that can save | Save succeeds, including a no-op | Draft removed |
| Needs review | Save is rejected | Needs review, with nothing lost |
| Any state | A sample scenario is loaded in this tab | Draft removed, as today |
