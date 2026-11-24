# Feature Specification: RideClear Trip Status, ETA and Delay Communication (current)

**Status**: Current authoritative living specification. Consolidated from the V1
specification (`specs/001-trip-status/spec.md`) and the V2 revision overlay
(`specs/002-truthful-updates/spec.md`) at commit `fc16ea8`. This consolidation
changes no required behavior; every rule below was already in force for the V2
prototype. Those two files are retained unchanged as **historical artifacts**; where
they disagree with this file, this file governs. See `specs/README.md` for the
consolidation record.

**Branch**: `a4-living-liushuxin` · **Consolidated**: 2026-11-24

**Input**: A3 goal model (`docs/goal-model.md`, A3-G01..08, R-01..08, D01..12),
V2 model overlay (`docs/goal-model-v2.md`), Step 4 findings RQ-01, RQ-02, ID-01
(`docs/evaluation-v1/findings.md`). AI-assisted technical work; not the
student-authored Learning Log. No new stakeholder interview or approval is claimed.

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

### Cross-cutting Scenarios

1. **AS-15** Given sequential commands in the same demo session, including two
   same-origin tabs, then rider and dispatch read the same revision and values.
   A stale editor cannot overwrite a newer revision; it receives a refresh prompt.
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
| **FR-005 / R-05** | V1 | Keep sequential rider/dispatch status and message views consistent in one browser demo session (shared revisions); reject stale overwrites. | A3-G05; S:G-23, J:G-29/32, partial Q:G-89; SF27,31,33 | AS-02,15,17,25 |
| **FR-006 / R-06** | V2 clarified | Apply scoped accessible operation, labels, focus, announcements, contrast and non-color information to all rider interactions; focus preservation after acknowledgement per FR-019. | A3-G06; S:G-31, partial S:G-12/Q:G-12; SD25,SJ34; ID-01 | AS-16,24,25 |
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
or sanctions. Other team members' original transcripts remain unverified; their
unique numeric rules are not promoted to stakeholder facts. Mock fixtures demonstrate
behavior rather than validate actual arrival accuracy. Learning Log authorship is
excluded from AI assistance by the assignment.
