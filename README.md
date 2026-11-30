# RideClear — Assignment 4: Shuxin Liu / Living spec

This branch contains Shuxin Liu's completed Living-spec implementation and evaluation, together with the shared analysis needed for team comparison.

| Material | Link |
| --- | --- |
| Change-request analysis and confirmed group decision | [analysis.md](docs/a4/analysis.md) |
| Shared quality requirement and V2 baseline | [quality-requirement.md](docs/a4/quality-requirement.md) · [baseline evidence](docs/a4/baseline-evidence/README.md) |
| A4 goal model | [goal-model-a4.md](docs/a4/goal-model-a4.md) |
| Current Living specification | [spec.md](specs/current/spec.md) |
| Plan and tasks | [plan.md](specs/current/plan.md) · [tasks.md](specs/current/tasks.md) |
| Evaluation, screenshots and five-question probe | [evidence-living.md](docs/a4/evidence-living.md) |
| Original Claude Code session logs | [session-logs-living](docs/a4/session-logs-living/README.md) |
| Development verification | [verification-a4](docs/verification-a4/README.md) |

The implementation remains commit `6b2e2e5`; the evaluation/shared-document snapshot comes from group-repository commit `95771ca`. The `docs/a4` review copy was added only after this member's implementation and fresh-session probe had finished. It was absent from the isolated implementation working folder during those sessions. The original implementation commits are preserved in this branch's history.

The canonical group-analysis/evidence files remain on the group repository's default branch. This additional branch copy makes all of this member's completed material accessible together for teammate review. It does not mark the group comparison, selected Prototype V3 deployment, updated group RTM or A4 Learning Log complete.

---

# RideClear — 17-626 Assignment3

**A4 living-spec update (branch `a4-living-liushuxin`):** the single authoritative spec is now [specs/current/spec.md](specs/current/spec.md). It consolidates V1 and V2 and adds A4-CR-1, draft-aware concurrent editing in the dispatch pickup editor (FR-020). Its plan and tasks are in [specs/current/](specs/current/), the agent's engineering checks in [docs/verification-a4/](docs/verification-a4/README.md), and the index of historical specs in [specs/README.md](specs/README.md). Not deployed; the V1/V2 URLs below are unchanged. The sections below describe the A3 V2 release and are kept as history.

**A3 stage (historical): Step5 technical work complete — Prototype V2.** Scope: Trip Status, ETA and Delay Communication, based on the three team HW2 models and checked Shuxin HW1 interview evidence. The GitHub repository remains private; both fictional demo pages are public.

## Required deliverable navigation

| Component | Link / actual state |
| --- | --- |
| GitHub Version1 | [Preserved v1](https://github.com/sandralsx/17626-a3-rideclear/tree/v1) |
| GitHub Version2 | [Preserved v2](https://github.com/sandralsx/17626-a3-rideclear/tree/v2), descendant in the same repository |
| Prototype V1 URL | [Open V1](https://rideclear-a3-v1-shuxin-20261107.tomato-star.chatgpt.site) |
| Prototype V2 URL | [Open V2](https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site) |
| Requirements Analysis and Learning Log | [V1 goal analysis](docs/goal-model.md), [V2 model revision](docs/goal-model-v2.md), [V1 RTM](docs/traceability-v1.md), [V2 RTM](docs/traceability-v2.md), [technical change register](docs/v2-requirements-change-register.md). **learning-log.md must still be independently authored by the student.** |

The assignment submits one repository URL. The technical components are preserved and linked here; no missing student Learning Log or Step6 response is fabricated. This README does not claim the whole assignment is finished.

## Compare V1 and V2

V2 adds explicit elapsed-estimate usability requirements and separates discovery, sent, delivered and acknowledged times/deadline evidence. It also corrects the existing keyboard-focus defect after acknowledgement. [Revised spec](specs/002-truthful-updates/spec.md), [requirements change register](docs/v2-requirements-change-register.md), [verified results](docs/verification-v2/README.md), [release/source provenance](docs/release-v2.md).

In V2 open **Demo controls & sample scenarios**:

1. **Load elapsed ETA**: at17:35, Return's last17:15 ETA is shown as needing an update, with original08:40 as-of and no invented arrival.
2. **Load late delivery**: notice identified/sent16:50 but delivered17:35 after17:30 end; timing and follow-up are shown separately. Tab to Acknowledge, press Return; focus remains on Update acknowledged.

Normal, early-delay, late-discovery and unknown fixtures remain available. Reset replaces fictional records only. No real messages, trip changes, GPS, production accounts or financial integration are performed. Shared state is limited to one browser profile/origin. Separate devices have independent demo sessions. The role selector is a demo control, not an access-control boundary.

## Engineering chain

- [Assignment requirements](docs/assignment-requirements.md), [original model/source crosswalk](docs/source-crosswalk.csv), [V1 model](docs/goal-model.md), [V2 model](docs/goal-model-v2.md)
- [Spec Kit constitution](.specify/memory/constitution.md), [original workflow receipt](docs/workflow-receipt.md)
- [V1 spec/plan/tasks](specs/001-trip-status/spec.md), [V1 evaluation/findings](docs/evaluation-v1/README.md)
- [V2 spec](specs/002-truthful-updates/spec.md), [plan](specs/002-truthful-updates/plan.md), [tasks](specs/002-truthful-updates/tasks.md), [data model](specs/002-truthful-updates/data-model.md), [contract](specs/002-truthful-updates/contracts/ui-and-state.md)
- [V2 RTM](docs/traceability-v2.md) · [CSV](docs/traceability-v2.csv), [verification/evidence](docs/verification-v2/README.md), [release](docs/release-v2.md)

V2 spec/model/planning commit624261a precedes implementation commit89d4904.25 tests pass. Actual deployed browser checks confirm the three change paths. Numeric freshness SLA and informed/understood receipt success remain unconfirmed; field ETA accuracy, full WCAG certification, exact375px and200% zoom are not claimed.

## Run locally

Node22+; no dependency installation needed. Use the bundled Node24.22.1 when the host default is older.

```text
node --test
node scripts/build.mjs
node scripts/serve.mjs
```

Only five files built from frontend/ are public assets. Original interviews, assignment PDF, models and technical documents remain in the private repository and local academic deliverable package.

AI assistance was used for technical artifacts. Per the assignment PDF p5, the student must independently write learning-log.md and all Step6 examples/answers without AI assistance. No such log or answers were generated.
