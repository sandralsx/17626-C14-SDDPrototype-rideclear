# Feature Specification: RideClear Trip Status, ETA and Delay Communication (current)

**Status**: Current authoritative living specification. Consolidated from the V1
specification (`specs/001-trip-status/spec.md`) and the V2 revision overlay
(`specs/002-truthful-updates/spec.md`) at commit `fc16ea8`. This consolidation
changes no required behavior; every rule below was already in force for the V2
prototype. Those two files are retained unchanged as **historical artifacts**; where
they disagree with this file, this file governs. See `specs/README.md` for the
consolidation record.

**Branch**: `a4-living-liushuxin` · **Consolidated**: 2026-11-24 · **Revised**:
2026-11-24 for A4-CR-1 (draft-aware concurrent editing). **Revision status: the
human reviewer approved this specification diff (commit `43ab95b`) for planning in
chat on 2026-11-24.** This is review approval of the spec text, including
A4-PA-01..06; it is not stakeholder confirmation.

**Input**: A3 goal model (`docs/goal-model.md`, A3-G01..08, R-01..08, D01..12),
V2 model overlay (`docs/goal-model-v2.md`), Step 4 findings RQ-01, RQ-02, ID-01
(`docs/evaluation-v1/findings.md`), and change request **A4-CR-1** from Frank,
dispatcher, with requirement **A4-QR-01** and acceptance criteria **AC-1..AC-3** as
supplied in the A4 assignment. AI-assisted technical work; not the
student-authored Learning Log. No new stakeholder interview or approval is claimed;
CR-1 is taken as supplied, not re-elicited.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Know when each ride is expected (Priority: P1)

A rider views outbound and return legs, the original scheduled window, current
vehicle/trip status, estimated arrival and the time that estimate was updated.

**Why this priority**: Janelle prioritized reliable pickup information, especially
the return trip (SJ rows 14, 18, 31, 34).

**Independent Test**: Load seeded trips without notifications. A rider can identify
the correct leg and distinguish its scheduled window from the current estimate.

**Acceptance Scenarios**:

1. **AS-01** Given two legs with different windows, when either leg is selected,
   then its direction, origin, destination, window, vehicle status, ETA and as-of
   time are shown together; selecting one never substitutes the other leg's data.
2. **AS-02** Given a saved window, when dispatch changes the ETA, then the original
   window remains unchanged and both views show the same revised estimate.
3. **AS-03** Given no available ETA, when the trip is viewed, then it says
   "Estimate unavailable" and does not label the trip on time.
4. **AS-04** Given ETA equal to the window end, then the estimate is within the
   window; an ETA before the start says "Ahead of pickup window", without changing
   the schedule. Completed or arrived trips display their actual status.
   *(Qualified by FR-017: once now > ETA on a nonterminal leg, the elapsed warning
   replaces the within/ahead/delayed badge.)*

---

### User Story 2 - Learn about a delay and revised ETA (Priority: P1)

A rider receives a distinct notice when dispatch information predicts that pickup
will miss the original window. A late discovery is reported honestly.

**Why this priority**: SJ rows 18 and 21 describe the lack of notice and request an
update with ETA before the window expires.

**Independent Test**: Use an existing leg and one dispatcher update; no booking,
route reassignment or actual notification provider is needed.

**Acceptance Scenarios**:

1. **AS-05** Given return window 17:00-17:30 and clock 16:50, when ETA becomes 17:45,
   then a distinct delay notice identifies the return leg, original window and
   17:45 ETA. It is recorded as identified before the window ended. *(V2
   clarification: the former "identified/notified" wording means discovery only,
   never proven rider receipt; delivery timing is governed by FR-018.)*
2. **AS-06** Given the same window and clock 17:35, when delay is first identified,
   then notice is generated now and marked as an early-notice miss. No earlier
   send or delivery timestamp is invented.
3. **AS-07** Given the same ETA/status is submitted again, then no duplicate notice
   or artificial new as-of time is generated. A materially different delayed ETA
   produces a new update; recovery into the window produces a recovery notice only
   when the new ETA has not elapsed (FR-010, AS-19).
4. **AS-08** Given a known ETA becomes unavailable, then an estimate-unavailable
   update is created without inventing a replacement time. Arrived/completed legs
   do not produce new predicted-delay messages.

---

### User Story 3 - Know whether communication reached the rider (Priority: P2)

Dispatch uses the rider's preferred channel for accepted pickup-information changes
and sees delivery, acknowledgement and unreachable outcomes separately.

**Why this priority**: Frank explicitly requested channel preference and visibility
of delivery/acknowledgement/unreachable riders (SF rows 21, 25, 36).

**Independent Test**: Create a simulated accepted-change notice and explicitly
advance its mock delivery result. Delay detection is not required for this story.

**Acceptance Scenarios**:

1. **AS-09** Given a pickup-information change not accepted by the simulated driver,
   when change notice is requested, then it is rejected with explanation and no
   message. An independently predicted delay still generates its own delay notice.
