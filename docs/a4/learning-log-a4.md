# **Learning Log For Assignment 4 - C14**

## 1. Change Impact and Prioritization (group)

We analyzed the four change requests by comparing the reported problems with the actual behavior of V2. CR-1 introduced a new dispatch workflow: comparing the latest saved ETA/status with an unsaved draft, keeping both versions and making an explicit choice. V2 already preserved drafts and prevented stale writes, but Refresh replaced the draft without supporting reversible comparison. All five baseline fixtures confirmed this missing workflow. Therefore, we classified CR-1 as a change of intent rather than a defect in the existing revision guard.

We classified CR-2 as a change of approach, assuming that clearer notices would preserve the information required by V2. Removing event history or introducing a measurable comprehension target would change this classification. CR-3 reported an accessibility problem, but our tests at 375/320 CSS pixels showed no horizontal overflow. Actual browser zoom remained unverified. A violation of an existing accessibility requirement would be a defect. CR-4 raised the most serious potential safety concern, but V2 already separated acknowledgement from understanding and maintained follow-up. A stronger policy needed further clarification rather than simply adding another confirmation button.

Our final ranking was CR-1, CR-4, CR-3, CR-2. The main difficulty was balancing CR-4's potential severity against CR-1's clearer and reproducible change of intent. As recorded in `analysis.md`, members initially preferred different requests before selecting CR-1 for this sprint. This did not mean usability was more important than rider safety. We selected CR-1 because its new behavior could be clearly specified and evaluated within our prototype.

We also recognized the conflict between shorter rider messages and safety-related explanations. Accurate event meanings and accessible history were more important than brevity. We limited CR-1 to the dispatch conflict workflow without introducing new rider-message or follow-up policies.

## 2. Quality Requirement and Acceptance Criteria (group)

Starting from Frank's request, “see what changed without throwing away my draft,” we identified the main tasks: detect an update, compare two versions, make a choice, save against a reviewed version and reconsider before saving. Our quality requirement focused on reducing decision effort while preventing errors. Simply displaying both versions was insufficient if the draft could be lost or an unreviewed version could be overwritten.

We defined three acceptance criteria. AC-1 required correct and distinguishable draft/current ETA and status, without writes, notices or draft loss during inspection. The target was zero additional opening activations, with one allowed at minimum. AC-2 required saving the original draft without re-entry, targeting two activations and allowing three. Another peer update must block the previously reviewed save. AC-3 required reversible preview and explicit adoption, also targeting two activations and allowing three. Zero data loss, zero re-entry and zero unreviewed writes were mandatory constraints.

These numerical targets were our engineering decisions, not Frank's explicit requirements. Two activations represented choosing a version and saving, while the minimum allowed one additional disclosure step. We counted clicks and equivalent Enter/Space activations, excluding setup and Tab navigation. Jiashen's later observation about returning to the draft showed that our measurement did not fully capture keyboard navigation effort, although the recorded activation results remained valid.

Our five fixtures covered ordinary ETA changes, delays, unavailable current ETA, status changes and unavailable draft ETA. F1 and F5 were also tested using the keyboard. We assumed two same-origin tabs in one browser profile, whole-form selection and in-memory drafts. Field-level merging, crash/reload recovery, cross-device synchronization and real notifications were outside our scope. The draft checkbox represented the operator's proposed acceptance, not a stored fact about another user.

We accepted additional information and explicit review in the stale dispatch editor to support comparison and prevent errors. This made the interface less minimal, while protecting the rider page and its accurate timing information. Frank supported the comparison workflow, but we did not assume he approved every numerical target or implementation assumption.

V2 failed the complete new task for all three ACs across the five fixtures, although draft retention and stale-write rejection still worked. We kept the original criteria because they distinguished the new workflow from existing protections. Unavailable tasks were recorded as unavailable/fail rather than zero-click successes. No numerical revisions or estimated human completion times were introduced. See the shared standard and baseline.

## 3. Maintenance Mode Observations (each member)

### **Shuxin Liu, Living spec**

