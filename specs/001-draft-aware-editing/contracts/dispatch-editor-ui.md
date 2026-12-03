# UI Contract: Trip Editor Comparison

This applies only to the "Update pickup information" form in Dispatch view.

## Comparison

It appears at the top of the form, before the ETA field. It is a named group headed **Saved data changed while you were editing**.

| | Your draft (not saved) | Latest saved (revision N) |
| --- | --- | --- |
| Estimated arrival | Draft ETA, or "Estimate unavailable" | Saved ETA, or "Estimate unavailable" |
| Vehicle status | Draft status | Saved status |
| Driver acceptance | "Checked" or "Not checked" | "Not stored" |

- Column and row headings are real table headings.
- The draft column always shows the original draft, even during a preview, and updates while the dispatcher types.
- Saved values come from the current trip record.

## Controls

| Control | Effect | Saves anything? |
| --- | --- | --- |
| **Keep my draft** | Marks revision N as reviewed and shows the draft in the form | No |
| **Use latest saved values** | Marks revision N as reviewed, shows the saved values in the form and unticks acceptance | No |
| **Save pickup update** (existing) | Saves what the form shows | Yes |

- The first two are toggle buttons that expose whether they are selected. Neither is selected while a review is needed.
- A short line below them says what the form is showing and what to do next.
- During a preview, ETA and status are locked and acceptance is not.
- "Refresh this form" is not offered in this form. Other forms keep it.

## Keyboard and focus

- The order is: Keep my draft, Use latest saved values, ETA, status, acceptance, Save pickup update, Send change notice.
- After a choice, focus stays on the chosen button.
- When an update arrives from another tab, focus stays where it was.
- After a save is rejected as out of date, focus moves to the comparison group. The ETA is not marked invalid.
- After a successful save, focus stays on Save pickup update.

## Messages

These use the existing live status message.

| Event | Message |
| --- | --- |
| Keep my draft | Your draft is kept. Save when ready. |
| Use latest saved values | Previewing the latest saved values. Your draft is kept until you save. |
| Save changed the trip | Existing message |
| Save changed nothing | These values were already saved. No update or notice was created. |
| Save rejected as out of date | Existing message, also shown in the form |
