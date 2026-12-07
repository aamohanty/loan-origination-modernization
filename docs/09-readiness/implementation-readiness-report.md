# Implementation Readiness Report

Nov 27, 2026 · Prepared by: Adarsh Mohanty, Lead Business Systems Analyst · For: Programme Steering Committee · Programme: Core Banking Loan Origination & Approval System Modernization

## Executive summary

The programme is not ready to implement, and the assessment is Red rather than Amber because implementation has not begun. No delivery platform has been selected, no delivery team has been named, no application code exists, and no test environment has been provisioned. There is no implementation to be ready for.

Readiness is always readiness against a date. No target go-live date has been stated to the business analysis workstream across the twelve work packages delivered to date. That absence is itself a finding: no party is currently holding the programme to a commitment, and no sequencing decision has yet had to survive contact with a deadline.

Four decisions were escalated to this committee on 1 October 2026 and remain open after eight weeks. They are the whole of the critical path:

1.  **DEC-01 — Regulatory jurisdiction and applicable consumer-credit regime.** Until it is answered, the compliance requirements cannot be written, and no compliance function can sign the requirements set.

2.  **DEC-02 — Straight-through-processing target for Phase 1.** The target determines how much automated decisioning must be built, and therefore the size of the build.

3.  **DEC-03 — Platform position: configure a package, build custom, or hybrid.** Nothing can be procured, staffed, estimated or architected until this is settled.

4.  **DEC-04 — Phase 1 scope boundary.** Determines which products and channels are in the first release.

Working forward from a DEC-03 decision taken today, and allowing generous overlap between phases, the earliest credible Phase 1 go-live is **Q2 2028**, moving to **Q3 or Q4 2028** at the upper end of the current sizing band. That is 18 to 24 months from today. The sequence is mobilisation, then the discovery that has never been executed, then requirements rebased on it, then build, then test, then training. Each of those depends on the one before it, so **every further week without DEC-03 moves the go-live date by a week**. Eight weeks of indecision have already been spent.

The programme has produced a substantial and usable design asset — requirements, process designs, user stories, a test design, an integration map, and training and operational standards. Section 3 accounts for it. What has not happened is the execution of the dependencies that work was written to wait on. The documentation set should not be read as evidence of delivery progress; it is evidence of delivery readiness in the analysis domain only.

**Recommendation.** Do not set an implementation date at this meeting. Resolve DEC-01 to DEC-04, commission the four mobilisation actions in Section 8, and commission a second readiness assessment eight weeks after mobilisation begins. A date set before DEC-03 is answered will be a date the programme misses.

## Readiness assessment by domain

One domain is Amber, eight are Red, three have not been started, and none is Green.

| Domain                            | Status      | Basis for the assessment                                                                                                                                                                                                            |
|-----------------------------------|-------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Scope and requirements            | Amber       | BRD and FRD authored and internally consistent, but candidate status. No discovery was executed, so no requirement traces to an observed current-state fact. The business rules catalogue does not exist.                           |
| Regulatory and compliance         | Red         | DEC-01 open since 1 October. The regulatory requirements section cannot be written, and no compliance function can sign a requirement set whose applicable regime is undetermined.                                                  |
| Platform and architecture         | Red         | DEC-03 open since 1 October. No platform selected, no target architecture, no non-functional baseline, no sizing.                                                                                                                   |
| Delivery team and operating model | Red         | No scrum master, product owner, QA lead, training lead or design authority named. Action A-02, rule-authoring capability, had a 1 November target and is 26 days overdue.                                                           |
| Build                             | Not started | No repository, no code, no sprint executed. Cannot begin before DEC-03 is answered.                                                                                                                                                 |
| Integration                       | Red         | Integration and data-flow map designed to a usable standard. No bureau provider selected or contracted, INT-DEC-03 unanswered, and the credit-check schemas are marked provisional, never checked against a provider specification. |
| Test environments                 | Red         | B-2, a bureau test account permitting footprint inspection, and B-3, a core banking failure-injection environment, remain unprovisioned. First flagged 16 October and raised on five occasions since. Lead times run to weeks.      |
| Test execution                    | Not started | UAT plan, traceability matrix and scenario design complete. Roughly 45 of an estimated 280 cases are written and none has been executed. The Postman verification ran against a purpose-built mock, which its own report states.    |
| Data and migration                | Not started | No migration design, no data-quality assessment of the source records, and no treatment for applications in flight at cutover.                                                                                                      |
| Training and change readiness     | Red         | Documentation standard and one exemplar SOP produced. No training environment requested, no trainer named, no material authored. The runway is 8 to 11 weeks after content freeze, which falls after UAT.                           |
| Operations and support            | Red         | Runbook structure defined. No monitoring or alerting design, no support model, no incident escalation path, and no service-level commitment.                                                                                        |
| Governance and decision-making    | Red         | Four decisions escalated on 1 October remain open after eight weeks. No single owner is recorded against any of them, and the design authority is unassigned.                                                                       |