For my Living spec approach, I first consolidated the V1/V2 requirements into `specs/current/spec.md`. I then revised the specification for CR-1, reviewed specification diff 43ab95b, and proceeded with planning and implementation. Earlier specifications were preserved as historical records, while the consolidated specification became the current authority. My detailed records are available in `evidence-living.md`.

| Challenge or error | Stage and detection | Classification and response |
| --- | --- | --- |
| Successful save could remove a review button and leave focus on BODY. | Implement/validate; the coding agent found it during its development walkthrough. | Implementation defect against existing focus expectations. `restoreFocus` gained a Save fallback; recorded later keyboard/race paths retained meaningful focus. It is not claimed as a defect rediscovered in Step 5. |
| Six assumption rows and one checklist line still said pending review after specification approval. | Documentation validation; approval wording was compared with remaining status labels. | Maintenance issue. Commit `6b2e2e5` aligned the labels with whole-diff human approval, while distinguishing that approval from stakeholder confirmation. |
| Probe Q2 recovered design choices but not the full original quality trade-off. | Fresh-session validation; compared with the shared quality document's trade-off section. | Maintenance issue: incomplete retained rationale. Recorded as partially correct; original answers preserved without corrective re-prompting or an edit to manufacture a passing probe. |

My interventions involved three main knowledge sources: the shared requirements and ACs provided from outside the isolated folder, existing V1/V2 artifacts inside the folder, and human review. I approved the specification and later requested corrections to outdated review markers. I also provided scope restrictions, local-only instructions and evaluation guidance. Human approval was not treated as stakeholder confirmation. These interventions and their sources are documented in the logs.

In Step 5, I completed 20 workflow runs and nine final regression checks without finding new implementation defects. All three ACs reached their targets. The probe produced **four correct answers and one partial answer**. I found that Living spec made it easier to locate current requirements while preserving historical specifications. However, consolidation did not automatically preserve every quality rationale, as shown by the incomplete trade-off answer. I spent approximately 4–5 hours on analysis, supervising the agent and testing.

### **Jiashen Du, Accumulated changes**

For my Accumulated changes (flow-forward) approach, I left the V1/V2 specifications untouched and added the change as a new spec, `specs/003-draft-aware-concurrent-edit`. One "Revised rule" section in it says that 003 overrides 001 AS-15 for the pickup editor. The agent ran specify, plan/tasks and implement, and I committed each stage myself (`b8e8138` → `47da87c` → `d0dd5ef`). Specs 001/002 and the core files stayed byte-identical to V2. My detailed records are available in `evidence-accumulated.md`.

| Challenge or error | Stage and detection | Classification and response |
| -- | --- | -- |
| A peer save on the *other* leg still opens the full comparison ("Saved trip changed…"), although this leg's fields read *Unchanged*.                                                                                                       | Validate. I found it with an extra two-tab check, and the code showed `needsReview` compares the store-wide revision. | Requirements issue. A4-QR-01 doesn't say whether "version" means the store or the trip, and spec 003 assumed store (A4-PA-01) without asking the stakeholder. Recorded for group decision.                            |
| Earlier specs and docs (001 AS-15, 001/002 contracts and quickstarts) still describe refresh-only. README, release notes and traceability stay at V2 (25 tests, no FR-020…025). Spec 003 still reads "Draft" with its checklist unchecked. | Validate (comparison and `grep`). Probe Q5 found the remaining files.                                                 | Maintenance issue that comes with the mode. Earlier artifacts are frozen, so which rule wins is written down only in the newest spec. Recorded and left unedited so the probe saw the repository as the mode left it. |
| Spec 003 kept only the target values. It dropped the minimum acceptable levels, the trade-off and the fact that the numbers are provisional. AS-30 also says the store guard rejects a stale save, but the code blocks it in the client.   | Validate (compared with `quality-requirement.md`). Probe Q1, Q2 and Q5 and the F2 race run confirmed it.              | Maintenance issue: rationale was lost and the spec disagrees with the code, although the outcome is the same (0 unreviewed writes). Recorded. Probe answers kept as given, without re-prompting.                      |

