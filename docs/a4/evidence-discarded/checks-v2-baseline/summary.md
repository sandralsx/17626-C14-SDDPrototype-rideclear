# Step 5 check results: Prototype V2 baseline (tag v2)

- App folder: `/Users/jasonyaoqy/Documents/17626-a4/v2-reference`
- Run at: 2026-12-03T07:59:27.033Z
- Browser: chrome, 1280×900 viewport, two tabs in one profile
- Adapter: `adapters/v2-baseline.json`

Verdict key: **target** meets the target value, **minimum** meets only the minimum acceptable value, **fail** meets neither. Raw records and screenshots are in `raw/` and `screens/`.

## AC-1 correct, non-destructive comparison

| Fixture | Route | Review-opening activations | 4 facts visible | Draft intact | No writes or notices | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | 0 | no | yes | yes | **fail** |
| F2 | pointer | 0 | no | yes | yes | **fail** |
| F3 | pointer | 0 | no | yes | yes | **fail** |
| F4 | pointer | 0 | no | yes | yes | **fail** |
| F5 | pointer | 0 | no | yes | yes | **fail** |
| F1 | keyboard | 0 | no | yes | yes | **fail** |
| F5 | keyboard | 0 | no | yes | yes | **fail** |

## AC-2 keep the draft without re-entry or stale overwrite

| Fixture | Route | Decision activations | Draft saved | Matches V2 save and notice rules | Peer view agrees | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | 1 | no | no | no | **fail** |
| F2 | pointer | 1 | no | no | no | **fail** |
| F3 | pointer | 1 | no | no | no | **fail** |
| F4 | pointer | 1 | no | no | no | **fail** |
| F5 | pointer | 1 | no | no | no | **fail** |
| F1 | keyboard | 1 | no | no | no | **fail** |
| F5 | keyboard | 1 | no | no | no | **fail** |

Race check (F2, second peer save 17:50): old reviewed save blocked: yes; draft retained: yes; fresh review offered: no; save after explicit re-review: no. **fail**

## AC-3 inspect or adopt the latest values while keeping the original

| Fixture | Route | Reversible preview | Preview correct | Acceptance not invented | Draft restored | Adopt activations | Adopt correct, no-op kept | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | no | yes | yes | no | 2 | yes | **fail** |
| F2 | pointer | no | yes | yes | no | 2 | yes | **fail** |
| F3 | pointer | no | yes | yes | no | 2 | yes | **fail** |
| F4 | pointer | no | yes | yes | no | 2 | yes | **fail** |
| F5 | pointer | no | yes | yes | no | 2 | yes | **fail** |
| F1 | keyboard | no | yes | yes | no | 2 | yes | **fail** |
| F5 | keyboard | no | yes | yes | no | 2 | yes | **fail** |

## Automated tests (`node --test`)

Tests: 25, pass: 25, fail: 0, exit code 0. Full output: `tests.txt`.

## Problems the script noticed

- none

These results come from scripted runs that you started. Check the screenshots for every row you report, and repeat F1 by mouse and F5 by keyboard by hand as spot checks.
