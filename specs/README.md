# Specifications index (living-spec mode)

| Path | Status | Use |
| --- | --- | --- |
| [`current/spec.md`](current/spec.md) | **Current, authoritative** | The only active specification. Plans, tasks, contracts and tests must agree with it. |
| [`001-trip-status/`](001-trip-status/) | Historical (V1, A3 Step 3) | Record of the V1 specification, plan and tasks. Not edited. Superseded where `current/spec.md` differs. |
| [`002-truthful-updates/`](002-truthful-updates/) | Historical (V2, A3 Step 5) | Record of the V2 revision overlay, plan and tasks. Not edited. Superseded where `current/spec.md` differs. |

`.specify/feature.json` points Spec Kit commands at `specs/current`.

## Consolidation record (A4, living mode)

Performed by the coding agent (AI-assisted) on 2026-11-24 at base commit `fc16ea8`,
before any CR-1 revision. Nothing was timed; effort is recorded as the work actually done.

**Inputs read**: `001-trip-status/` spec, input brief, contract and data model
(255 + 18 + 28 + 56 lines); `002-truthful-updates/` spec, plan, tasks, data model,
research, quickstart, contract and checklist (~130 lines); constitution; README;
change register; V2 goal-model overlay; V2 RTM; current `frontend/` source to confirm
which rules are implemented.

**Method**: V1 spec used as the skeleton (it is the only complete one). Each V2
rule was applied in place under its original ID. The V2 overlay explicitly says V1
FR-001..016 / R-01..08 and AS-01..17 remain in force except where it revises them,
and that V2 wording takes precedence; that precedence statement was the governing
reconciliation rule.

**Decisions**

| Item | Decision |
| --- | --- |
| FR-002, 003, 007, 010 | Replaced by V2 revised text; table marks origin "V2 revised". V1 FR-010 recovery rule superseded by the V2 event-priority list (elapsed before recovery). |
| FR-006, 012, 015 | V1 text kept and V2 clarifications merged in. |
| FR-017, 018, 019 | Added as written in V2. |
| FR-001, 004, 005, 008, 009, 011, 013, 014 | Unchanged V1 text (V2 states these are retained). FR-004/005 acceptance lists extended with V2 AS-25. |
| AS-01..17 | Kept verbatim except: AS-04 gains a pointer to FR-017; AS-05 "identified/notified" reduced to "identified" with the V2 clarification attached; AS-07 recovery qualified by FR-010/AS-19. |
| AS-18..25 | Kept as V2 user stories 5–7 (US-V2-1..3 IDs retained). |
| SC-001..006, SC-V2-01..04 | All retained. SC-V2-04 marked as a historical release criterion. |
| PA-01..07, V2-PA-01..03, D-decisions | Merged into one assumptions table and one dependency paragraph. |
| Key entity "notice kind" | Added `estimate-needs-update` (V2 data model `elapsed` kind) so the entity list matches FR-010. |

**Ambiguities found (no behavior change made; flagged for human review)**

1. **FR-016** in V1 says preserve "this spec, plan, tasks and V1 source". In living
   mode the active spec is edited in place; preservation is kept by leaving the V1/V2
   directories unchanged as history. Reworded accordingly.
2. **SC-V2-04** requires separate URLs/tags. Living-mode A4 work makes no deployment,
   so it is kept as a historical criterion and not re-verified.
3. **AS-15** "receives a refresh prompt" and **AS-25** "preserves an active contact
   draft" were never reconciled for the dispatch editor: the implemented refresh
   control discards the editor draft. This is exactly the gap CR-1 addresses.
4. **AS-16** 375 CSS px and 200% zoom targets remain in force, but the V2 RTM records
   them as unverified. Status kept, not weakened.
5. V2 overlay status lines say "before implementation"; the source shows V2 is
   implemented. Treated as historical wording only.