2. **AS-10** Given driver acceptance and a preferred channel, when a change notice
   is created, then its type, trip, channel, creation time and sent outcome are
   recorded. Sent is not displayed as delivered or acknowledged.
3. **AS-11** Given a sent notice, when simulated delivery is marked delivered,
   then dispatch sees delivered. Only an explicit rider acknowledgement or
   simulated external acknowledgement changes it to acknowledged. Page viewing
   alone is never acknowledgement. A sent notice cannot be acknowledged before
   delivery has been recorded.
4. **AS-12** Given delivery is marked unreachable, then the attempt history remains,
   dispatch sees the need for follow-up, and no run is held, canceled or sanctioned.
   Explicit retry starts another sent attempt on the current preferred channel and
   keeps the previous unreachable attempt. Delivered/acknowledged are terminal for
   that attempt; only sent attempts can be marked delivered or unreachable.

---

### User Story 4 - Report that the revised ETA does not work (Priority: P2)

The rider can send a mock contact request linked to a selected trip. Dispatch sees
the request without automatically approving or applying a schedule change.

**Why this priority**: SJ row 21 asks for a way to contact dispatch or report an
unsuitable revised time.

**Independent Test**: Submit a contact request for an existing trip, then open the
dispatch view and review it without changing the ETA/window.

**Acceptance Scenarios**:

1. **AS-13** Given a selected trip and a nonblank message of 1-500 trimmed characters,
   when the rider submits, then a visible receipt confirms a simulated request,
   with the correct leg, current ETA snapshot and time. The message is shown as text.
2. **AS-14** Given blank or overlong text, then an associated error explains the
   limit; no request is added. Dispatch can mark a valid request reviewed, which
   does not modify the trip or imply that a new time was approved.

---

### User Story 5 (US-V2-1) - Know whether the recorded ETA is still usable (Priority: P1)

Janelle asks for live status and reliable updated return information (SJ31/34). V1
displayed ETA 17:15 as Within pickup window at 17:35 (EV26), and announced recovery
to an elapsed 17:20 ETA (EV12). Showing the last input does not imply current
usability.

1. **AS-18** Given normal Return 17:00–17:30, ETA 17:15, last update 08:40, when
   clock advances to 17:35 and status is not arrived/completed, show **Estimate
   needs updating** and **Last recorded estimated arrival 17:15** with the original
   as-of time/window. State that arrival is not confirmed and direct the rider to
   contact dispatch. Do not claim within-window arrival, guarantee a pickup, infer
   actual arrival or generate a backdated notice. A clock-only change derives
   presentation without fabricating an event.
2. **AS-19** At now 17:35, changing delayed ETA 17:45 to 17:20 must create an
   estimate-needs-update event, never a recovery event. A usable 17:25 ETA at now
   17:20 may produce recovery; original notice snapshots remain unchanged.
3. **AS-20** At now equal to ETA the estimate has not yet elapsed; at now greater
   than ETA it has. Unknown remains unknown. Arrived/completed take precedence and
   the old ETA remains explicitly historical. Each leg is evaluated independently,
   and a saved window is immutable.

---

### User Story 6 (US-V2-2) - Distinguish early discovery from recorded delivery (Priority: P1)

SJ21 requests notice before the pickup window expires. SF25 asks to distinguish
delivered and acknowledged communication. V1 N1 was created 16:50 but delivered
17:35 after the 17:30 end (EV06/17).

1. **AS-21** Create Return delay at 16:50, window end 17:30, mark delivered 17:35.
   Show labeled **Identified 16:50**, **Sent 16:50**, **Delivered 17:35**,
   **Acknowledged: not recorded** on rider and dispatch views. Display early
   discovery separately from **Delivery recorded after window end · follow-up
   needed**. The delivery result must not use creation time.
2. **AS-22** A sent-only delay before 17:30 says delivery not yet recorded and
   deadline pending. At 17:30 with no delivery record, say **No delivery recorded
   before window end · follow-up needed**. Delivery exactly at 17:30 is not before
   the end. Do not invent received/acknowledged facts or automatically cancel/hold
   a ride.
3. **AS-23** Delivery 17:20 followed by acknowledgement 17:35 remains delivery
   recorded before end. Acknowledgement is independently timed and is not proof of
   comprehension. Sent alone is not delivery. Retry preserves the old unreachable
   attempt, its channel and timestamps; the new attempt uses the current
   preference. Both views expose the complete labeled attempt history and
   identical timing result.

---

### User Story 7 (US-V2-3) - Keep keyboard context after acknowledgement (P1 defect correction)

SD25 and SJ34 support accessible independent use. AS-16 and the UI contract already
required preserved focus; ID-01 violated them.

1. **AS-24** Focus delivered-notice Acknowledge using Tab, activate Return. The
   action succeeds once, its stable control remains focusable and labeled **Update
   acknowledged**, marked aria-disabled=true. Focus stays on that same control.
   Re-activation makes no new write or timestamp; the next Tab continues to the
   next operable control. Announce success through the persistent polite status
   region. This corrects an implementation defect rather than claiming a new
   stakeholder need.
