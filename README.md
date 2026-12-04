# RideClear — C14 Assignment 4

RideClear is a fictional prototype for trip status, ETA and delay communication. For A4 we implemented the same change request in three specification maintenance modes and selected **Living spec** for Prototype V3.

**[Open V3](https://rideclear-a4-v3-c14.tomato-star.chatgpt.site)** · [Preserved V2](https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site) · [Preserved V1](https://rideclear-a3-v1-shuxin-20261107.tomato-star.chatgpt.site)

## Assignment 4 deliverables

| Required component | Link |
| --- | --- |
| 1. Mode branches and members | [Shuxin Liu: Living](https://github.com/sandralsx/17626-C14-SDDPrototype-rideclear/tree/a4-living-liushuxin) · [Jiashen Du: Accumulated](https://github.com/sandralsx/17626-C14-SDDPrototype-rideclear/tree/a4-accumulated-alt-js) · [Qingyuan Yao: Discarded](https://github.com/sandralsx/17626-C14-SDDPrototype-rideclear/tree/a4-discarded-qingyuan) |
| 2. Prototype V3 | [Public V3](https://rideclear-a4-v3-c14.tomato-star.chatgpt.site) · [release and source provenance](docs/release-v3.md) · [build and validation](docs/a4/v3-local/README.md) |
| 3. Change Request Analysis | [Four requests, comparison, ranking and selection of A4-CR-1](docs/a4/analysis.md) · [A4 goal-model overlay](docs/a4/goal-model-a4.md) |
| 4. Quality Requirement and Evidence | [Quality requirement, three acceptance criteria and V2 baseline](docs/a4/quality-requirement.md) · [baseline records](docs/a4/baseline-evidence/README.md) · [Living evidence](docs/a4/evidence-living.md) · [Accumulated evidence](docs/a4/evidence-accumulated.md) · [Discarded evidence](docs/a4/evidence-discarded.md) · original logs: [Living](docs/a4/session-logs-living/), [Accumulated](docs/a4/session-logs-accumulated/), [Discarded](docs/a4/session-logs-discarded/) |
| 5. Traceability Matrix | [Selected Living V3 RTM](docs/traceability-v3.md) · [CSV](docs/traceability-v3.csv) |
| 6. Learning Log | [A4 Learning Log](docs/a4/learning-log-a4.md): group analysis and quality decisions, three personal observations, mode comparison and reflection |

V3 implements Frank's request to compare changed trip information without losing a draft. Open two tabs at the V3 URL in the same browser profile to exercise the shared-state workflow. The [Living evidence](docs/a4/evidence-living.md) records the fixtures and results. Data is fictional; the prototype does not send real notifications or synchronize across devices.

V3 was published independently on 2026-12-04. V1 and V2 retain their URLs and source tags. All three A4 implementation branches are preserved; `main` collects the group documents and retains the V2 application source. Use the selected Living branch or the explicit V3 commands below for V3.

## Roles and Responsibilities: Assignment 4

| Member | Mode and recorded contribution | Evidence | Original Claude transcripts |
| --- | --- | --- | --- |
| Shuxin Liu | Living: shared analysis/quality preparation, specification review, supervision of consolidation and implementation, evaluation records and continuation coordination. | [Evidence](docs/a4/evidence-living.md) · [screenshots and records](docs/a4/evidence-living/README.md) | [Three Living JSONL files and export provenance](docs/a4/session-logs-living/README.md) |
| Jiashen Du | Accumulated: supervised the delta specification and implementation; uploaded acceptance/regression evidence, intervention records and probe results. | [Evidence](docs/a4/evidence-accumulated.md) | [Three Accumulated JSONL files](docs/a4/session-logs-accumulated/) |
| Qingyuan Yao | Discarded: supervised the replacement specification and implementation; uploaded development records, personal Step 5 evidence, checks, probe response and session logs. | [Evidence](docs/a4/evidence-discarded.md) · [check results](docs/a4/evidence-discarded/checks-branch/summary.md) · [development records](docs/a4/development-discarded/README.md) | [Five Discarded JSONL files](docs/a4/session-logs-discarded/) |

The original transcripts share the `docs/a4` parent folder and remain separated
into `session-logs-living`, `session-logs-accumulated` and
`session-logs-discarded`. Existing member evidence, raw logs and mode implementation
branches are preserved. The [official starter kit](a4-kit/README.md) is unchanged.

## Run V3 locally

With Node 22+ and the selected Living source commit available locally:

```text
node scripts/prepare-v3.mjs
node scripts/serve-v3.mjs
```

Open `http://127.0.0.1:4174` in two tabs in the same browser profile. The ordinary build command in `main` builds V2; the commands above prepare the selected V3 assets. [Build details](docs/a4/v3-local/README.md).

## Assignment 3 archive

| Artifact | Link |
| --- | --- |
| Preserved source | [V1 tag](https://github.com/sandralsx/17626-C14-SDDPrototype-rideclear/tree/v1) · [V2 tag](https://github.com/sandralsx/17626-C14-SDDPrototype-rideclear/tree/v2) |
| Learning Log | [A3 Learning Log](docs/learning-log.md) |
| Models and analysis | [V1 model](docs/goal-model.md) · [V2 model](docs/goal-model-v2.md) · [requirements change register](docs/v2-requirements-change-register.md) |
| Traceability | [V1 RTM](docs/traceability-v1.md) · [V2 RTM](docs/traceability-v2.md) |

## Compare V1 and V2

V2 adds explicit elapsed-estimate usability requirements and separates discovery, sent, delivered and acknowledged times/deadline evidence. It also corrects the existing keyboard-focus defect after acknowledgement. [Revised spec](specs/002-truthful-updates/spec.md), [requirements change register](docs/v2-requirements-change-register.md), [verified results](docs/verification-v2/README.md), [release/source provenance](docs/release-v2.md).

In V2 open **Demo controls & sample scenarios**:

1. **Load elapsed ETA**: at17:35, Return's last17:15 ETA is shown as needing an update, with original08:40 as-of and no invented arrival.
2. **Load late delivery**: notice identified/sent16:50 but delivered17:35 after17:30 end; timing and follow-up are shown separately. Tab to Acknowledge, press Return; focus remains on Update acknowledged.

Normal, early-delay, late-discovery and unknown fixtures remain available. Reset replaces fictional records only. No real messages, trip changes, GPS, production accounts or financial integration are performed. Shared state is limited to one browser profile/origin. Separate devices have independent demo sessions. The role selector is a demo control, not an access-control boundary.

## Assignment 3 engineering artifacts

- [Assignment requirements](docs/assignment-requirements.md), [original model/source crosswalk](docs/source-crosswalk.csv), [V1 model](docs/goal-model.md), [V2 model](docs/goal-model-v2.md)
- [Spec Kit constitution](.specify/memory/constitution.md), [original workflow receipt](docs/workflow-receipt.md)
- [V1 spec/plan/tasks](specs/001-trip-status/spec.md), [V1 evaluation/findings](docs/evaluation-v1/README.md)
- Active Spec Kit feature: `specs/002-truthful-updates` ([selection](.specify/feature.json)).
- [V2 spec](specs/002-truthful-updates/spec.md), [plan](specs/002-truthful-updates/plan.md), [tasks](specs/002-truthful-updates/tasks.md), [data model](specs/002-truthful-updates/data-model.md), [contract](specs/002-truthful-updates/contracts/ui-and-state.md)
- [V2 RTM](docs/traceability-v2.md) · [CSV](docs/traceability-v2.csv), [verification/evidence](docs/verification-v2/README.md), [release](docs/release-v2.md)

V2 spec/model/planning commit624261a precedes implementation commit89d4904.25 tests pass. Actual deployed browser checks confirm the three change paths. Numeric freshness SLA and informed/understood receipt success remain unconfirmed; field ETA accuracy, full WCAG certification, exact375px and200% zoom are not claimed.

## Run V2 locally

Node 22+; no dependency installation needed. Run these commands from `main`.

```text
node --test
node scripts/build.mjs
node scripts/serve.mjs
```

Only five files built from frontend/ are public assets. Original interviews, the assignment PDF, models and technical documents are included in this public repository and the local academic deliverable package. The separately hosted prototype build contains only the application assets.

For Assignment 3, AI assistance was used for technical artifacts and the initial Learning Log draft. The A3 log was personally revised following the instructor's subsequent update allowing AI drafting with human revision. Earlier versioned documents retain the original authorship instruction as historical records. The preserved V1/V2 tags and deployments remain unchanged.
