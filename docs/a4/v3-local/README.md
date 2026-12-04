# Prototype V3: local release preparation

**Status: prepared and verified locally; not deployed as a public website.**
The V3 preparation and RTM are included in the authorized GitHub material update.
No V3 Site, public V3 URL or final course submission has been created.

| Item | Value |
| --- | --- |
| Selected mode / branch | Living spec / `a4-living-liushuxin` |
| Source snapshot | `1493d55fe508bb1547ac441f24472b3ca5015da2` |
| Evaluated implementation | `6b2e2e51d278727241110493c1dfc93259032580` |
| Static build | Five unchanged application assets, generated into `dist/v3` |
| Local automated check | Node 24.22.3: 34 passed, 0 failed |
| Local HTTP check | Five assets returned HTTP 200; every SHA-256 matches the selected and evaluated source |
| Browser acceptance evidence | Existing [Living Step 5 record](../evidence-living.md); no redundant acceptance run |
| V2 | [Existing public V2](https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site), unchanged by this work |

## Build and preview locally

From the group repository, with Node 22+ and the selected source commit available
in the local Git object database:

```text
node scripts/prepare-v3.mjs
node scripts/serve-v3.mjs
```

The preview uses `http://127.0.0.1:4174`. Open two tabs at that same origin/profile
for the documented shared-state fixtures. The temporary validation server was
stopped after the checks. The main repository's ordinary `npm run build` still
builds its preserved V2 application; use the explicit V3 preparation command above.

[Build manifest](build-manifest.json) · [local validation](validation.json) ·
[updated RTM](../../traceability-v3.md).

## Publication remaining after local review

When publication is later authorized, publish the contents of `dist/v3` to a **new,
separate V3 deployment**, then record its actual returned URL here and in the
README. Do not reuse the existing V2 Site identity in `.openai/hosting.json`,
overwrite the V2 deployment, invent a URL or run a helper that synchronizes source
while the local-only instruction is in effect. No new Site ID has been registered.
The static output contains only the five application assets, not logs, interviews,
specifications or the Learning Log reference draft.

After publication, V2 and V3 must both be available at evaluation time. An online
V3 URL and completion/reconciliation of the user-supplied Learning Log remain
outstanding. Qingyuan's formal evidence, probe and five session logs are now
available on the default branch.
