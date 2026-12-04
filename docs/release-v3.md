# Prototype V3 release — Living spec

Published on 2026-12-04 as a separate public Site:

- [Open V3](https://rideclear-a4-v3-c14.tomato-star.chatgpt.site)
- [Open preserved V2](https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site)

V3 uses the selected `a4-living-liushuxin` branch at `1493d55fe508bb1547ac441f24472b3ca5015da2`. Its five application assets are byte-identical to the evaluated implementation at `6b2e2e51d278727241110493c1dfc93259032580`. The mode branches remain separate, and the default branch collects the group submission documents.

## Deployment provenance

| Item | Recorded value |
| --- | --- |
| Site | `appgprj_6b1324b861288191b80059f893de7db2` |
| Hosting source commit | `5ab703a6cdd540aab8314c5beaa9af3531f10cfc` |
| Saved Site version | 1: `appgprj_6b1324b861288191b80059f893de7db2~appgver_e322b55355ac8191b9933a55c5da3e16` |
| Deployment | `appgdep_6b13251b9d348191adf493e6a02d14bb` |
| Native deployment result | `succeeded`, 2026-12-04T20:40:04.722469+00:00 |
| Access | Public, confirmed by access policy revision 2 at the owner's request |
| Public package | Five application assets and hosting metadata |

The hosting service's version 1 is the first saved release of this independent Site; the assignment prototype is V3. V2 retains its own Site identity and URL. Logs, interviews and assignment documents are not part of the deployed static assets.

## Validation

The selected source passed 34 automated tests. All five local HTTP assets returned 200 and matched the selected and evaluated source hashes. The deployment package contains those same five assets. Acceptance and regression results are recorded in the [Living Step 5 evidence](a4/evidence-living.md). Publication was confirmed by the hosting service; the browser acceptance study was not repeated on the hosted URL.

[Asset hashes](a4/v3-local/build-manifest.json) · [local validation](a4/v3-local/validation.json) · [release metadata](release-v3.json) · [V3 RTM](traceability-v3.md).

To use the cross-tab comparison workflow, open two tabs at the V3 URL in the same browser profile. V2 and V3 have separate origins and separate demo state.