2. **AS-25** A same-origin update preserves an active contact draft/focus, and a
   stale submission is rejected.

---

### User Story 8 (A4-CR-1) - Compare a peer change with my unsaved dispatch draft (Priority: P1)

Frank (dispatcher): "The form warns me that someone changed the trip, but I still
cannot compare the new arrival time with what I was typing before I decide what to
save. I need to see what changed without throwing away my draft." Without the
comparison a dispatcher either discards a correct update or resubmits an outdated
one, and the rider then gets a wrong pickup time during a disruption.

**Why this priority**: It concerns error prevention in the existing pickup-
information editor during a disruption, when wrong rider information is most
harmful. It extends the existing stale-write guard (FR-005); it does not replace it
with automatic overwriting.

**Independent Test**: Two same-origin tabs in shared/durable mode. Tab A enters an
unsaved draft on a leg; tab B saves a different ETA/status for the same leg. Tab A
compares, then keeps its draft or adopts the latest values, without re-typing.
Fixtures F1–F5 in **A4 acceptance criteria** below.

**Acceptance Scenarios**:

1. **AS-26** *(comparison, AC-1)* Given tab A holds an unsaved dispatch draft and tab
   B saves a newer revision, when tab A shows its changed-data warning, then tab A
   shows, without any further activation, the draft ETA and status and the latest
   saved ETA and status side by side, each labeled by source ("Your unsaved draft" /
   "Latest saved"), with the saved revision identified as changed. An unavailable
   ETA reads "Estimate unavailable" in either column, never a time or zero. The
   draft acceptance checkbox remains as the dispatcher left it. Showing or reading
   the comparison writes nothing, creates no notice and changes no draft field.
2. **AS-27** *(keep draft, AC-2)* Given the comparison, when the dispatcher
   explicitly chooses to keep the draft and saves, then the draft ETA, status and
   acceptance are submitted against the reviewed saved revision with no re-entry.
   Existing validation, no-op, terminal, immutable-window and event-priority rules
   (FR-010) apply to the result unchanged.
3. **AS-28** *(preview and return, AC-3)* Given the comparison, when the dispatcher
   chooses the latest saved values, then the form previews B's saved ETA and status
   with the acceptance checkbox unchecked (B's acceptance is not a stored fact and
   is not invented). Before saving, the dispatcher can return to the draft and
   recovers the exact original ETA, status and acceptance without typing. Neither
   preview nor return writes, creates a notice or discards the original draft.
4. **AS-29** *(adopt latest, AC-3)* Given the latest-values preview, when the
   dispatcher saves without other edits, then the result matches the current record
   and is a no-op (no revision increment, no notice, no new as-of time), and the
   form leaves the warning state showing the current revision. Any new assertion of
   driver acceptance requires the dispatcher to check the box explicitly.
5. **AS-30** *(further peer update, AC-2 race)* Given the dispatcher has reviewed
   revision N and chosen a candidate, when another peer save creates revision N+1
   before tab A saves, then the earlier choice no longer authorizes a save: an
   attempted save is rejected with the stale-revision error, the comparison shows
   revision N+1's values, the original draft and the chosen candidate are retained,
   and a fresh explicit choice against N+1 is required before any save succeeds.
   No write uses an unreviewed revision; no notice is fabricated or duplicated.

### Cross-cutting Scenarios

1. **AS-15** Given sequential commands in the same demo session, including two
   same-origin tabs, then rider and dispatch read the same revision and values.
   A stale editor cannot overwrite a newer revision. *(Revised by A4-CR-1:)* a stale
   dispatch pickup-information editor holding a draft receives the draft-aware
   comparison of AS-26..30 instead of a refresh that discards the draft; the
   contact, demo-clock and channel forms keep their existing refresh prompt.
2. **AS-16** Using keyboard only, a rider can select a leg, read notices, acknowledge
   a delivered notice, and submit a contact request. Controls have labels, visible
   focus and non-color status text; significant updates are announced without
   moving focus away from a control. At 375 CSS px, primary content fits without
   horizontal page scrolling. At 200% zoom, controls remain operable.
3. **AS-17** Given a reload, the same browser profile retains demo state. Explicit
   reset restores fixtures. If durable storage is unavailable, an understandable
   warning identifies temporary/session-only mode; the app remains usable in its
   current tab and does not promise cross-tab persistence.

### Edge Cases

- ETA comparison uses each leg's own window; no universal 30-minute rule.
- Unknown ETA is not evidence of punctuality; historical notices retain their ETA
  snapshot after the current estimate changes.
- Discovery exactly at window end cannot meet "before"; early-notice miss is true.
  Delivery exactly at window end is likewise not before the end.
- now = ETA is not elapsed; now > ETA on a nonterminal leg is elapsed (FR-017).
- Simulation time is explicit, monotonic within a scenario and independent of the
  device clock. Loaded scenarios/reset may replace the synthetic session.
- Updating a terminal leg does not create a new delay notice. Status vocabulary is
  scheduled, en route, arrived and completed; the trip status is distinct from the
  estimate's relationship to the scheduled window.