Status is assigned against the evidence required to enter implementation, not against progress within the analysis workstream. **Green** requires a named owner to have signed the artefact and its dependencies to be satisfied. **Amber** means the artefact exists but its evidence base or its sign-off does not. **Red** means a blocking dependency is open. **Not started** means no work has been attempted, usually because it cannot be.

The distinction between Amber and Red matters for sequencing. Amber domains can be closed by the existing team in weeks. Red domains cannot be closed by any amount of analysis effort, because what they are waiting on is a decision or a procurement.

## What the programme has produced

Eleven deliverables exist, and most of them survive any outcome of DEC-03 — but the detailed layer does not, and the write-off grows every week the decision is deferred.

The analysis workstream has not been idle, and the readiness verdict in Section 1 is not a judgement on it. The table below records what exists, its state, and whether it would survive each possible DEC-03 outcome.

| Deliverable                                          | State                                                                  | Exposure to DEC-03                                                                                                            |
|------------------------------------------------------|------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| Discovery workshop pack                              | Method complete, never executed                                        | None. Platform-independent.                                                                                                   |
| Gap analysis and future-state design                 | Target design complete, unvalidated against a documented current state | Low for the current-state method; the future-state process design is partly rewritten if a package imposes its own flow.      |
| Business Requirements Document                       | Candidate, v1.0                                                        | Low. Business requirements are platform-independent.                                                                          |
| Functional Requirements Document                     | Candidate                                                              | **High.** Functional detail written against an unknown platform is the most exposed asset in the set.                         |
| User stories, acceptance criteria and sizing         | 67 stories and 2 spikes, roughly 580 points                            | Acceptance criteria largely durable. **The sizing is not valid for any purpose** until the platform is known.                 |
| Integration and data-flow map                        | Complete                                                               | Low. Trust boundaries, the canonical model and the error taxonomy survive a package choice.                                   |
| UAT plan, traceability matrix and scenario design    | Design complete, roughly 45 of 280 cases written, none executed        | Design durable. Individual cases need rework wherever screens and field names differ.                                         |
| Ceremony facilitation kit                            | Complete                                                               | None.                                                                                                                         |
| UAT session execution and feedback capture kit       | Complete                                                               | None.                                                                                                                         |
| Training, SOP and operational documentation standard | Standard complete, one exemplar SOP                                    | Standard durable. The exemplar is rewritten against real screens.                                                             |
| Credit check verification suite                      | 76 assertions, harness-verified against a purpose-built mock           | **High.** The schemas are provisional and are replaced wholesale by the provider specification. The assertion logic survives. |

Two consequences follow, and both are uncomfortable.

First, **the sizing figure should not be quoted.** The 580-point estimate was produced without a platform, a team or a velocity baseline. It is a shape, not a number, and if it has been used anywhere to support a cost or a date, that use should be withdrawn.

Second, **continuing to author detail below epic level before DEC-03 increases the eventual write-off rather than reducing time to delivery.** The rational instruction to the analysis workstream today is to stop deepening the FRD, stop writing further UAT cases, and hold at the level that survives any platform outcome. That recommendation runs against the instinct to show progress, which is precisely why it needs to come from this committee rather than from the workstream.

## Critical path and the cost of delay

Half the critical path required no decision from this committee and was never started.

![Critical path — two tracks, one of them never blocked](../../diagrams/critical-path-two-tracks.png)

critical path · two tracks, one of them never blocked

The left-hand track depends on stakeholder time and an instruction to proceed. The right-hand track depends on decisions. Both must complete before the build can begin.

**The eight weeks were avoidable.** Discovery documents the current state. What underwriters do today does not change according to which platform is selected, which jurisdiction applies, or what straight-through-processing target is set. The same holds for the business rules catalogue, which is an extract of how credit decisions are made now. Neither was blocked by DEC-01 to DEC-04. Both have been waiting on stakeholder availability and an instruction to begin. Eight weeks of critical path were spent waiting for decisions that only the right-hand track needed.

