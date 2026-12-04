# Research: Draft-Aware Concurrent Editing

The existing code and tests answered every technical question. There are no open clarifications, and no outside research was needed.

## 1. Show the comparison inline

**Decision**: Show the comparison in the trip form as soon as the draft is out of date.

**Rationale**: It needs no opening click, which meets the AC-1 target. The draft stays visible and editable, and there is no dialog focus to manage.

**Alternatives considered**: A dialog or a "Review changes" button would meet only the minimum.

## 2. Use the existing Save button to finish

**Decision**: The two choices change local state only. Save commits the candidate.

**Rationale**: Choosing and saving takes two activations, which meets the target. The dispatcher can still change their mind between the two.

**Alternatives considered**: "Save my draft" and "Adopt latest" buttons that act at once would take one activation, but would leave no preview to return from (FR-006).

## 3. Keep the store's revision check

**Decision**: Choosing a candidate records the displayed revision. The form sends that revision when it saves.

**Rationale**: `store.commit` already rejects an outdated revision inside a lock. Updating the revision only on an explicit choice makes it mean "reviewed".

**Alternatives considered**: Updating the revision when the comparison appears would allow saves nobody had reviewed. Comparing only ETA and status would weaken the existing check.

## 4. Lock ETA and status during a preview

**Decision**: While the latest values are selected, ETA and status cannot be edited. Acceptance can. To enter a third value, the dispatcher returns to the draft.

**Rationale**: There are only ever two versions, so nothing typed can be lost when another update arrives. The spec requires only a whole-form choice.

**Alternatives considered**: Editing the preview would create a third version that needs its own recovery path.

**Cost**: A dispatcher who wants to adjust the latest ETA slightly must return to the draft and type it.

## 5. Untick acceptance for adopted values

**Decision**: The latest values start with acceptance unticked. The comparison shows acceptance as "Not stored" for the saved version.

**Rationale**: The trip record has no acceptance field, so any other value would be invented (FR-007).

**Alternatives considered**: Carrying over the draft's tick would claim acceptance of values the driver may not have seen.

## 6. Test rules in Node and the editor in Chrome

**Decision**: Cover the draft helpers and store together with `node --test`. Check the interface with two real tabs.

**Rationale**: The project has no browser test dependency. Cross-tab events, keyboard order and focus need a real browser.

**Alternatives considered**: Adding a browser test framework is more than this change needs.