- Invalid times, unsupported status/channel/outcome values and stale revisions
  cause understandable errors without a partial write or modified trip.
- Notification receipt history and contact requests are linked to a leg; they must
  not leak into the other leg's display. Both legs belong to one fictional rider.
- Storage unavailable, another tab's update and an unreachable contact outcome have
  explicit feedback. Production multi-user delivery/concurrency is out of scope.
- *(A4-CR-1)* A peer save to the **other** leg also advances the shared revision.
  The comparison then shows that this leg's latest saved ETA/status are unchanged;
  an explicit choice is still required because saving is revision-guarded.
- *(A4-CR-1)* An editor with no unsaved draft simply shows the latest values; no
  comparison is needed. In temporary single-tab mode there are no peer updates.
- *(A4-CR-1)* If the draft equals the latest saved ETA/status, keeping it is a
  no-op save, like AS-29.
- *(A4-CR-1)* Keeping a draft whose ETA is unavailable after a peer saved a known
  ETA creates the unavailable notice required by FR-010 (F5); keeping a draft
  status earlier in the vocabulary than the peer's (F4: scheduled after en route)
  is not newly restricted.
- *(A4-CR-1)* Validation errors on a kept draft (e.g. an invalid time) leave the
  draft and comparison in place with an associated error; nothing is written.
- *(A4-CR-1)* The draft lives only in the tab (not saved, not shared); reloading or
  closing the tab may lose it. Loading a scenario/reset clears drafts as before.

## Requirements *(mandatory)*

### Functional Requirements

Origin column: **V1** = unchanged from the V1 spec; **V2** = text revised, clarified
or added by the V2 overlay (V2 wording governs over the superseded V1 paragraph).

| Spec ID / original candidate | Origin | Required behavior | Goal / checked evidence | Acceptance |
| --- | --- | --- | --- | --- |
| **FR-001 / R-01** | V1 | Show the immutable scheduled window separately from ETA for each trip leg. | A3-G01; S:G-7, Q:G-22; SJ31 | AS-01,02,04,20 |
| **FR-002 / R-02** | V2 revised | Show operational status, ETA/as-of and its usability using FR-017; explicitly show unknown, ahead-of-window and delayed information. An elapsed estimate must not imply usable current pickup information. | A3-G02; S:G-8, J:G-15/16/20, Q:G-23; SJ31,34; RQ-01 | AS-01..04,08,18..20 |
| **FR-003 / R-03** | V2 revised | Generate a distinct delay notice when valid ETA exceeds saved window end; record whether discovery was before the end. Distinguish discovery-before-end from recorded-delivery-before-end via FR-018. | A3-G03/G08; S:G-9, J:G-17, Q:G-26; SJ18,21,34; SF25; RQ-02 | AS-05..08,21..23 |
| **FR-004 / R-04** | V1 | Support mock contact requests with trip/ETA snapshot and visible receipt, without rescheduling; reviewed-only workflow. | A3-G04; S:G-10; SJ21,23 | AS-13,14,25 |
| **FR-005 / R-05** | V1; A4 extended | Keep sequential rider/dispatch status and message views consistent in one browser demo session (shared revisions); reject stale overwrites. A stale dispatch pickup-information draft is resolved through the reviewed choice of FR-020, never by silent overwrite or silent discard. | A3-G05; S:G-23, J:G-29/32, partial Q:G-89; SF27,31,33; A4-CR-1 | AS-02,15,17,25,26..30 |
| **FR-006 / R-06** | V2 clarified; A4 extended | Apply scoped accessible operation, labels, focus, announcements, contrast and non-color information to all rider interactions; focus preservation after acknowledgement per FR-019. The FR-020 review controls are keyboard reachable in logical order, named, and keep focus on a meaningful control (never the document body) through peer updates, choices, rejection and save. | A3-G06; S:G-31, partial S:G-12/Q:G-12; SD25,SJ34; ID-01; A4-CR-1 | AS-16,24,25,26..30 |
| **FR-007 / R-07** | V2 revised | Demonstrate distinct, reliably interpretable return-leg window, ETA and delay communication via usable-estimate (FR-017) and honest delivery timing (FR-018), without claiming real-world prediction accuracy. | A3-G07 SoftGoal; S:G-14, partial Q:G-6; SJ14,18,34; RQ-01/02 | AS-01,05,06,18,21 |
| **FR-008 / R-08** | V1 | Use preferred-channel mock communication for accepted changes and preserve sent/delivered/acknowledged/unreachable outcomes and retry attempts. | A3-G08; S:G-22/24; SF21,25,36 | AS-09..12,23 |

- **FR-009** *(V1)*: The system MUST identify all records and actions as fictional
  demo data and simulated channels. It MUST make no real-world send or transport
  action.
