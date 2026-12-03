# Verification: Draft-Aware Concurrent Editing

**Date**: 2026-12-03 | **Result**: All criteria met their targets

## Environment

- Chrome 158.0.8127.107, headless, with two tabs in one profile. The reported size was 1280×900.
- The footer read "Same-browser shared demo".
- A script set the draft and peer values. Every choice and save was a real mouse or key event.
- Automated checks: `npm test` passed 37 of 37, and `npm run build` succeeded.

## Results by fixture

| Fixture | AC-1 facts correct | Opening activations | Preview and return | Keep draft: activations | Adopt latest: activations | Notices after keeping | Notices after adopting |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | 4/4 | 0 | Exact | 2 | 2 | none | none |
| F2 | 4/4 | 0 | Exact | 2 | 2 | delay, recovery | delay |
| F3 | 4/4 | 0 | Exact | 2 | 2 | unavailable | unavailable |
| F4 | 4/4 | 0 | Exact | 2 | 2 | none | none |
| F5 | 4/4 | 0 | Exact | 2 | 2 | unavailable | none |

For every fixture:

- No field was re-entered.
- Inspecting and previewing changed no saved data and created no notice.
- Keeping the draft created one saved revision. A fresh tab showed the draft's ETA, and the original window was unchanged.
- Adopting the latest values created no revision or notice, and acceptance started unticked.

## Race checks (F2)

- B saved 17:50 after A kept the draft but before A saved. A's save was rejected, all three draft values were kept and focus moved to the comparison.
- After a new review, A's save succeeded. The notices were delay, delay and recovery.
- B also saved 17:50 while A was previewing 17:40. A's save was rejected, and the original draft came back exactly.

## Keyboard only (F1 and F5)

Both fixtures gave the same routes, starting from the status field. Focus never reached the document body.

| Task | Route | Activations |
| --- | --- | --- |
| Keep draft | Shift+Tab to Keep my draft, Space, Tab to Save pickup update, Enter | 2 |
| Adopt latest | Shift+Tab to Use latest saved values, Enter, Tab to Save pickup update, Enter | 2 |
| Preview and return | Shift+Tab to Use latest saved values, Space, Shift+Tab to Keep my draft, Enter | Not counted |

## Other checks

- Typing a new time while comparing updated the draft column.
- The draft survived switching to the other leg and back.
- "Refresh this form" was still offered on the clock form, and not on the trip form.
- The rider view showed no comparison.
- There was no horizontal overflow at 1100 or 390 pixels wide, and no uncaught script errors.

## Not tested

- Screen reader output. Names, roles and the live status message are in place, but no screen reader was run.
- Browsers other than Chrome.
- Use by a real dispatcher.