**B-3 was also never blocked.** The core banking failure-injection environment is built against the core banking platform that is in production today. It does not depend on which origination platform is selected. It has been raised as a blocker on five occasions since 16 October and has never been requested from the infrastructure function.

**From here, each week of deferral costs a week of delivery.** There is no later stage that can be compressed to absorb it. Build duration is a function of scope and team capacity, not of schedule pressure, and UAT duration is a function of the case count. Compressing either transfers risk into production rather than recovering time.

**The write-off also grows.** Section 3 identifies the exposed assets. The FRD and the detailed story set are being deepened against an unknown platform, so analysis effort spent there before DEC-03 has a materially higher chance of being discarded than reused.

Three items can be commissioned this week with no decision taken: the discovery workshops, the business rules catalogue, and the B-3 environment request. Commissioning them recovers 8 to 12 weeks of critical path in parallel with the decision process. Leaving them means those weeks are spent serially after DEC-03, and the Q2 2028 earliest date in Section 1 becomes Q3 2028.

## Risk register

None of the eleven risks below is currently owned, because no programme risk register has been maintained. Establishing ownership is itself one of the decisions in Section 8.

Scores are likelihood multiplied by impact, each on a one-to-five scale. The owners named are roles, not individuals, and are proposed rather than agreed.

| Ref  | Risk and consequence                                                                                                                                                        | Score          | Proposed owner                   | Response                                                                                                                                    |
|------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------|----------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|
| R-01 | DEC-03 remains unresolved for a further quarter. Nothing downstream can start, and the go-live date moves week for week.                                                    | **20** (4 x 5) | Programme Sponsor                | Not mitigable. Resolve at this meeting, or set a dated deadline with a default option that applies automatically if it passes.              |
| R-02 | Requirements fail at UAT because no requirement was ever validated against a documented current state. Rework lands at the most expensive point in the lifecycle.           | **16** (4 x 4) | Business Sponsor                 | Commission discovery now. Record the FRD as unvalidated in all reporting until it is rebased.                                               |
| R-03 | B-2 and B-3 arrive after UAT is due to start. UAT entry criteria cannot be met and the date slips at the last gate.                                                         | **16** (4 x 4) | Head of Infrastructure           | Raise the B-3 request this week; it needs no decision. Start B-2 as soon as a bureau provider is named.                                     |
| R-04 | The credit bureau integration fails late because the schemas were never checked against a provider contract.                                                                | **16** (4 x 4) | Head of Architecture             | Obtain the provider specification before any further test authoring. The provisional schemas are replaced wholesale, not amended.           |
| R-05 | Compliance declines to sign the requirement set because the applicable regime was never determined. Go-live is blocked at the final gate.                                   | **15** (3 x 5) | Chief Compliance Officer         | Resolve DEC-01. Until then, record the compliance requirements section as not drafted rather than outstanding.                              |
| R-06 | The programme's state is misrepresented externally: documentation volume is read as delivery progress, or the 580-point estimate is quoted as a cost or date basis.         | **15** (3 x 5) | Programme Sponsor                | No external date or cost derived from current documentation. Withdraw the sizing figure from any paper that quotes it.                      |
| R-07 | No rule-authoring capability exists at go-live, so the automated decisioning benefit cannot be realised and underwriters absorb the work manually.                          | **12** (4 x 3) | Head of Credit Operations        | Issue the A-02 recruitment brief now. It does not depend on DEC-03 and is 26 days overdue.                                                  |
| R-08 | Underwriters are unavailable for UAT because no backfill was planned. Testing is done by proxies who cannot sign acceptance.                                                | **12** (3 x 4) | Head of Underwriting             | Secure a written backfill commitment before UAT is scheduled, not when it starts.                                                           |
| R-09 | BRD v1.0 cites audit findings, discovery references and control identifiers that do not exist. An audit or regulatory review finds requirements with fabricated provenance. | **12** (3 x 4) | Lead Business Systems Analyst    | Reissue v1.0 with the unsupported citations removed or evidenced. Do this before any external review, and before the document is relied on. |
| R-10 | The training runway is compressed because it is the last dependency before go-live and the easiest to cut. Underwriters go live untrained.                                  | **12** (4 x 3) | Head of Learning and Development | Treat the 8 to 11 week runway as a fixed constraint on the go-live date, not a compressible tail.                                           |
| R-11 | No treatment exists for applications in flight at cutover. Customers mid-application are stranded between two systems.                                                      | **12** (3 x 4) | Programme Manager                | Commission a cutover design for in-flight applications as part of the future-state work, not as a late cutover activity.                    |