- **FR-010** *(V2 revised; supersedes the V1 FR-010 paragraph)*: Submitted ETA/status
  identical to current values MUST be a no-op. A changed ETA/status creates at most
  one event, in priority: known-to-unknown → unavailable; recorded ETA > window end
  → delay; other elapsed ETA (now > ETA) → estimate-needs-update; usable transition
  from a delayed ETA → recovery; otherwise, with driver acceptance → accepted change.
  Never call an elapsed estimate recovered. Clock-only changes create no notice.
  Triggering delay and accepted-change notices in the same command is forbidden.
- **FR-011** *(V1)*: A notice MUST preserve trip, window, ETA and creation-time
  snapshots. Channel preference edits affect future notices/retries, not prior
  attempts.
- **FR-012** *(V2 clarified)*: Contact text MUST contain 1-500 trimmed characters.
  Clock/ETA inputs MUST be valid service-day times (00:00..23:59); clock changes
  cannot go backwards within one scenario. The ETA may refer to an earlier time
  than now, but then it is explicitly last-recorded/unusable under FR-017 and MUST
  NOT be rewritten as an actual arrival.
- **FR-013** *(V1)*: Unreachable MUST require manual follow-up; viewing, delivery
  failure or a contact request MUST NOT cancel/reschedule a trip, hold a run, or
  sanction.
- **FR-014** *(V1)*: The demo MUST support reload persistence when storage is
  available, a reset to fixtures, and a truthful temporary-mode warning otherwise.
- **FR-015** *(V2 clarified)*: Historical notices and attempts MUST remain visible
  through ETA changes until explicit reset/scenario replacement. A delivery attempt
  can advance only sent → delivered → acknowledged, or sent → unreachable →
  explicit retry. Timing presentation is derived from recorded event timestamps and
  the current explicit demo clock; acknowledgement never retroactively rewrites
  delivery/discovery timing or proves that a late notice was early.
- **FR-016** *(V1, reinterpreted for living mode — see `specs/README.md`)*: The
  engineering package MUST preserve original goal-model context, the historical
  V1/V2 specifications, plans, tasks and released source references, and this
  current specification. No implementation satisfaction or student evaluation
  findings may be fabricated before actual observation.
- **FR-017** *(V2 new)*: For nonterminal legs with known ETA, now > ETA means
  elapsed: show Estimate needs updating, last recorded ETA, as-of, arrival not
  confirmed and contact-dispatch direction. Do not display a current
  within-window/ahead/delayed prediction badge in place of this usability warning.
  Unknown/terminal retain their meanings. now = ETA is not elapsed. Do not infer a
  numeric freshness SLA. *(G02 supports G07; SJ31/34; RQ-01; AS-18..20)*
- **FR-018** *(V2 new)*: Label discovery/creation and every attempt's sent,
  delivered, acknowledged and unreachable times; absent timestamps say not
  recorded. For delay notices, strict < windowEnd is before. Separately derive
  early/late discovery and delivery recorded before / at-or-after end, or pending /
  no recorded before-deadline evidence. Missed deadline or unreachable requires
  manual follow-up, with no automatic ride decision. Both views use the same
  result. *(G03 depends on G08; SJ21/SF25; RQ-02; AS-21..23)*
- **FR-019** *(V2 clarification)*: Acknowledge retains a stable, focusable named
  control after success; aria-disabled state prevents duplicate actions. Next
  keyboard navigation remains logical; a persistent live region announces the
  result. *(G06 constrains G03/G08; SD25/SJ34; ID-01; AS-24)*
- **FR-020 / A4-QR-01** *(A4-CR-1 new — draft-aware, low-effort concurrent
  editing)*: When another same-origin tab changes the shared demo data during an
  unsaved dispatch pickup-information edit, the dispatcher MUST be able to inspect
  the latest saved ETA and status alongside their own draft ETA and status, without
  re-entering or losing the draft. The review MUST distinguish the two sources,
  including an unavailable ETA, and identify that the saved version changed.
  After inspection the dispatcher MUST explicitly choose the retained draft or the
  latest saved values, and MUST be able to save only against a saved version they
  reviewed. Inspection and preview MUST NOT change the trip, create a notice or
  discard the original draft. Before final save the dispatcher MUST be able to
  leave the comparison/preview and recover the original draft without re-entry.
  A further peer update MUST invalidate the reviewed version and require a fresh
  review; it MUST never enable a silent stale overwrite. The draft's acceptance
  checkbox is retained during inspection; it is not a stored peer acceptance fact
  and MUST NOT be invented for adopted latest values. A whole-form choice is
  sufficient. Per-field merging, autosave, persistent draft storage, production
  concurrency and real message delivery are out of scope. *(G05 shared data, G02
  current ETA, G06 accessible operation; Frank, A4-CR-1; AS-15,26..30; AC-1..3)*

Nothing in this specification adds real providers, GPS prediction, automatic
rescheduling, accounts or finance integrations.

### Key Entities *(include if feature involves data)*

- **Trip leg**: stable ID, outbound/return direction, origin/destination, immutable
  saved window, vehicle label, operational status, optional ETA and update time.
- **Communication notice**: leg ID, event kind (delay, recovery, unavailable,
  estimate-needs-update, change), window/ETA snapshots, creation time, early-notice
  timing result when applicable, channel-specific attempt history.
