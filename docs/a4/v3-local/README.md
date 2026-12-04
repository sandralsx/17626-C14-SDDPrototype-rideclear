# Prototype V3: build and release

**Status: published as a separate public Site on 2026-12-04.**
[Open V3](https://rideclear-a4-v3-c14.tomato-star.chatgpt.site) · [release provenance](../../release-v3.md).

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

## Published release

The five verified assets were published to a new V3 Site, with a separate Site identity and origin. The existing V2 Site and its hosting manifest are unchanged. The deployed package contains application assets and hosting metadata; academic documents and raw session logs remain in the group repository.

[Release record](../../release-v3.md) · [machine-readable deployment metadata](../../release-v3.json).
The build manifest above records the original local preparation; publication status and the actual URL are recorded in the release metadata.