My interventions involved three knowledge sources. The first was the shared CR-1, QR and ACs (`CLAUDE_SHARED_INPUT.txt`), which came from outside the working folder. The second was my memory of the assignment steps, which covered the mode, the branch name and the go-ahead between stages. The third was the group rule that members commit their own work. When the agent committed the spec itself, I had it undo that commit. No requirement or design knowledge was added. One deviation: the session continued in the parent folder instead of a fresh isolated session. The agent flagged this and read only inside the working folder from then on. It never read `quality-requirement.md`.

In Step 5, I ran all five fixtures, a race check and keyboard-only runs, and re-verified seven A3 requirements. I found no implementation defects or regressions (53/53 tests). All three ACs reached their targets. The probe produced **three correct answers and two partial answers** (Q1 and Q2 were missing the minimum levels and the trade-off). Accumulated changes preserved V1/V2 history exactly. However, it lost the quality rationale and left contradictions across files that only a repository-wide search could resolve. I spent almost all day on analysis, supervising the agent and testing.

### **Qingyuan Yao, Discarded spec**

## 4. Mode Comparison (group)

| Measure | Living spec | Accumulated changes | Discarded spec |
| --- | --- | --- | --- |
| Acceptance criteria met | AC-1/2/3 targets met in recorded Step 5; 0 opening activations and 2 ordinary keep/adopt activations. | AC-1/2/3 targets met in recorded Step 5 with the same activation results. | AC-1/2/3 targets met in the submitted Step 5 evidence across F1-F5 and F1/F5 keyboard runs; 0 opening activations, 2 ordinary keep/adopt activations, and the F2 race passed. |
| Regressions found | None found in nine final regression checks; original goal-level limitations remain. | None found in seven listed requirement checks; original goal-level limitations remain. | None found in seven listed requirement checks against V2 (FR-001/004/005/008/017/018/019); 37/37 automated tests passed, including the unchanged 25 V2 tests. |
| Interventions, by knowledge source | Common input outside the isolated folder; readable old specs; human diff review, label correction and scope/evaluation instructions. | Common materials and earlier parent-folder context; personal assignment/group knowledge; stage instructions and commit-process correction. | Shared Sections 1-3 as initial input; procedural guidance from the handout unavailable to the agent and the member's own decisions/memory; spec-first restart and stage approvals. No additional outside domain knowledge was supplied in the evaluated session. |
| Maintenance issues found | Stale approval labels corrected; incomplete trade-off rationale remains. | Stale documents, precedence differences, missing minimums/rationale and other P1–P9 observations; deferred RTM work is not independently counted as mode failure. | The initial no-spec attempt was abandoned. Final artifacts retain stale Current behavior/checklist text, reuse FR-010 with a different meaning, and omit numerical/trade-off rationale. The separately recorded minor announcement-wording defect was not fixed. |
| Probe answers correct, out of 5 | 4 correct, 1 partial. | 3 correct, 2 partial. | 3 correct, 1 mostly correct (Q3), 1 partly correct (Q2); categories retained as reported, without rounding them to fully correct. |
| Time spent | Approximately 4–5 hours, member-estimated active personal work. | About 15/23/1 minutes for implementation/evaluation/probe using commit/session spans. | About 2 hours 10 minutes elapsed from setup to the last manual check, including about 20 minutes of PowerShell installation and the abandoned attempt. Session spans: 24 min first attempt, 3 min aborted start, 27 min evaluated implementation, 12 min probe. |

**Selected continuation branch:&#x20;**`a4-living-liushuxin`**.** This branch was selected in the continuation discussion. The available records do not establish that every member explicitly agreed with the decision.
All three modes met the shared AC targets in their submitted Step 5 evidence, so functional results alone did not determine our choice. We selected Living because it provided a clearer entry point for current requirements while preserving historical records. Its probe had four fully correct answers and one partial answer; Discarded had three fully correct, one mostly correct and one partly correct, so those categories should not be reduced to a simple pass/fail ranking. Accumulated required readers to reconcile old and new artifacts, while Discarded recovered earlier rules from code and tests but retained stale statements, a reused requirement identifier and missing rationale. We believe Living remains a practical starting point for the next change, although its incomplete quality rationale is still a limitation.