Two observations on the register as a whole.

**R-01 is not a risk that can be managed.** Every other response in the table is an action someone can take. R-01's is a decision only this committee can make. Treating it as a managed risk, with a mitigation and a review date, is the mechanism by which it has stayed open for eight weeks.

**R-09 is the only entry that is already true rather than prospective.** The citations in BRD v1.0 are unsupported today, in a document that carries a version number and reads as approved. It was raised on 1 October and has not been actioned. In a regulated lending programme, a requirements baseline with invented provenance is a finding waiting to be made, and it is cheaper to correct now than to explain later.

## Rollout approach and milestones

The recommended approach is a staged ramp with four hard gates, not a single cutover. The stage durations below are indicative and carry no dates, because DEC-03 and DEC-04 determine both the platform and the Phase 1 scope.

![Rollout — five stages, four gates](../../diagrams/rollout-five-stages-four-gates.png)

rollout · five stages, four gates

Each gate is a stop, not a checkpoint. A stage does not begin because the previous one ran out of calendar; it begins because the gate criteria were evidenced and signed.

**A single cutover should be rejected.** A loan origination platform makes credit decisions that bind the bank and affect customers' credit files. The failure modes that matter — a decisioning rule that diverges from policy, a duplicate credit search, a referral that should have been a decline — are invisible in test and only appear against real applications at volume. A single cutover discovers them with the whole book exposed.

**The parallel run is not free, and it has not been budgeted.** Stage 1 requires every pilot application to be decided twice, once in each system, and the two outcomes compared. That roughly doubles underwriter effort on the piloted volume for six weeks. There are three options: fund the backfill, cap pilot volume low enough to absorb the effort, or drop the parallel run and accept that decisioning is validated only by UAT. The third is a legitimate choice, but it should be made deliberately rather than discovered at Stage 1.

**The fallback has a cost nobody has scoped.** Retaining the legacy system as a fallback through Stages 2 and 3 means keeping it live, supported, and sufficiently in step with the new platform that work can be moved back to it. That is a parallel operating cost and a data-synchronisation obligation. If the answer is that there will be no fallback, Gate 2 and Gate 3 become materially more stringent and should be rewritten accordingly.

**Stage 4 is deliberately a decision, not a milestone.** Decommissioning the legacy platform ends the fallback and makes the migration irreversible. Plans that treat it as an automatic consequence of Stage 3 tend to execute it while defects are still being worked through.

One scope point for the record: the broker channel and all products outside the DEC-04 Phase 1 boundary are not in this rollout. If any part of the business is expecting them in the first release, that expectation is not reflected in any document the programme has produced.

## Conditions for proceeding

The programme has passed no stage gate, because no stage gates were ever defined. The four below are proposed for adoption at this meeting.

These are programme gates, distinct from the rollout gates in Section 6. Each opens the phase named in the second column, and each is failed if any criterion in the third column is unevidenced.

| Gate                          | Opens                                        | Criteria to be evidenced                                                                                                                                                                                                                                                      | Signed by                                                       |
|-------------------------------|----------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------|
| **G-A** Mobilisation          | Discovery, platform procurement, recruitment | DEC-01 to DEC-04 answered and minuted; programme budget confirmed to a sizing band; scrum master, product owner, QA lead, training lead and design authority named                                                                                                            | Programme Sponsor                                               |
| **G-B** Requirements baseline | Build                                        | Discovery executed against named participants; business rules catalogue complete and signed by Credit Risk; future-state design signed; compliance requirements drafted against the DEC-01 regime and signed; FRD rebased and re-estimated on the selected platform           | Business Sponsor, Chief Compliance Officer, Head of Credit Risk |
| **G-C** UAT entry             | User acceptance testing                      | B-2 and B-3 provisioned and stable; provisional bureau schemas replaced with the contracted specification and re-verified; system test complete with no open severity-one defect; all UAT cases written and traced to requirements; underwriter backfill committed in writing | Head of QA, Head of Underwriting                                |
| **G-D** Go-live readiness     | Stage 0 of the rollout                       | UAT exit criteria met and signed; training delivered to every named user; SOPs and system admin guide issued; support model live with a named rota; fallback position confirmed or formally waived                                                                            | Programme Sponsor, Head of Underwriting, Head of Operations     |

**A gate that cannot be failed is a status report.** For each gate, the consequence of failure should be agreed before it is first sat: the phase does not open, the date moves, and the gate is re-sat when the criterion is met. Agreeing that in advance is what prevents the gate from becoming a discussion about whether the criterion was really necessary.

