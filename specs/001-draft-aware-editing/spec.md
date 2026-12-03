# Feature Specification: Draft-Aware Concurrent Editing

**Feature Branch**: `a4-discarded-qingyuan`

**Created**: 2026-12-03

**Status**: Draft

**Input**: Change request A4-CR-1, from Frank, dispatcher: "The form warns me that someone changed the trip, but I still cannot compare the new arrival time with what I was typing before I decide what to save. I need to see what changed without throwing away my draft."

**Source requirement**: A4-QR-01, with acceptance criteria AC-1, AC-2 and AC-3

## Why This Change

A dispatcher who cannot compare the newer arrival time with the draft either discards a correct update or resubmits an outdated one. The rider then gets a wrong pickup time during a disruption.

### Current behavior

This folder has no project documents. The behavior below was recovered from the application code and its tests.

- The trip editor holds three draft values: estimated arrival (ETA), vehicle status and the driver-acceptance checkbox.
- When saved data changes during an edit, the draft stays in the form and a warning appears. The warning does not show the latest saved values next to the draft.
- The warning's only action, "Refresh this form", discards the draft with no way back.
- Saving from an outdated version is rejected and the draft is kept. The dispatcher has no way to review the newer version and then save that draft, except to refresh and type it again.
- The warning appears after **any** saved change, including a notice outcome or a channel preference. It does not mean this trip's ETA or status changed.

## User Scenarios & Testing *(mandatory)*