- **Communication attempt**: channel, sent time, delivery/acknowledgement outcome
  and explicit transition timestamps. No real provider receipt is implied.
- **Contact request**: leg ID, ETA snapshot, text, submission time and reviewed flag.
- **Demo session**: fictional rider, channel preference, simulated clock, revision,
  selected scenario and the above records. View role is a demonstration selector,
  not a security or authorization boundary.
- **Dispatch editor draft and review** *(A4-CR-1; per-tab UI state, not shared
  business data, not persisted)*: the leg, the original draft ETA/status/acceptance,
  the saved revision the draft was started from, the latest saved revision being
  reviewed, and the dispatcher's current candidate choice (none / keep draft /
  latest saved) bound to the revision it was made against.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In both seeded leg scenarios, a reviewer can distinguish scheduled
  window, ETA, direction and information timestamp without opening dispatch.
- **SC-002**: All defined early, late-discovery, equality and unknown-ETA scenarios
  yield the specified notice/status outcome with zero fabricated early timestamps.
- **SC-003**: Each tested delivered notice remains unacknowledged until an explicit
  acknowledgement; every unreachable/retry scenario preserves the failed attempt.
- **SC-004**: A valid contact appears once on the correct leg and dispatch queue;
  blank/overlong contact attempts add zero records and change zero trip fields.
- **SC-005**: Sequential same-session/tab updates produce matching rider/dispatch
  values; stale writes produce zero silent overwrites.
- **SC-006**: The four primary rider journeys in AS-16 can be completed by keyboard;
  status is never conveyed by color alone and the page has no horizontal overflow
  at 375 CSS px. These checks are a scoped target, not full WCAG certification.
- **SC-V2-01**: Both recorded RQ-01 sequences display elapsed information and never
  false recovery; equality/unknown/terminal boundaries pass.
- **SC-V2-02**: Early-send/late-delivery, sent-only at deadline, exact-end delivery,
  early-delivery/later-ack and retry all display truthful separate times/results in
  both views.
- **SC-V2-03**: Keyboard acknowledgement retains focus and does not repeat writes;
  peer drafts remain intact and stale submissions reject.
- **SC-V2-04** *(historical release criterion)*: V1 remains independently
  accessible; V2 has a separate URL and preserved Git tag/history, with
  source/spec/plan/model and evidence. Unverified accessibility or field-accuracy
  claims remain explicitly limited. Verified at the V2 release; not re-run by
  later living-spec revisions, which make no deployment.

### A4 acceptance criteria for A4-QR-01 / FR-020 (A4-CR-1)

These criteria are adopted as supplied. "Target" is the intended result;
"Minimum acceptable" is the lowest passing result. Neither is relaxed here.

**Shared conditions, fixtures and counting rules**

- Actor: a dispatcher using the existing fictional demo. Two tabs in one browser
  profile and origin, with shared/durable mode confirmed in the visible footer.
  Separate devices are not a valid concurrency fixture.
- Start each row from the unchanged reset fixture (V2 `normal`). Use Chrome at a
  browser-reported 1280×900 CSS-pixel desktop context when available; record actual
  dimensions. No network latency claim is made. The dataset has the original two
  trip legs and only the notices generated by the row.
- In tab A, select Dispatch view and the stated leg, then enter the draft without
  saving. Tab B starts from the same reset state, selects Dispatch view and the same
  leg, and saves the peer ETA/status with its acceptance checkbox unchecked. Wait
  until tab A visibly reports the change before measuring the review task.
- Empty ETA means unavailable, not zero or a fabricated time. Outbound's original
  window is 09:00–09:20; Return's is 17:00–17:30. The demo clock is 08:45 in the
  reset fixture.
- A **decision activation** is a click or equivalent Enter/Space activation that
  opens review, chooses a candidate or saves. Setup, scrolling and Tab navigation
  are not counted. Count from the first visible changed-data warning to the final
  successful choice/save. Re-entry is recorded separately: manually restoring an
  ETA, status or checkbox after inspection is re-entry.
- Run every fixture. Repeat the F1 and F5 review paths keyboard-only. Record the
  actual route and any unavailable step. If a required review action does not
  exist, report task unavailable/fail; never record an invented zero-action
  completion or a human completion time.

| Fixture | Leg | Draft ETA | Draft status | Draft acceptance | Peer ETA | Peer status |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Outbound | 09:15 | en-route | false | 09:18 | en-route |
| F2 | Return | 17:25 | en-route | true | 17:40 | en-route |
| F3 | Return | 17:25 | en-route | false | unavailable | scheduled |
| F4 | Return | 17:20 | scheduled | false | 17:15 | en-route |
| F5 | Return | unavailable | en-route | true | 17:20 | en-route |

**AC-1 — Correct, non-destructive comparison** *(AS-26; FR-020, FR-006)*