**Conditional passes should not be available.** An action carried through a gate is an uncontrolled scope item that has left the plan and acquired no owner. Across a four-gate structure, two or three carried actions per gate is how a programme arrives at go-live with a dozen unclosed items and no record of who agreed to them.

**A waiver is different from a conditional pass, and should be allowed.** A named signatory may waive a specific criterion in writing, accepting the residual risk and recording it in the register in Section 5. The difference is that a waiver has a name against it and a risk entry behind it, where a carried action has neither.

On the current evidence, the programme would fail G-A today on all three criteria.

## Decisions required of the steering committee

Ten decisions are required, six of them at this meeting. Four have been outstanding since 1 October.

| Ref      | Decision required                                                                                                                                           | Decision owner                            | Required by    | Consequence if deferred                                                                                                                   |
|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------|----------------|-------------------------------------------------------------------------------------------------------------------------------------------|
| **D-01** | State whether a target go-live date exists, and if so what it is. No date has been given to the analysis workstream across twelve work packages.            | Programme Sponsor                         | This meeting   | Readiness cannot be reported against anything. If a date is held externally, it is currently unmanaged.                                   |
| **D-02** | **DEC-03** — platform position: configure a package, build custom, or hybrid.                                                                               | Programme Sponsor and CIO                 | This meeting   | Go-live moves one week per week deferred. The FRD and detailed story set continue to accrue write-off.                                    |
| **D-03** | **DEC-01** — regulatory jurisdiction and the applicable consumer-credit regime.                                                                             | Chief Compliance Officer                  | This meeting   | Compliance requirements cannot be drafted and G-B cannot be passed.                                                                       |
| **D-04** | **DEC-04** — the Phase 1 scope boundary, by product and channel.                                                                                            | Business Sponsor                          | This meeting   | Build scope stays indeterminate and the sizing band cannot be narrowed.                                                                   |
| **D-05** | **DEC-02** — the straight-through-processing target for Phase 1.                                                                                            | Head of Credit Risk                       | This meeting   | The size of the decisioning build is unknown, and it is the largest single variable in any estimate.                                      |
| **D-06** | Commission the three unblocked items immediately: discovery workshops, business rules catalogue, B-3 environment request. None requires any decision above. | Programme Sponsor                         | This meeting   | 8 to 12 weeks of critical path are spent serially after DEC-03 instead of in parallel with it. The Q2 2028 earliest date becomes Q3 2028. |
| **D-07** | Adopt the four-gate structure in Section 7 and assign the eleven risk owners in Section 5.                                                                  | Programme Sponsor                         | This meeting   | The risks remain unowned, as they have been since the programme began.                                                                    |
| **D-08** | Withdraw the 580-point sizing figure from any document that quotes it, and reissue BRD v1.0 with the unsupported citations removed or evidenced.            | Lead Business Systems Analyst             | Within 2 weeks | A requirements baseline with invented provenance stays in circulation, and a cost or date may be built on a figure with no basis.         |
| **D-09** | Name the delivery team: scrum master, product owner, QA lead, training lead, design authority. Close the overdue A-02 rule-authoring action.                | Programme Sponsor                         | Within 4 weeks | No one can be held to G-A, and A-02 passes 60 days overdue.                                                                               |
| **D-10** | Decide the Stage 1 parallel-run position: fund the backfill, cap pilot volume, or drop the parallel run and accept the residual risk.                       | Business Sponsor and Head of Underwriting | Before G-B     | Stage 1 is designed around an activity nobody has funded, and the gap is discovered when Stage 1 starts.                                  |

**If DEC-03 cannot be settled today, set a dated deadline with a default.** Name a date, name the option that applies automatically if the date passes without a decision, and minute both. A decision taken by default is worse than a decision taken deliberately, and considerably better than a ninth, tenth and eleventh week of deferral. The present arrangement — an open decision with a standing escalation and no deadline — has produced eight weeks of movement on the go-live date and nothing else.

**D-06 is the decision with the best return and the lowest cost.** It commits no capital, pre-empts no platform choice, and recovers up to three months of critical path. It has been available since 1 October and was not taken because the work it commissions was assumed to be blocked by decisions it does not in fact depend on.

This assessment is drawn from the programme's own deliverables and decision log as at 27 November 2026. No external benchmark has been applied. Where a figure is marked indicative, it is a planning band and not an estimate.