Discarded now has a complete uploaded personal evidence file, check records, a fresh-session response and five raw session logs, so missing uploads are no longer a reason to exclude it from the comparison. Its evaluated run recovered V2 rules from code and tests and passed the recorded regression checks. The member also documented an abandoned no-spec attempt, procedural interventions and rationale that could not be recovered. These observations do not prove that discarded specifications always lose necessary knowledge. Each final branch was evaluated by a different person; prompting, review practices, agent variation, the Accumulated session-isolation deviation and Discarded's earlier high-effort attempts could affect the results. The evaluated Discarded implementation and probe used the agreed medium effort. The observed structural differences remain: Living centralizes current rules, Accumulated requires precedence management, and Discarded requires context reconstruction.

We cannot rank the modes by speed because the recorded times cover different activities: Discarded includes setup and an abandoned attempt, Living reports an active-work estimate, and Accumulated lists commit/session spans. Similarly, more tests or recorded issues do not necessarily indicate better or worse performance. No dissent was documented, but this does not establish unanimous agreement. Any disagreement should be recorded before finalizing the group decision.

Evidence for the updated Discarded column: [Qingyuan's submitted Step 5 record](evidence-discarded.md), Sections 1-5, session table and reported time.

## 5. Reflection (group)

### **Decisions requiring human judgment**

We needed human judgment to distinguish changes of intent from defects, balance CR-4's safety concerns against our project scope, define reasonable activation targets, review specifications and select a continuation branch. An agent can generate consistent requirements, but it cannot independently confirm stakeholder agreement. Distinguishing acknowledgement from understanding and avoiding unsupported safety claims were particularly important requirements decisions.

The Living label correction was another example. Human review had occurred, but stakeholder confirmation had not. We needed to correct the outdated labels without overstating approval. We also decided to preserve partial probe answers and report missing records instead of modifying the evidence to make the results look better.

### **Where a newcomer would find current truth**

For Living, a newcomer should start with `specs/current/spec.md` and its supporting contract, plan and research, treating 001/002 as historical. The shared quality document explains the numerical targets and trade-offs that were not fully recovered by the probe. For Accumulated, the newcomer needs to read 001, 002 and 003 together, following the precedence rules. For Discarded, the starting point is `specs/001-draft-aware-editing/spec.md` and its supporting documents. The code shows current behavior but cannot fully explain historical intent or stakeholder rationale.

### **Expected cost of the next and tenth change**

We expect Living's next change to involve updating and reviewing one consolidated specification. By the tenth change, maintaining consistency and preserving decision rationale may require more effort. A growing specification and concurrent editing could increase maintenance costs, while careless rewriting could remove important context.

Accumulated may make the next change easier to isolate because each change has a separate specification. However, after ten changes, identifying applicable requirements, exceptions and precedence relationships could become difficult. An index or periodic consolidation might help. Discarded keeps the current specification compact but may require repeatedly recovering earlier assumptions from code and people. This reconstruction cost could become significant after multiple changes, especially when previous decisions remain relevant. These are our expectations, not measured cost predictions.

### **Conditions for choosing each mode**

We would choose Living for a long-term product with evolving requirements and a need for one authoritative specification. Accumulated is suitable for relatively independent changes where preserving audit history is important and precedence can be managed clearly. Discarded is more appropriate for exploratory work or intentional replacement of outdated requirements, provided that essential constraints can be recovered. A shorter, cleaner specification alone is not a sufficient reason to discard previous requirements.

### **Evidence to show management**

We would present the common V2 baseline, post-change AC results, regression tests, original prompts and reading histories, intervention records and fresh-session probe answers. Useful examples include Living's focus defect and outdated review markers, Accumulated's missing minimum acceptance levels and cross-file precedence issues, and Discarded's documented spec-first restart, reused requirement identifier and missing numerical/trade-off rationale.

Our results support choosing Living for this project, but one experiment per member is insufficient to recommend a company-wide standard. We would distinguish measured results from expected long-term maintenance costs and explain the differences in available evidence and time measurements. Regardless of the selected mode, we believe the most important improvement is consistently documenting current requirements, accepted trade-offs and which previous requirements have been replaced.