- *Measured*: the dispatch editor's review task after a peer update, F1–F5. Four
  facts must be distinguishable and correct: draft ETA, draft status, latest saved
  ETA, latest saved status. The latest values are identified as saved/current, not
  inferred from an immutable historical notice. The original draft includes its
  acceptance checkbox.
- *How*: manual browser walkthrough with captured field values/screenshots, or a UI
  test exercising the same controls. Record the three draft values and the saved
  revision before inspection. Open the review if needed, read the four facts, leave
  without saving, and compare draft, visible saved revision and communication count
  with their pre-inspection values. Repeat F1/F5 with Tab, Shift+Tab, Enter and
  Space only.
- *Target*: 5/5 fixtures expose 4/4 facts immediately after the warning, with
  **0 additional review-opening activations**, **0 changed/lost draft fields**,
  **0 saved-state writes** and **0 new notices** from inspection.
- *Minimum acceptable*: the same 5/5 correctness and zero-loss/zero-write results,
  with **at most 1 review-opening activation**. All review controls keyboard
  reachable and named; focus stays on a meaningful control, never the document body.
- *Boundary*: preserve stale-write rejection and the immutable original window;
  keyboard accessibility; the existing rider display, timestamp meanings and
  notification history. No comparison may assert driver acceptance, arrival or
  rider understanding that is not recorded.

**AC-2 — Keep the draft without re-entry or stale overwrite** *(AS-27, AS-30)*

- *Measured*: completion of the existing save task using the retained draft after
  reviewing the latest saved information, F1–F5: task success, decision
  activations, manual re-entry, final ETA/status, duplicate events, saved revisions.
- *How*: from each fixture's warning, inspect, explicitly keep the original draft
  and save. Read back the saved ETA/status through a fresh peer view. Confirm the
  original window is unchanged and normal no-op/notice rules remain in force. Record
  the actual activation sequence. **Race check**: repeat F2 and have B save 17:50
  after A opens review but before A saves; A's attempted old-review save must be
  rejected with the candidate retained and a fresh-review opportunity. Only an
  explicit re-review may allow a subsequent save.
- *Target*: **5/5 successful keep-draft tasks**, **0 re-entered fields**, **at most
  2 decision activations** per ordinary fixture. Race check: **0 writes using an
  unreviewed revision**, **0 lost draft fields**, **0 fabricated/duplicate notices**.
- *Minimum acceptable*: the same correctness, zero re-entry and integrity results,
  with **at most 3 decision activations** per ordinary fixture. The race check must
  still block every obsolete reviewed version. Race/re-review steps are recorded
  separately and not compared with the ordinary-path limit.
- *Boundary*: keep the store's revision protection and the meaning of the acceptance
  checkbox. ETA validation, unknown values, terminal states, immutable windows and
  event generation (FR-010..012) remain unchanged. Keyboard operation remains
  possible; no automatic reschedule, real send or transport action is introduced.

**AC-3 — Inspect/adopt latest values while preserving the original choice**
*(AS-28, AS-29)*

- *Measured*: inspecting and previewing the latest saved ETA/status, returning to
  the original draft before final save, then explicitly adopting the latest values
  if desired: draft recoverability, candidate correctness, required activations,
  unintended writes.
- *How*: for every fixture, open review and preview the latest values. Before
  saving, return/cancel and check that the original draft ETA/status/acceptance are
  recoverable exactly without typing. Then repeat the fixture, choose latest and
  explicitly finish the ordinary adoption path. Confirm the selected ETA/status
  match B's saved values. Do not infer peer driver acceptance; any new assertion of
  acceptance needs an explicit operator action. Capture saved revision and notice
  count before inspection and after the final action. Repeat F1/F5 keyboard-only.
- *Target*: **5/5 reversible inspections**, **0 re-entered original draft fields**,
  **0 writes or notices before final decision**, **at most 2 activations** for the
  ordinary adopt-latest path.
- *Minimum acceptable*: the same reversible/correct/zero-loss behavior, with **at
  most 3 activations** for the ordinary adopt-latest path. The separate
  cancel-and-return exploration is not counted as a shortest-path adoption attempt.
  A candidate matching the current record must preserve the existing no-op behavior
  rather than manufacture another update.
- *Boundary*: preserve data integrity, truthful notification history, explicit
  driver acceptance and the existing contact workflow. Choosing a preview does not
  approve a new schedule or change either trip leg. New controls keep a logical
  keyboard order and perceivable completion/error feedback.

- **SC-A4-01**: AC-1, AC-2 (including the race check) and AC-3 each reach at least
  their minimum acceptable result on all five fixtures, with any unmet target
  reported as such; SC-005 (zero silent overwrites) and SC-V2-03 continue to hold.

## Assumptions

### Prototype working decisions, not new stakeholder confirmation

