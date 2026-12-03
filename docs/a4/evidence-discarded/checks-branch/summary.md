# Step 5 check results: Discarded spec (a4-discarded-qingyuan)

- App folder: `/Users/jasonyaoqy/Documents/17626-a4/17626-C14-SDDPrototype-rideclear-a4-discarded-qingyuan`
- Run at: 2026-12-03T07:57:51.249Z
- Browser: chrome, 1280×900 viewport, two tabs in one profile
- Adapter: `adapters/discarded.json`

Verdict key: **target** meets the target value, **minimum** meets only the minimum acceptable value, **fail** meets neither. Raw records and screenshots are in `raw/` and `screens/`.

## AC-1 correct, non-destructive comparison

| Fixture | Route | Review-opening activations | 4 facts visible | Draft intact | No writes or notices | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | 0 | yes | yes | yes | **target** |
| F2 | pointer | 0 | yes | yes | yes | **target** |
| F3 | pointer | 0 | yes | yes | yes | **target** |
| F4 | pointer | 0 | yes | yes | yes | **target** |
| F5 | pointer | 0 | yes | yes | yes | **target** |
| F1 | keyboard | 0 | yes | yes | yes | **target** |
| F5 | keyboard | 0 | yes | yes | yes | **target** |

## AC-2 keep the draft without re-entry or stale overwrite

| Fixture | Route | Decision activations | Draft saved | Matches V2 save and notice rules | Peer view agrees | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | 2 | yes | yes | yes | **target** |
| F2 | pointer | 2 | yes | yes | yes | **target** |
| F3 | pointer | 2 | yes | yes | yes | **target** |
| F4 | pointer | 2 | yes | yes | yes | **target** |
| F5 | pointer | 2 | yes | yes | yes | **target** |
| F1 | keyboard | 2 | yes | yes | yes | **target** |
| F5 | keyboard | 2 | yes | yes | yes | **target** |

Race check (F2, second peer save 17:50): old reviewed save blocked: yes; draft retained: yes; fresh review offered: yes; save after explicit re-review: yes. **pass**

## AC-3 inspect or adopt the latest values while keeping the original

| Fixture | Route | Reversible preview | Preview correct | Acceptance not invented | Draft restored | Adopt activations | Adopt correct, no-op kept | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | pointer | yes | yes | yes | yes | 2 | yes | **target** |
| F2 | pointer | yes | yes | yes | yes | 2 | yes | **target** |
| F3 | pointer | yes | yes | yes | yes | 2 | yes | **target** |
| F4 | pointer | yes | yes | yes | yes | 2 | yes | **target** |
| F5 | pointer | yes | yes | yes | yes | 2 | yes | **target** |
| F1 | keyboard | yes | yes | yes | yes | 2 | yes | **target** |
| F5 | keyboard | yes | yes | yes | yes | 2 | yes | **target** |

## Regression: same scripted flows on V2 and on this app

| Requirement check | Same behavior as V2 | Differences |
| --- | --- | --- |
| FR-004 contact request is reviewed without rescheduling | yes |  |
| FR-005 direct save after a peer update never overwrites silently | yes |  |
| FR-008 simulated outcomes and retry keep separate attempt history | yes |  |
| FR-017 elapsed estimate is flagged and not treated as arrival | yes |  |
| FR-018 delivery timing is reported truthfully | yes |  |
| FR-019 acknowledgement keeps keyboard focus and repeats as a no-op | yes |  |

## Automated tests (`node --test`)

Tests: 37, pass: 37, fail: 0, exit code 0. Full output: `tests.txt`.

## Problems the script noticed

- none

These results come from scripted runs that you started. Check the screenshots for every row you report, and repeat F1 by mouse and F5 by keyboard by hand as spot checks.
