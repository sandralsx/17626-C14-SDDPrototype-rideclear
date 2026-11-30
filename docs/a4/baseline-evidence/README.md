# V2 baseline evidence for A4 Steps 1–3

Collected 2026-11-23 through AI-controlled browser actions and the existing Node test runner. These are technical baseline observations, not human participant trials, individual Claude Code mode evidence, or a student Learning Log. No code was changed to obtain a failing result.

## Provenance and scope

- Frozen V2: tag `v2`, peeled commit `fd85ce812870ec0e42b17a56b736d172e74a9967`.
- Current documentation baseline before A4: default branch `main`, commit `39703f6cbebd1770dd78386c315c96c0a8174ab5`.
- Public UI: https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site
- B11 lists the SHA-256 hashes of all five frontend files exported from the frozen tag; every file matches the original working copy.
- Source copy: `git archive v2 frontend tests package.json scripts`, extracted into a disposable workspace. The existing test suite returned **25 passes, 0 failures**, recorded in B12. This is not a substitute for later Step 5 checks.
- Initial browser-reported desktop context: 1280×900 CSS pixels, DPR 1. These are observed browser values, not a physical-screen or performance claim.

## Evidence index

| Evidence | Observation |
| --- | --- |
| B01 JSON/JPG | Peer change while the Return draft contains 17:25, en-route and checked acceptance. The warning appears and the draft is retained. A historical notice is visible separately; it is not an authoritative editor comparison. |
| B02 JSON | A stale save is rejected; the saved revision does not advance. |
| B03 JSON/JPG | Refresh replaces ETA 17:25 with 17:40 and clears the draft checkbox. The replacement makes current values available by discarding the candidate. |
| B04 JPG | F1's ordinary within-window peer update produces no notice; the stale editor offers no fresh-current/draft comparison. |
| B05-F1–F5 JSON | Complete fixture inputs, saved peer fields, retained stale draft, rejected submission and post-refresh values. |
| B05 summary | 5/5 retained drafts, 5/5 rejected stale saves, 5/5 draft replacements after Refresh. |
| B06 JSON/JPG | One late-delivery rider card contains 81 whitespace-separated words. This measures density, not human comprehension. |
| B07 JSON/JPG | After acknowledgement, the dispatch view still shows the late-delivery follow-up qualification and no proof-of-understanding claim. |
| B11 JSON | Frozen source hashes and working-copy equality. |
| B12 TXT | Existing tests, including immutable windows, no-op behavior, unknown/terminal states, timestamps, contacts and stale revisions. |
| B13 JSON/JPG | Real nested browsing contexts measure widths 375/320, with client/scroll widths 360/360 and 305/305 in the normal fixture. |
| B14 JSON/JPG | The long late-delivery fixture has the same zero-overflow results. Ack, contact and submit control bounds stay within their frame's content width. |
| `invalid-attempts/` | B08/B09 requested narrow viewports but actually remained at 1280. B10 requested zoom but did not change the observed metrics. **These attempts do not support a mobile or 200% pass.** |

## Repeat the selected-request baseline

1. Open two tabs of V2 in one browser profile. Confirm that the footer reports the shared demo rather than temporary mode.
2. In A, expand Demo controls and select Reset normal trips. Select Dispatch view and the relevant leg from the fixture table in `../quality-requirement.md`.
3. Enter A's draft ETA/status/checkbox without saving. In a freshly reloaded B, select Dispatch/the same leg, enter the peer ETA/status and save.
4. Return to A. Record its warning, current input values and available actions. Save the stale form; record rejection and the unchanged saved revision.
5. Click Refresh this form; record which draft values changed. Repeat after reset for all five fixtures.

The intended post-change comparison/keep/adopt routes do not exist in V2. Their new task completion is therefore 0/5, while their action counts are unavailable rather than zero. Existing safe rejection and non-writing refresh are reported as passing subchecks, not concealed to exaggerate the gap.

## Repeat the narrow-width check

The included `reproduction/reflow-harness.mjs` serves only the five original public assets. In that directory, export/extract the unchanged V2 frontend as `frozen-v2/frontend/`, then run `node reflow-harness.mjs` and open `http://127.0.0.1:4184/`. The page contains actual 375px and 320px frames and a visible Refresh measured widths button. Use the in-frame demo controls to load late delivery, select Return in both frames, then refresh the measurements. No application stylesheet is overridden by the harness.

These checks support reflow only in the recorded cases. Real browser 200% zoom, physical devices, assistive technology and full WCAG conformance were not established. The 200% portion of CR-3 remains explicitly open.

## Preserved limitations

There was no team meeting, independent teammate repetition or stakeholder acceptance trial. The record does not establish real ETA accuracy, actual delivery, comprehension, or outdoor safety. A new interaction is not implemented in this baseline package. Raw Claude Code session logs belong to later Steps 4–5 and are not fabricated here.