Fixtures F1–F5 and the counting rules are defined under [Verification Protocol](#verification-protocol).

### User Story 1 - Compare without losing the draft (Priority: P1)

When another tab changes the trip while a dispatcher is editing, the dispatcher sees the draft and the latest saved values side by side. Looking at them changes nothing.

**Why this priority**: This is Frank's request, and the other two stories depend on it.

**Independent Test**: For each fixture, trigger the warning, read the comparison and leave without saving. Check the four facts, then check that the draft, saved version and notice count are unchanged. (AC-1)

**Acceptance Scenarios**:

1. **Given** an unsaved Return draft of 17:25 / On the way, **When** another tab saves 17:40 / On the way, **Then** the dispatcher can read both ETAs and both statuses, with each labelled as the draft or the latest saved version.
2. **Given** either version has no ETA, **When** the dispatcher compares them, **Then** that ETA reads as unavailable, not as zero, blank or an invented time.
3. **Given** a draft with the acceptance checkbox ticked, **When** the dispatcher inspects the comparison and leaves it, **Then** all three draft values are unchanged, nothing was saved and no notice was created.
4. **Given** only a keyboard, **When** the dispatcher performs the review, **Then** every review control is reachable and named, and focus stays on a meaningful control.

---

### User Story 2 - Keep the draft and save it safely (Priority: P1)

After seeing the latest saved values, the dispatcher keeps the draft and saves it without typing it again. The save succeeds only against the version they reviewed.

**Why this priority**: Without it, a dispatcher with the correct information must still re-enter it. An unsafe version of it could silently overwrite someone else's update.

**Independent Test**: For each fixture, keep the draft and save it, then read the result in a fresh view. Run the F2 race check. (AC-2)

**Acceptance Scenarios**:

1. **Given** the dispatcher has reviewed the latest version, **When** they keep the draft and save, **Then** the draft's ETA and status are saved with no re-entry and the original pickup window is unchanged.
2. **Given** the dispatcher has not reviewed the latest version, **When** they try to save, **Then** the save is rejected, the draft is kept and the review is available.
3. **Given** the dispatcher has reviewed F2's 17:40 update, **When** another tab saves 17:50 before they save, **Then** their save is rejected, their candidate values are kept and a fresh review is offered.
4. **Given** that rejected save, **When** the dispatcher explicitly reviews the 17:50 version and saves again, **Then** the save succeeds.

---

### User Story 3 - Preview or adopt the latest values (Priority: P2)

The dispatcher can preview the latest saved values, return to the original draft, or finish by adopting the latest values.

**Why this priority**: It makes accepting a colleague's correct update as easy as keeping the draft, and makes a wrong choice recoverable.

**Independent Test**: For each fixture, preview the latest values and return to the draft. Repeat the fixture and finish by adopting the latest values. (AC-3)

**Acceptance Scenarios**:

1. **Given** the dispatcher is previewing the latest values, **When** they return to their draft before saving, **Then** its ETA, status and acceptance checkbox are restored exactly, with no typing.
2. **Given** a draft with acceptance ticked, **When** the dispatcher chooses the latest values, **Then** acceptance is not ticked for those values unless the dispatcher ticks it.
3. **Given** the latest values are chosen, **When** the dispatcher finishes, **Then** the selected and saved values match the other tab's update, and no extra saved version or notice is created.

### Edge Cases

- **Another update arrives while the latest values are being previewed**: the previewed values stay as the candidate but no longer count as reviewed. The original draft is still recoverable.
- **The dispatcher edits the draft while the comparison is visible**: the draft side of the comparison matches what is now in the draft.
- **The dispatcher changes a value during a preview**: the original draft is not overwritten.
- **The saved change did not affect this trip's ETA or status**: a review is still required, but the message does not claim that those values changed.
- **The draft matches the latest saved values**: saving is a no-op.
- **The latest status is Vehicle arrived or Trip completed**: it is shown as recorded. The comparison adds no arrival claim of its own.
- **The dispatcher switches trip leg or view and comes back**: the draft is kept, as it is today. Each leg keeps its own draft.
- **The dispatcher has no unsaved draft**: the form shows the latest saved values and no comparison is needed.

## Requirements *(mandatory)*

### Functional Requirements

**Compare**

- **FR-001**: When saved data changes during an unsaved trip edit, the editor MUST make the draft ETA, draft status, latest saved ETA and latest saved status available together.
- **FR-002**: The comparison MUST label which values are the draft and which are the latest saved version, and MUST state that the saved version changed. Latest values MUST come from the current trip record, not from a past notice.
- **FR-003**: An absent ETA on either side MUST be shown as unavailable.
- **FR-004**: Inspecting or previewing MUST NOT change the trip, create a notice, or alter or discard the original draft, including its acceptance checkbox.

**Choose**

- **FR-005**: The dispatcher MUST be able to explicitly choose either the whole retained draft or the whole set of latest saved values.
- **FR-006**: Until the final save, the dispatcher MUST be able to leave the comparison or preview and recover the original draft without re-entry. The trip editor's warning MUST NOT offer an action that irrecoverably discards the draft.
- **FR-007**: Choosing the latest values MUST NOT carry over the draft's acceptance or present acceptance as a saved fact. Acceptance of those values requires a new, explicit dispatcher action.

**Save**

- **FR-008**: A save MUST succeed only if the version the dispatcher reviewed is still the latest saved version.
- **FR-009**: Any further saved change MUST invalidate the review and require a fresh, explicit one. A rejected save MUST keep the candidate values and the original draft.
- **FR-010**: Finishing with values that match the saved record MUST remain a no-op. Feedback MUST NOT claim that a new update was made.

**Accessibility**

- **FR-011**: Every review action MUST work by keyboard, have an accessible name and follow a logical order. Focus MUST NOT fall to the document body.
- **FR-012**: Completion and rejection MUST be reported in a way that sighted and screen-reader users can perceive.

**Preserve existing behavior**

- **FR-013**: ETA validation, unknown-ETA handling, terminal statuses, fixed pickup windows, notice rules and notice history MUST remain unchanged.
- **FR-014**: The rider view, timestamp meanings, contact workflow and the explicit acceptance required before sending a change notice MUST remain unchanged.

### Key Entities

- **Draft**: A dispatcher's unsaved ETA, status and acceptance checkbox for one trip leg. It exists only in the open tab.
- **Latest saved version**: The current stored ETA and status for the trip, with a revision that increases after each saved change. It does not store driver acceptance.
- **Reviewed version**: The saved version the dispatcher had in front of them when they made an explicit choice.
- **Candidate**: The values that the next save would submit: either the draft or the previewed latest values.

## Success Criteria *(mandatory)*

### Measurable Outcomes

SC-001 to SC-003 cover all five fixtures. The outcome column is required in every case; only the activation limit differs between target and minimum.

| ID | Outcome | Target | Minimum acceptable |
| --- | --- | --- | --- |
| **SC-001** (AC-1) | 5/5 fixtures show 4/4 correct facts, with 0 changed or lost draft fields, 0 saved changes and 0 new notices from inspection | 0 activations to open the review | At most 1 |
| **SC-002** (AC-2) | 5/5 keep-draft tasks succeed with 0 re-entered fields | At most 2 decision activations | At most 3 |
| **SC-003** (AC-3) | 5/5 previews are reversible, with 0 re-entered draft fields and 0 saved changes or notices before the final decision. 5/5 adoptions match the saved values | At most 2 decision activations to adopt | At most 3 |

- **SC-004** (AC-2 race check): 0 saves use an unreviewed version, 0 draft fields are lost and 0 notices are fabricated or duplicated. This has no lower minimum.
- **SC-005**: The F1 and F5 review paths can be completed using only Tab, Shift+Tab, Enter and Space.

### Verification Protocol

**Setup**

- Use the fictional demo in Dispatch view, with two tabs in one browser profile and origin. The footer must confirm shared mode. Separate devices are not valid.
- Use Chrome at 1280×900 CSS pixels when available, and record the actual size. No network latency claim is made.
- Reset to the normal fixture before each row. The demo clock reads 08:45. The original windows are Outbound 09:00–09:20 and Return 17:00–17:30.
- In tab A, select the leg and enter the draft without saving. Tab B starts from the same reset state, selects the same leg and saves the peer values with acceptance unticked.
- Start measuring when tab A visibly reports the change.

| Fixture | Leg | Draft ETA | Draft status | Draft acceptance | Peer ETA | Peer status |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Outbound | 09:15 | en-route | false | 09:18 | en-route |
| F2 | Return | 17:25 | en-route | true | 17:40 | en-route |
| F3 | Return | 17:25 | en-route | false | unavailable | scheduled |
| F4 | Return | 17:20 | scheduled | false | 17:15 | en-route |
| F5 | Return | unavailable | en-route | true | 17:20 | en-route |

**Expected notices**

These follow from the existing notice rules, which this feature does not change. Each list is cumulative from the reset.

| Fixture | After the peer save, and after adopting latest | After keeping and saving the draft |
| --- | --- | --- |
| F1 | none | none |
| F2 | delay | delay, recovery |
| F3 | unavailable | unavailable |
| F4 | none | none |
| F5 | none | unavailable |

**Counting**

- A **decision activation** is a click, or an equivalent Enter or Space press, that opens the review, chooses a candidate or saves. Setup, scrolling and Tab navigation do not count.
- Count from the first visible warning to the final successful choice or save.
- Restoring an ETA, status or checkbox by hand after inspection is **re-entry**. Record it separately.
- The cancel-and-return exploration and the extra race steps are recorded separately and do not count toward the activation limits.

**Procedure**

1. **AC-1**: Record the three draft values, the saved revision and the notice count. Open the review if needed, read the four facts and leave without saving. Compare everything with the recorded values.
2. **AC-2**: Review, keep the draft and save. Read the result in a fresh peer view, and check the window, notices and saved revision.
3. **AC-2 race check**: Repeat F2. After A opens the review and before A saves, B saves 17:50. A's save must be rejected, and only an explicit new review may allow a later save. Expected notices at the end: delay, delay, recovery.
4. **AC-3**: Preview the latest values, return and check all three draft values. Repeat the fixture and finish by adopting the latest values. Record the saved revision and notice count before inspection and after the final action.
5. Repeat the F1 and F5 paths by keyboard only. Record the actual route and any unavailable step.
6. If a required action does not exist, report the task as unavailable and failed. Do not record zero activations or invent a completion time.

## Assumptions

- The dispatcher uses the existing demo. No new role or permission is needed.
- "Latest saved" means the latest version that has reached the dispatcher's tab. If a newer one has not arrived yet, the save check in FR-008 still prevents an overwrite.
- Explicitly choosing a candidate while the latest values are available counts as reviewing that version. The warning appearing does not.
- The "Refresh this form" action on the clock, channel and contact forms is outside this change.

### Out of Scope

- Per-field merging, autosave and drafts that survive closing or reloading the tab
- Concurrency across devices or in production
- Real message delivery, automatic rescheduling or any transport action
