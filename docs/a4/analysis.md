# Change request analysis (Steps 1 and 2)

**Baseline:** preserved `v2` tag, commit `fd85ce812870ec0e42b17a56b736d172e74a9967`. All five frontend asset hashes match the current working copy; see [source manifest](baseline-evidence/B11-source-manifest.json). Live checks used the [existing V2 deployment](https://rideclear-a3-v2-shuxin-20261107.tomato-star.chatgpt.site). Narrow-width checks used an unchanged source export in verified nested browsing contexts, not physical phones. [Evidence and limitations](baseline-evidence/README.md).

**Model:** [A4 goal-model overlay](goal-model-a4.md), extending the retained [V2 model](../goal-model-v2.md). All four requests remain in the model, including deferred requests and the potential clarity/safety conflict. Existing source goals and V2 release files are unchanged.

## Step 1: Analyze change requests

### 1.1 Analysis of each request

#### A4-CR-1 — Compare changed trip information without losing a draft

From Frank, dispatcher. The packet requests comparison of the new arrival time with the unsaved draft before deciding what to save.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Usability, error prevention and operational information integrity. New softgoal **A4-SG-01: low-effort, draft-aware dispatch decisions**, supporting existing A3-G05 consistent operational status and A3-G02 status/ETA. |
| Obstacle | A peer changes a trip while the dispatcher has an unsaved edit. The editor preserves the draft and shows a warning, but offers no explicit current-versus-draft review. Its refresh action replaces the draft before the dispatcher can compare both candidates in that editor. |
| Likelihood | **High.** All five normal two-tab fixtures reproduced this sequence: draft retained, stale save rejected, refresh replaced the draft. F1 also demonstrates that the fresh ETA cannot be recovered from a notice: an ordinary within-window update creates no communication event. See B04 and B05-F1 through F5. |
| Criticality | **Minor for the observed task**, using the assignment's definition. A dispatcher can write down or remember the draft, refresh, and re-enter it, so the broader update task remains possible with additional effort. The packet's downstream wrong-pickup-time risk could be Major, but no real-world harm or successful stale overwrite was observed. The existing overwrite protection worked in 5/5 cases. |
| Classification | **Change of intent.** V1 FR-005, retained in V2, promises to “reject stale overwrites.” V1 AS-15 promises “A stale editor cannot overwrite a newer revision; it receives a refresh prompt.” The UI contract says “Updates preserve active control and unsent form fields.” Those protections work. None promises non-destructive comparison and an explicit choice between the latest saved values and the retained draft. CR-1 adds that intended quality of the editing workflow. It is not a claim that V2's stale-write guard is defective. |
| Affected artifacts | A3-G05 and the new A4-SG-01 model relation; active FR-005/AS-15/AS-25 and the UI/state contract; the chosen mode's spec, plan and tasks; `frontend/app.js` functions `staleHint`, `dispatchEditor`, draft capture, refresh handling and submit handling; existing `store.commit` revision guard as a protected boundary; UI checks and `tests/store.test.js`. Domain notice rules should not require a change. Use the existing [V2 RTM](../traceability-v2.md), especially R-05 and the R-02/R-08 preservation boundaries. |
| Side effect | A comparison could confuse current and draft values, or encourage a blind overwrite if confirmation silently rebases the draft. **Prospective Medium likelihood / Major criticality** if it creates a wrong saved ETA. This is a design risk, not a defect observed in an unbuilt change. Distinct labels, non-destructive inspection and revalidation at final save are the mitigations. Additional visual effort is a second, **Medium/Minor** prospective risk, bounded to the stale dispatch editor rather than the rider page. |
| Feasible in the prototype | **Yes.** Two same-origin tabs, two fictional legs and explicit revisions reproduce the condition. Both candidate values, action counts, field preservation and guarded saves can be verified without GPS, real notifications or production accounts. |
| Assumptions | “What I was typing” includes the existing ETA, status and acceptance checkbox. Comparison concerns ETA and status; the checkbox is retained draft intent, not a stored fact about the peer's trip. A whole-form choice is sufficient; field-by-field merging is not requested. Browser reload/crash recovery and cross-device conflict resolution remain out of scope. Numeric action limits are engineering assumptions, not interview facts. |

**Observed references:** `frontend/app.js:36–39,86–90,156–157`; `frontend/store.js:31–39`; V1 `spec.md:123–125,164`; V2 AS-25. B05 records show 5/5 retained drafts, 5/5 rejected stale saves, and 5/5 draft replacements after refresh.

#### A4-CR-2 — Make rider updates easier to interpret

From Janelle, rider. The packet asks for a quick understanding of the ride and the next action without working through many event times.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Usability and cognitive effort. **A4-SG-02: low-effort interpretation of rider updates**, supporting A3-G02, G03, G04 and G07. |
| Obstacle | Several similar times, delivery labels and explanations compete for attention in a single notice. The inspected late-delivery notice contained 81 whitespace-separated words, in addition to the separate pickup panel. This establishes presentation density, not a measured human comprehension failure. |
| Likelihood | **Medium.** The packet reports the problem under the condition of reading a time-sensitive update. B06 reproduces the dense display, but no timed participant study or independent rider trial was conducted. Density alone does not justify a High rating for failure to understand. |
| Criticality | **Minor for the observed reading task:** the ETA, state and contact controls remain available with additional reading effort. Missing an action deadline could have Major consequences, as the packet explains, but that outcome was not observed in this prototype check. |
| Classification | **Change of approach under the stated interpretation.** V2 FR-018 requires labeled event times and separate timing evidence; AS-23 says “Both views expose the complete labeled attempt history and identical timing result.” The proposed response is clearer hierarchy/grouping with all required information still accessible. The information intent remains unchanged. Removing required history, changing the meaning of a status, or introducing a new timed comprehension promise would instead require a change of intent. Those broader interpretations are not silently assumed. |
| Affected artifacts | A4-SG-02; the UI presentation contract and technical plan; `tripPanel`, `noticeBody`, `attemptHistory`, `riderNotices`, and related CSS; presentation and accessibility checks. FR-017, FR-018, R-02/R-03/R-07/R-08 remain preservation boundaries. |
| Side effect | Hiding event detail or reducing distinctions could recreate misleading delivery claims. **Prospective Medium/Major**, supported by A3 RQ-02. Extra disclosure controls could add keyboard effort: **Medium/Minor**. Any presentation change must preserve truthful, accessible history and the no-proof-of-understanding qualification. |
| Feasible in the prototype | **Partly.** Information placement, visibility and task steps can be checked. Whether actual riders understand faster requires appropriate participant evidence; an AI walkthrough cannot establish it. |
| Assumptions | “Quickly” is not a stakeholder-supplied time limit. The request is interpreted as reorganizing information while preserving FR-018, not deleting inconvenient timestamps. |

**Observed references:** B06; V2 FR-017/018 and AS-21–23; `frontend/app.js:47–78`.

#### A4-CR-3 — Reflow and operability on narrow/enlarged pages

From Diane, who oversees the paratransit operating budget. The packet reports sideways scrolling on enlarged or small-phone rider pages.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Accessibility, reflow and operability. **A4-SG-03**, refining existing A3-G06. |
| Obstacle | Reported page overflow would force horizontal panning or make acknowledgement/contact controls difficult to locate. |
| Likelihood | **Medium, conditional on the reported enlarged/phone environment.** The packet supports the condition, but the verified 375px and 320px normal and late-delivery source fixtures had zero horizontal document overflow. The reported obstacle was not reproduced in those cases. A 200% browser-zoom result is not established. |
| Criticality | **Minor on the reported panning account**, because the request describes extra scrolling to reach controls. A finding that a control is genuinely unreachable would justify Major; no such finding was observed here. |
| Classification | **No defect found in the verified narrow-width cases; works as specified in those cases.** V1 AS-16, retained in V2, says “At 375 CSS px, primary content fits without horizontal page scrolling. At 200% zoom, controls remain operable.” Actual frame widths were 375/320; client and scroll widths were respectively 360/360 and 305/305, including long late-delivery content. All three primary control rectangles stayed inside their content width. The enlarged-page part remains unverified, so this is not a blanket declaration that the entire request is false or that WCAG conformance is complete. A reproducible failure at a promised condition would be an implementation defect, not automatically a new-intent request. |
| Affected artifacts | If a defect is reproduced: responsive CSS and UI checks against FR-006/AS-16/AS-24, with the relevant technical plan/task records. If the requested supported conditions exceed the V2 promise, first state the new intent explicitly. R-06 is the RTM starting point. |
| Side effect | Reflow changes can make a page taller, hide an action below more content or alter keyboard order: **prospective Medium/Minor**. Mitigate through retained semantic order, keyboard checks and explicit action visibility. |
| Feasible in the prototype | **Yes for scoped reflow and operability checks**, including controlled CSS-width contexts. These are not physical-device tests. Real 200% zoom, screen-reader use and broader conformance require separate valid evidence. |
| Assumptions | “Small phone” is checked at both the existing 375px promise and a 320px reference width. Frame tests are a reflow test, not a substitute claim for actual browser zoom. B08/B09/B10 are invalid attempts whose requested conditions did not take effect; only B13/B14 support the width result. |

**Observed references:** B13/B14, including all primary-control bounds; V1 FR-006/AS-16/SC-006. [WCAG 2.1 reflow guidance](https://www.w3.org/WAI/WCAG21/Understanding/reflow.html) explains the 320 CSS-pixel reference; [resize-text guidance](https://www.w3.org/WAI/WCAG21/Understanding/resize-text.html) treats 200% resizing separately. These references do not turn this scoped test into certification.

#### A4-CR-4 — Avoid treating acknowledgement as understanding

From Frank, dispatcher. The packet reports accidental acknowledgement followed by cessation of follow-up and an uninformed rider waiting outdoors.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Safety and truthful communication assurance. **A4-SG-04**, supporting A3-G03/G08 and retaining the distinction between a recorded action and comprehension. |
| Obstacle | A human interprets an acknowledgement event as evidence that the rider understood and stops follow-up. |
| Likelihood | **Medium.** The packet reports the specific accidental-click/interpretation condition. We can reproduce a click and the resulting record, but cannot reproduce or measure a person's understanding or a dispatcher's actual follow-up decision with a simulated click. |
| Criticality | **Major for the stated safety scenario.** If the rider does not receive meaningful revised pickup information, the goal fails and the packet describes a mobility-impaired rider stranded outdoors. This is a reported/foreseeable consequence, not an observed injury or actual transport incident. |
| Classification | **No implementation defect demonstrated; the checked V2 behavior works as specified.** V2 AS-23 says “Acknowledgement is independently timed and is not proof of comprehension.” V2-PA-02 excludes proof that the person understood. B07 shows `acknowledged`, not a claim that the rider knows, alongside the qualification and the still-visible late-delivery follow-up message. There is no automated stop-follow-up command. A new accidental-activation safeguard or a new follow-up policy would be a change of intent and must be specified as such; guaranteed comprehension cannot be claimed. |
| Affected artifacts | If stronger intent is agreed: A4-SG-04; FR-008/018/019, AS-11/23/24, V2-PA-02 and unresolved U01/U04; acknowledgement UI and `setOutcome`, plus interaction checks. The existing automatic-ride-decision prohibition remains. R-08/R-03/R-06 are the RTM starting points. |
| Side effect | Additional confirmation could increase rider effort and exclude users with motor/cognitive difficulties: **prospective Medium/Minor**. A misleading “understood” label would create **Medium/Major** false assurance. Preserve the distinction instead of assuming extra clicks prove comprehension. |
| Feasible in the prototype | **Partly.** We can demonstrate clear labels, guarded confirmation and follow-up indicators. We cannot establish real comprehension, actual dispatch practice or outdoor safety outcomes. |
| Assumptions | An acknowledgement is an explicit input event. What staff must do afterward requires an operational decision from the stakeholders. The severe concern remains in the model and clarification list even though it is not selected for this sprint. |

**Observed references:** B07, V2 AS-23 and V2-PA-02; `frontend/app.js:57–77,92–98`; `frontend/domain.js:35–45,134–143`. Frank's HW1 record at `2026-10-28T09:17:02.911Z` requests separate delivery/acknowledgement and unreachable records; it does not establish a comprehension guarantee.

### 1.2 Comparison of requests

All six unordered pairs are included. No necessary implementation dependency was found; a common supporting goal alone is not treated as a dependency.

| Pair | Relationship | Reason |
| --- | --- | --- |
| CR-1 / CR-2 | Independent at the selected scope | Draft review changes the dispatch editor; rider notice organization can change independently. Both support reliable information but neither requires the other's implementation. |
| CR-1 / CR-3 | Independent | The selected dispatch conflict workflow does not require redesigning the rider page. Accessibility remains a boundary on any new controls. |
| CR-1 / CR-4 | Independent | Reviewing a stale edit and interpreting an acknowledgement are separate decisions. Correct ETA entry does not prove message understanding. |
| CR-2 / CR-3 | Reinforcement | Clear grouping and successful reflow can both reduce effort in locating the current state and contact action. Neither alone proves the other quality. |
| CR-2 / CR-4 | Potential conflict | Removing explanations or adding mandatory confirmation can trade simplicity against informed action and truthful assurance. The conflict depends on the chosen design; keep both goals and prioritize safety-relevant meaning over cosmetic brevity. |
| CR-3 / CR-4 | Reinforcement | Accessible, visible acknowledgement and contact controls support safer communication, while still not proving comprehension. |

## Step 2: Group Discussion and selection

### 2.1 Discussion

Initially, we approached the requests from different perspectives. Shuxin Liu favored CR-1 because the draft-comparison problem was reproducible and directly affected the dispatcher’s editing task. Jiashen Du preferred CR-4 because misunderstanding an acknowledgement could have serious consequences for a rider. And Qingyuan Yao initially supported CR-3, arguing that accessible controls were essential and that difficulty using a small or enlarged page could undermine the whole rider experience.

We compared these concerns against the V2 specification and the available evidence. Shuxin Liu emphasized that the assignment required a change of intent, rather than simply selecting the most serious reported problem. CR-4 remained important, but V2 already distinguished acknowledgement from understanding, and a stronger follow-up policy required operational clarification. Similarly, the verified narrow-width checks did not reproduce CR-3’s reported overflow, while the zoom condition remained unverified. We also considered CR-2, but reorganizing the notices while preserving their required information would primarily change the presentation approach.

Eventually, we agreed that CR-1 offered the clearest new intended behavior, a bounded implementation scope, and repeatable measurements. The members initially supporting CR-4 and CR-3 accepted this choice on the condition that their concerns remained explicitly documented for follow-up. We therefore selected CR-1 while retaining the other requests and their unresolved risks in the analysis.

### 2.2 Ranking and Decisions

This ranking is for the present bounded implementation sprint. It is not a claim that usability inconvenience is inherently more important than rider safety.

| Rank | Request | Reason for the rank |
| --- | --- | --- |
| 1 | **CR-1** | Clear change of intent; High observed likelihood; fully reproducible and measurable without human comprehension claims; localized UI change; the existing revision guard is reusable. |
| 2 | **CR-4** | The stated safety consequence is Major and warrants operational clarification. The inspected behavior already distinguishes acknowledgement from understanding; the broader requested safety outcome is only partly demonstrable. Retain it as an explicit follow-up item rather than silently inventing a policy. |
| 3 | **CR-3** | Important accessibility report, but the verified narrow-width cases pass. The enlarged condition needs a valid follow-up check. A confirmed violation of an existing promise is a defect, whereas this sprint must select a change of intent. |
| 4 | **CR-2** | A genuine presentation concern with visible density, but under the preservation assumption it is a change of approach. Reliable human speed/comprehension improvements would need participant evidence and must not erase FR-018's distinctions. |

**Selected request:** A4-CR-1, change of intent.

**Why this request over each alternative:**

- CR-2: CR-1 establishes a clearly new, bounded expected editing behavior and has deterministic failure evidence; CR-2's current interpretation preserves the existing intent.
- CR-3: no overflow was found at the verified widths, and a possible zoom defect needs separate reproduction. Choosing a reported defect as the intent-change experiment would be unsupported.
- CR-4: the reported harm is more severe, but pretending that another click proves comprehension would create false assurance. The operational policy needs clarification; the current prototype can demonstrate only a narrower mitigation. This concern stays visible at rank 2.

**Conflicts and priority:** retain A4-SG-02 and A4-SG-04 and their potential conflict. Preserve safety-relevant meaning, separate event types and complete accessible history before pursuing brevity. The selected CR-1 is constrained to the dispatch conflict workflow and makes no rider-notice simplification or new comprehension promise.

**Next artifact:** [quality-requirement.md](quality-requirement.md), which defines the selected quality requirement, shared acceptance criteria, assumptions, trade-offs, and V2 baseline.