| ID | Working assumption / earlier model item | Treatment |
| --- | --- | --- |
| PA-01 | A01/A02, U01; latest valid ETA > saved end predicts delay | Generate notice when identified; before-end is strictly clock < end. Late discovery remains an early-notice miss. |
| PA-02 | A04, U02/U03; explicit demo time, no numeric freshness or error SLA | Display as-of and unknown; use fixed service date 2026-11-07, America/New_York, with local service-day times. No real GPS calculation. |
| PA-03 | A03/A05, U04; share communication mechanism while preserving triggers | Channels are mock SMS/phone/email. Sent never auto-advances. Driver acceptance gates change notices, not delay detection. |
| PA-04 | U05; changes/recovery/unavailable and duplicate policy | Apply FR-010/011; no minimum delay threshold, no silent notification history overwrite. |
| PA-05 | A06; contact does not approve a new time | One 1-500 character request with a snapshot; reviewing marks workflow state only. |
| PA-06 | A04/A05; bounded shared demo session | One browser profile/origin, sequential operations. Separate browsers/devices are independent sessions; no production accounts or server-wide dispatch. |
| PA-07 | U06, J:G-60↔G-62 | Limit prototype scope and use mock channels. No savings, ROI or budget sufficiency is asserted. |
| V2-PA-01 | Engineering interpretation, unconfirmed | Elapsed means now > ETA for a nonterminal leg. No one-/five-minute age limit is invented. A future ETA may still be stale: numeric update-age SLA, confidence and refresh ownership remain **U02/U03**, unresolved. Always retain as-of. |
| V2-PA-02 | Engineering interpretation, unconfirmed | Recorded delivery before the window end is a minimum observable delivery-evidence indicator, **not proof the person was informed or understood**. Acknowledgement remains separate. Channel-specific receipt criteria and escalation responsibilities remain **U01/U04**. |
| V2-PA-03 | Engineering interpretation | A missing delivery record at the deadline demands manual follow-up; it does not prove a real person did not receive something. Retry/history remain explicit mock events. |
| A4-PA-01 | Engineering interpretation of A4-QR-01; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | The comparison appears inline with the changed-data warning, so the target of 0 review-opening activations is designed for; the ordinary keep-draft and adopt-latest paths are then choose (1) + save (1) = 2 decision activations. |
| A4-PA-02 | Engineering interpretation; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | "Reviewed version" = the saved revision displayed in the comparison when the dispatcher made the choice. A later peer revision clears the choice (AS-30). Re-making the choice against the new revision is the "explicit re-review"; no separate re-open step is required. |
| A4-PA-03 | Engineering interpretation; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | "Leave the comparison" = return to the draft candidate or simply not choosing; the comparison stays visible while the editor is stale so the decision remains available. The original draft is held separately from the form fields, so previews never overwrite it. |
| A4-PA-04 | Engineering interpretation; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | Adopting latest values unchecks the acceptance checkbox; returning to the draft restores the draft's own checkbox value. |
| A4-PA-05 | Engineering scope decision; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | CR-1 covers only the dispatch pickup-information editor. The contact, demo-clock and channel forms keep the existing refresh prompt (AS-15, AS-25). |
| A4-PA-06 | Engineering interpretation; human-reviewed engineering assumption (approved with spec diff `43ab95b`), not stakeholder-confirmed | The existing destructive "Refresh this form" control is not offered for a stale pickup-information draft; "Use latest saved" + save (or no-op) is its non-destructive replacement. |

**Review status of A4-PA-01..06.** The human reviewer approved them together with
the whole CR-1 specification diff (`43ab95b`), in chat on 2026-11-24, by replying
"Approved, continue" after they were listed for review. There was no separate
item-by-item discussion and no change was requested. This is human review of
engineering assumptions. It is **not** stakeholder confirmation: no consultation of
Frank or other stakeholders about these interpretations is recorded, and none of them
is stakeholder testimony.

### Dependencies and conflict/overlap decisions

G05 supports status, delay detection and communication records (D02). G01/G02 stay
separate (D01); reading ETA does not replace delay notification (D04). G03 and G08
share a mechanism with different triggers (D05); delay does not wait for driver
acceptance. A late discovery cannot be made early (D03). Contact never bypasses
deferred change approval (D12). G06 constrains all rider surfaces, including the
complete notice journey (D08); return information is a quality specialization, not
guaranteed punctual transport (D09). D10 (V2): rapidly displaying the last input
alone is insufficient; usability and truthful history qualify interpretation.
Original cost/call-volume and scope-external conflicts, J:G-60 versus G-62, all
source IDs, exclusions and U01..06 remain in `docs/goal-model.md` and
`docs/goal-model-v2.md`. No conflict was silently deleted or stakeholder agreement
fabricated.

### Explicit exclusions and evidence limits

No new booking, automatic reassignment, actual positioning/traffic ETA, physical
pickup guarantee, finance reporting, production access control, real SMS/phone/email,
or sanctions. For A4-CR-1: no per-field merge, autosave, persistent or shared draft
storage, automatic overwrite, production concurrency or real message delivery.
Frank's change request is used as supplied; no new interview or approval is claimed. Other team members' original transcripts remain unverified; their
unique numeric rules are not promoted to stakeholder facts. Mock fixtures demonstrate
behavior rather than validate actual arrival accuracy. Learning Log authorship is
excluded from AI assistance by the assignment.
