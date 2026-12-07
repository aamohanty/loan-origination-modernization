# UAT Plan, Traceability & Scenario Test Cases — Loan Origination

Oct 23, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Read this first

### UAT is not system testing, and the request risks producing the wrong thing

"Comprehensive UAT test cases" for a platform this size reads as: write a test case for every requirement branch and hand them to the business to execute. That is not UAT. That is outsourcing system testing to people who have day jobs, and it fails in a predictable way — underwriters and loan ops staff do not have the hours, the defects found are ones that should have been caught weeks earlier at a fraction of the cost, and the business concludes that testing is something done to them rather than by them.

UAT answers one question: **can the business do its work with this system, and does it meet the obligations the business is held to?** It is scenario-based, uses real cases, and is executed by the people who will use the thing. Verifying that every validation message fires correctly is system testing, owned by the delivery team, and must be finished before UAT starts.

Section 2 draws the boundary. Getting it wrong is the single most common way a UAT phase in a banking programme consumes twice its budget and still misses the defects that matter.

### What this document contains

- The UAT plan: scope, levels, entry and exit criteria, organisation, environment, defect management, schedule
- The traceability model and how the matrix is generated rather than maintained
- The coverage arithmetic, so the test case count is defensible rather than guessed
- **Roughly 45 scenario test cases written out in full**, across five categories, in sections 9 to 13

### What it does not contain

The full case set. Section 8 does the arithmetic honestly: a complete UAT suite for phase 1 as scoped comes to somewhere around 280 to 340 cases. The 45 written out here are the structurally hard ones and the ones that carry the controls — they establish the pattern, and the rest are expansions of it.

Saying this up front rather than letting the section count imply completeness. If you want the remaining cases written out, that is several further passes and worth doing category by category.

### Two things that block this plan from being executable

**The business rules catalog does not exist.** Decision-table test cases — the largest single category in a lending UAT and the one where defects actually live — derive from the rules catalog, which discovery never produced. Section 10 shows the method and a sample; the volume cannot be written without the catalog.

**Two environment dependencies remain unresolved**, both flagged in the integration map and neither raised: a bureau test account that permits footprint verification, and a core banking environment that can fail on demand. Without the first, the soft-search cases cannot pass. Without the second, the entire integration failure category in section 12 is untestable. Both have lead times measured in weeks and UAT cannot start without them.

## 1. Scope and objectives

### Objectives

| ID | Objective | Evidence of success |
| --- | --- | --- |
| UAT-OBJ-01 | Confirm the business can originate, assess, decide and book loans end to end | Every business journey in section 9 completed by the role that will own it |
| UAT-OBJ-02 | Confirm credit policy is executed as Credit intends | Decision outcomes match Credit's expected results across the rule set |
| UAT-OBJ-03 | Confirm every must-survive control operates and produces evidence | Each control in BRD section 13 has a passing case and retained evidence |
| UAT-OBJ-04 | Confirm regulatory obligations are met with evidence | Each obligation tested; Compliance signs the result |
| UAT-OBJ-05 | Confirm the system behaves safely when integrations fail | Each failure mode in section 12 produces the defined state |
| UAT-OBJ-06 | Confirm operational workability at realistic volume | Operations confirms queues, allocation and throughput are workable |
| UAT-OBJ-07 | Establish business readiness to accept the system | Named business owners sign acceptance per domain |

UAT-OBJ-07 is the real purpose. The others are how you earn it.

### In scope

End-to-end business journeys across in-scope products and channels. Credit decision outcomes against Credit's own expectations. Delegated authority, exceptions and segregation of duties. Must-survive controls and regulatory obligations. Integration failure and degraded-mode behaviour as the business experiences it. Data migration of in-flight applications at cutover. Operational reporting and credit MI. Business continuity fallback.

### Out of scope — and where each belongs instead

| Out of UAT | Belongs to | Why |
| --- | --- | --- |
| Field-level validation messages | System test | Hundreds of cases, no business judgement involved |
| API contract conformance | System and integration test | Verified with the Postman collections |
| Code-level error handling | Unit and integration test | Not observable to a business user |
| Performance and load | Performance test | Measured, not judged |
| Penetration and security testing | Security test | Specialist discipline |
| Browser and device compatibility | System test | Matrix testing, no business input |
| Infrastructure failover | Technical DR test | Business observes the result, does not test it |

If any row above arrives in the UAT backlog, it means system testing did not finish. Treat it as an entry criteria failure (section 3) rather than absorbing it — absorbing it is how UAT doubles in length while the schedule stays fixed.

### The scope boundary that will be contested

Someone will argue that business users should check validation messages because "they know what the wording should be." Wording review is a separate, cheap activity: a Compliance and Operations read-through of the message catalogue, done once, outside UAT execution. It does not require anybody to drive an application into a validation failure sixty times.

### Dependencies on scope decisions still open

Phase 1 product and channel scope (DEC-04) and jurisdiction (DEC-01) are both still unresolved. The first determines how many journey variants exist; the second determines the entire regulatory category in section 13. Until DEC-01 is answered, section 13 is a structure rather than a test set.

## 2. Test levels and the boundary

&#91;embedded content: test levels · four levels, one entry gate\]

### Who owns what

| Level | Owner | Answers | Finishes before |
| --- | --- | --- | --- |
| Unit and component | Developers | Does the code do what it was built to do | Integration test |
| Integration and interface | Delivery team | Do the interfaces behave as contracted, including on failure | System test |
| System test | Test team | Does every specified behaviour work, including every branch and message | UAT |
| UAT | Business users | Can we do our work, and are our obligations met | Go-live decision |

### The boundary, stated plainly

UAT does not re-test what system test already covered. It tests what only a business user can judge: whether a credit decision is the one Credit would make, whether an underwriter can actually work a case, whether the evidence a control produces would satisfy an auditor, whether the operating rhythm holds at volume.

A business user cannot judge whether an error code maps correctly. They can judge whether a declined applicant has been treated fairly and told something meaningful.

### What to do when the boundary is breached

If UAT participants start finding basic functional defects — broken fields, missing validation, obvious errors on the main path — stop. That is not UAT discovering problems; that is system test having not finished. Continuing wastes scarce business time and produces a defect list that is mostly rework somebody else owes.

The response is to raise it as an entry-criteria failure, return the build, and restart UAT when the gate is genuinely met. This is uncomfortable and it is correct. The alternative — pushing through — reliably costs more business time than the delay would have.

### Business-led does not mean business-alone

Participants need a test lead running the sessions, a BA on hand to interpret expected results, and a developer available for triage. A business user handed a test script and left alone will mark things passed because the system did something, not because it did the right thing.

## 3. Entry and exit criteria

### Entry criteria

All must hold before day one. Each is binary, and each has a named verifier so "mostly ready" cannot pass.

- [ ] System test complete, with its exit criteria formally met — **Test lead**
- [ ] No open severity 1 or 2 defects from system test — **Test lead**
- [ ] All in-scope FRs built and system-tested, or explicitly descoped with a recorded decision — **BA lead**
- [ ] UAT environment stable, with a build that will not change mid-cycle except by controlled release — **Release manager**
- [ ] Bureau test account provisioned, permitting footprint verification — **Architecture** *(outstanding)*
- [ ] Core banking test environment with failure injection available — **Architecture** *(outstanding)*
- [ ] All other external sandboxes available and responding — **Architecture**
- [ ] Masked production-like test data loaded, covering the cases in section 5 — **Data lead**
- [ ] Test accounts created for every role, including the conflicting combinations needed for negative cases — **Security**
- [ ] Business rules configured in the UAT environment and confirmed by Credit as the set under test — **Credit policy**
- [ ] Test cases written, reviewed and traced — **BA lead**
- [ ] Participants named, briefed and their time formally released — **Sponsor**
- [ ] Defect process agreed, with triage times and a named triage chair — **Test lead**

The two marked outstanding have been flagged since the integration map and have not been raised. They have lead times measured in weeks. If they are not started now, they will set the UAT start date regardless of what the plan says.

### Exit criteria

- [ ] 100% of planned cases executed
- [ ] 100% of control and regulatory cases passed — **no exceptions, no deferrals**
- [ ] 100% of severity 1 and 2 defects closed and retested
- [ ] Severity 3 defects either closed or accepted with a named owner and a fix commitment
- [ ] Every business journey in section 9 completed by the role that will own it
- [ ] Credit confirms decision outcomes match policy intent across the tested rule set
- [ ] Compliance signs the regulatory results
- [ ] Risk signs the control results
- [ ] Operations confirms operational workability at realistic volume
- [ ] Data migration of in-flight applications validated
- [ ] Business continuity fallback exercised at least once
- [ ] Traceability report clean: no untested requirement, no untested control
- [ ] Named business owners sign acceptance per domain

### The exit criterion that will be challenged

"100% of control and regulatory cases passed" has no tolerance, and under schedule pressure someone will propose going live with one failing and a remediation plan. The answer is that a control that does not work is a control that does not exist, and the date it is discovered not to work is the date the bank is on notice. Compliance and Risk hold a veto here by design (BRD section 5); this is what the veto is for.

Everything else is negotiable with a recorded decision. This is not.

## 4. Organisation and participants

### Roles

| Role | Responsibility | Who |
| --- | --- | --- |
| UAT lead | Runs the phase, owns the schedule and the daily rhythm | Test lead |
| Business test coordinator | Schedules participants, chases execution, owns the burndown | Operations |
| Test analyst / BA | Interprets expected results, triages whether a finding is a defect | BA team |
| Domain owners | Accept their domain; resolve expected-result disputes | Per BRD section 5 |
| Defect triage chair | Assigns severity, routes, decides fix-or-accept | UAT lead with the delivery lead |
| Technical support | Environment, data refresh, build deployment | Delivery team |
| Developer on call | Same-day triage on blocking defects | Delivery team |

### Participants and the time this actually costs

This is the number most likely to be under-stated at planning and then to become the constraint in week two.

| Participant | Tests | Days needed | Notes |
| --- | --- | --- | --- |
| Underwriters (3, mixed seniority) | Assessment, referral, authority, exceptions | 10 each | Must include at least one with exception-approval authority |
| Credit policy manager | Decision outcomes, rule configuration, simulation | 8 | The scarcest and most important participant |
| Loan operations processors (3) | Documents, conditions, fulfilment, disbursement | 10 each | The heaviest volume of cases |
| Financial crime analyst | Screening adjudication, suppression | 4 |  |
| Relationship managers / branch (2) | Assisted intake, status, customer journey | 5 each |  |
| Digital product owner | Self-serve journeys, drop-off, resumption | 5 |  |
| Compliance officer | Regulatory obligations, disclosures, evidence | 6 | Veto holder; schedule early, not at the end |
| Risk / control owner | Control evidence, segregation, audit trail | 5 | Veto holder |
| Operations manager | Reporting, queues, allocation, volume workability | 5 |  |
| Finance | Pricing, fees, reconciliation breaks | 3 |  |

Roughly **95 to 110 person-days of business time.** Get that number in front of the sponsor before the plan is approved, with names against it and the time formally released. A plan that assumes people will fit UAT around their day job produces a four-week phase that takes nine.

### The two participants who decide whether this works

**The credit policy manager.** Only they can say whether a decision outcome is the one Credit intends. Without them, decisioning cases get marked passed because the system produced *an* outcome. Eight days is the floor, and they will be the hardest person to release.

**A senior underwriter with real exception authority.** Authority and exception cases cannot be tested by someone without the authority, and test accounts with simulated authority do not reproduce the behaviour of the real role model.

### Briefing

Half a day before execution starts: what UAT is and is not, how to record a result, how to raise a defect, what "passed" means, and explicitly — that marking something passed because the system did something is the failure mode to avoid. Run it as a live walkthrough of three real cases, not a slide deck.

## 5. Environment, data, and dependencies

### Environment

A dedicated UAT environment, stable for the duration, with a frozen build changed only by controlled release. Shared environments where another workstream deploys mid-cycle produce a defect log full of things that cannot be reproduced, and every hour spent on those is an hour of scarce business time.

| Component | Requirement | Status |
| --- | --- | --- |
| Origination platform | Dedicated instance, frozen build | \[TBC\] |
| Decision service | With the rule set Credit confirms is under test | Blocked on the rules catalog |
| Credit bureau | **Test account with footprint verification** | **Outstanding** |
| Screening | Sandbox with seeded match data, including a known true match and a known false positive | \[TBC\] |
| Identity and fraud | Sandbox | \[TBC\] |
| Core banking | **Instance with failure injection** | **Outstanding** |
| Payments | Sandbox, including rejection simulation | \[TBC\] |
| Document services | Full capture, generation and storage | \[TBC\] |
| E-signature | Sandbox with real signing flow | \[TBC\] |
| Communications | Sandbox with delivery evidence | \[TBC\] |
| Reporting and MI | Populated with executed test volume | \[TBC\] |

The two outstanding rows have been flagged twice before and not raised. The bureau account is what makes the soft-search cases provable; the core banking failure injection is what makes section 12 testable at all. Both have multi-week lead times.

### Test data

Masked production-like, preserving referential integrity and the statistical shape of the real population. A masked set where every applicant has an identical credit profile tests the plumbing and none of the decisioning.

| Data case | Needed for |
| --- | --- |
| Clean approvable applicant | Happy path, STP journey |
| Applicant just above and just below each decision threshold | Boundary cases |
| Thin file, no bureau history | Sufficiency and referral |
| Bureau dispute or freeze flag | Flag handling |
| Self-employed with variable income | Income treatment and haircuts |
| Multiple income sources | Affordability aggregation |
| Applicant with heavy existing commitments | Affordability decline |
| Two parties, one failing verification | Party-level gating |
| Guarantor structure | Multi-party assessment |
| Known sanctions true match | Screening adjudication |
| Known false positive | Suppression and expiry |
| Near-duplicate identities | Dedupe thresholds |
| Existing customer with stale master data | Pre-fill and amendment |
| Applicant whose status changes mid-application | Pre-disbursement re-screening |
| Staff or related party | Conflict blocking |
| In-flight applications at every state | Migration at cutover |

### Data refresh

Agree the refresh policy before execution. Tests consume data: once an applicant has been declined, they cannot be used for a decline case again without reset. Either provision enough distinct applicants to run the full cycle without reset, or agree a refresh window and schedule around it. Discovering this in week one costs days.

### Dependencies that block the start

| Dependency | Owner | Lead time | Status |
| --- | --- | --- | --- |
| Business rules catalog, so decision cases can be derived | Credit policy | Weeks | Does not exist |
| Bureau test account | Architecture | Weeks | Not raised |
| Core banking failure-injection environment | Architecture | Weeks | Not raised |
| Masked test data covering the table above | Data lead | Weeks | Not started |
| Role accounts including conflicting combinations | Security | Days | Not started |
| Jurisdiction decision (DEC-01) | Compliance | — | Escalated since Oct 1 |

The first row is the serious one. Without the rules catalog, section 10's cases cannot be written at volume, and section 10 is where lending defects actually live.

## 6. Test design method

Cases derive from four sources, each with its own rule. Derivation is mechanical, which is what makes the coverage count in section 8 defensible rather than a guess.

| Source | Derivation rule | Produces |
| --- | --- | --- |
| Business journeys | One case per journey variant, per owning role | The spine: can the business work |
| Business rules catalog | Per rule: true, false, each boundary, each override path, each stated exception | The volume, and where defects live |
| Controls and obligations | One case per control, traced from the control not the requirement | The non-negotiable set |
| Failure modes | One case per failure mode in the FRD exceptions fields | Degraded behaviour |

### Why controls trace from the control, not the requirement

A control traced only through its requirement disappears if that requirement is descoped. Tracing `CTL-### → UAT-###` directly means the control's test survives any requirement change, and the traceability report can answer "is every control tested" without walking the requirement tree.

### Case format

```
UAT-[CAT]-[NNN] — [Title]

Traces to:   US-###, FR-###, BR-###, CTL-###
Executed by: [role, not "tester"]
Priority:    P1 / P2 / P3
Data:        [which test data case]
Depends on:  [prior case, where state carries over]

Precondition:
Steps:
Expected result:   [observable, specific, including what must NOT happen]
Evidence to retain: [what proves it, for control cases]
```

**Executed by** is a real field, not decoration. An authority case executed by someone without the authority proves nothing.

**Expected result** must be falsifiable by someone who did not write the case. "The application is processed correctly" is not a result. And it must state what should *not* happen — no bureau enquiry, no second footprint, no funds released — because the absent action is frequently the whole point.

**Evidence to retain** applies to control cases. A control case that passes but leaves nothing behind has not demonstrated the control; it has demonstrated the behaviour. Compliance signs evidence, not screenshots of success messages.

### Priority

| Priority | Meaning | Must pass to exit |
| --- | --- | --- |
| P1 | Controls, regulatory obligations, authority, money movement | Yes, 100% |
| P2 | Core business journeys, decisioning outcomes | Yes |
| P3 | Variants, convenience features, edge cases | No; failures may be accepted with an owner |

If more than roughly half the cases are P1, the prioritisation has not been done. Controls and regulatory obligations are genuinely P1 and there are more of them than people expect — but a journey variant is not.

### Who writes the expected results

The BA drafts; the domain owner confirms. For decisioning cases the credit policy manager states the expected outcome **before** execution, not after. An expected result written after seeing what the system did is not a test, and this is a real and common failure: a decisioning case where the expected result was back-filled from the actual proves only that the system is self-consistent.

## 7. Traceability matrix

```mermaid
flowchart LR
  G[Gap<br/>GAP-###] --> B[Business req<br/>BR-###]
  B --> F[Functional req<br/>FR-###]
  F --> S[Story<br/>US-###]
  S --> T[Test case<br/>UAT-###]
  C[Control<br/>CTL-###] --> T
  R[Business rule<br/>BR-rule-###] --> T
  O[Obligation<br/>REG-###] --> C
```

Three edges reach the test case. Requirements reach it through stories; controls and rules reach it directly. That is deliberate — a control must be proven whether or not a requirement survived, and a rule generates its own cases independent of which story delivered it.

### The matrix is generated, not maintained

A hand-maintained traceability matrix is accurate on the day it is written and wrong within a fortnight, at which point everyone stops trusting it and keeps updating it anyway.

With IDs on every artifact and link types used consistently in Jira, the matrix is a report. The deliverable from this phase is therefore the **link structure and the report definitions**, not a spreadsheet.

| Report | Question | Clean result |
| --- | --- | --- |
| Requirement coverage | Does every in-scope BR have at least one passing case? | No gaps |
| Control coverage | Does every must-survive control have a passing case with evidence? | **No gaps, no exceptions** |
| Obligation coverage | Does every regulatory obligation have a passing case? | No gaps |
| Rule coverage | Does every business rule have true, false and boundary cases? | No gaps |
| Orphan cases | Any case tracing to nothing? | Zero |
| Orphan requirements | Any requirement with no case? | Zero |
| Failure-mode coverage | Does every FRD exception have a case? | No gaps |
| Execution status | Planned, executed, passed, failed, blocked, by category | Live |

### Jira link types

| From | Link | To |
| --- | --- | --- |
| Story | `is verified by` | Test case |
| Control | `is verified by` | Test case |
| Business rule | `is verified by` | Test case |
| Test case | `derives from` | FR |
| Defect | `is caused by` | Story or FR |
| Defect | `blocks` | Test case |

Consistency matters more than the particular verbs. Two link types meaning the same thing makes every report wrong in a way that is hard to spot.

### Run the reports before execution starts

The orphan reports and the coverage reports should be clean on the day UAT begins. Running them for the first time at the end turns "we found an untested control" into a go-live blocker discovered in the final week.

### A caution on this phase's traceability

The chain above assumes the upstream artifacts exist with stable IDs. In this programme the gap register, validated as-is and rules catalog do not. The traceability chain from `UAT-### → US-### → FR-### → BR-###` is intact and can be built today; the chain back to `GAP-###` cannot, because there are no gaps recorded. That means coverage can be proven against the requirements, but not that the requirements addressed the problems the business actually has. Worth stating plainly in the UAT closure report rather than letting a clean matrix imply more assurance than it carries.

## 8. Coverage model and case count

### The arithmetic

| Category | Derivation | Count | Written out here |
| --- | --- | --- | --- |
| End-to-end journeys | Journey variants × owning roles | 18–24 | 10 |
| Decisioning and rules | Rules × (true, false, boundaries, overrides) | **120–160** | 9, as method samples |
| Authority and exceptions | Authority dimensions, exception types, SoD pairs | 35–45 | 10 |
| Integration and degraded mode | FRD exception entries | 40–50 | 8 |
| Controls and obligations | One per control, one per obligation | 45–60 | 8 |
| Migration and cutover | In-flight states × outcomes | 12–18 | — |
| Reporting and MI | Report × audience | 8–12 | — |
| **Total** |  | **280–340** | **45** |

The decisioning row dominates and carries the widest uncertainty, because it is a direct function of the rules catalog, which does not exist. At roughly four cases per rule, 30 to 40 significant rules gives the range shown. If the real catalog runs to 80 rules — not unusual for a multi-product lender — that row doubles and the total approaches 500.

**This is the number to quote when asked how long UAT takes.** At 6 to 10 cases per participant-day depending on category, 300 cases is roughly 40 to 50 execution days of effort, which across the participant pool in section 4 is a four-to-five week execution window plus retest. Quote it as a range with the rules-catalog caveat attached.

### Coverage priority when time runs short

In this order, and the order is not negotiable:

1. Controls and regulatory obligations
2. Authority, segregation of duties, and anything that moves money
3. Decisioning outcomes against policy intent
4. Exception paths
5. Core business journeys
6. Journey variants and convenience features

Most UAT plans invert this, start with the happy path because it is easy to schedule, and run out of time before reaching exceptions — which is precisely where production defects come from. Sequence the hard categories first while there is still budget to fix what they find.

### What "comprehensive" should mean here

Not every branch of every requirement. That is system testing's job and it should already be done. Comprehensive UAT means:

- Every control and obligation proven with evidence
- Every business journey walked by its owning role
- Every decision rule confirmed against Credit's stated intent
- Every failure mode producing its defined state
- Every authority and segregation boundary enforced

That set is finite, defensible, and achievable in the window. A set that also re-verifies every validation message is neither, and chasing it is how UAT overruns while leaving the categories above half-tested.

## 9. Scenario cases — end-to-end business journeys

| ID | Journey | Executed by | Priority |
| --- | --- | --- | --- |
| UAT-JRN-001 | Straight-through approval, digital, new customer | Digital product owner | P2 |
| UAT-JRN-002 | Straight-through approval, existing customer with pre-fill | Relationship manager | P2 |
| UAT-JRN-003 | Referred application decided by an underwriter | Underwriter | P2 |
| UAT-JRN-004 | Auto-decline with reason and notification | Compliance officer | P1 |
| UAT-JRN-005 | Joint application, both parties sign | Loan ops processor | P2 |
| UAT-JRN-006 | Application abandoned, then resumed days later | Digital product owner | P3 |
| UAT-JRN-007 | Applicant amends the amount after offer | Underwriter | P2 |
| UAT-JRN-008 | Approval with conditions, through to disbursement | Loan ops processor | P2 |
| UAT-JRN-009 | Applicant withdraws after signing | Loan ops processor | P3 |
| UAT-JRN-010 | Broker-submitted application through to booking | Broker channel manager | P2 |

### UAT-JRN-001 — Straight-through approval, digital, new customer

**Traces to** US-CAP-001, US-ACQ-001, US-DEC-001, US-DSB-003 · **By** Digital product owner · **P2** · **Data** Clean approvable applicant

**Precondition.** No existing customer record. All provider sandboxes responding normally.

**Steps.** Start an application in the digital channel. Complete capture. Give consents. Submit. Follow through to offer, acceptance and disbursement.

**Expected result.** The application is created, assessed and approved without any human touch. External data is acquired concurrently and total acquisition time approximates the slowest provider rather than their sum. The decision carries reason codes. An offer is generated and delivered with evidence. The applicant signs. The loan books into core banking with no re-keying and reconciles clean. The applicant can see accurate status at every point. **No case appears in any underwriting queue at any stage.**

**Evidence.** End-to-end elapsed time; the decision record with rule and model versions; the reconciliation result.

### UAT-JRN-003 — Referred application decided by an underwriter

**Traces to** US-UWR-001, US-UWR-003, US-UWR-004 · **By** Underwriter · **P2**

**Precondition.** An applicant whose profile triggers a referral rather than an auto-decision.

**Steps.** Submit. Observe the referral. As the underwriter, take the case from the queue, reach a decision, record it.

**Expected result.** The case carries a structured referral reason. It is offered only to underwriters with sufficient authority and matching skill. On opening, the decision output, all reason codes, the driving data, the acquired external data with timestamps, the documents, the applicable policy text, and prior applications by the same party are all present. The decision requires a structured reason code and a rationale. **The underwriter reaches a decision without navigating outside the case — count the external lookups; the expected count is zero.**

**Evidence.** The external-lookup count, recorded by the observer.

### UAT-JRN-004 — Auto-decline with reason and notification

**Traces to** US-DEC-002, US-CAP-004, BR-CTL-006 · **By** Compliance officer · **P1**

**Precondition.** An applicant failing a knockout rule. Jurisdiction confirmed so the notification obligation is known. *(Blocked on DEC-01.)*

**Steps.** Submit. Observe the decline. Inspect the notification issued and its timing.

**Expected result.** The decline carries machine-readable reason codes. The notification content derives from those codes with no manual authoring. The notification is issued within the prescribed window, and the timing is measured from the prescribed trigger. The applicant-facing wording is the approved wording for that reason code. The decline is recorded against the applicant. **If the knockout fired before data acquisition, no hard bureau enquiry was made — verify against the bureau test account.**

**Evidence.** The notification as issued, with its timestamp; the bureau file showing no footprint.

### UAT-JRN-007 — Applicant amends the amount after offer

**Traces to** US-OFR-006, US-DEC-004 · **By** Underwriter · **P2**

**Precondition.** An application with a live, unexpired, unaccepted offer.

**Steps.** As the applicant, request a reduced amount. Observe what follows.

**Expected result.** An amendment is created. The outstanding offer is invalidated and retained as superseded, not deleted. Re-decisioning executes automatically. On a favourable outcome a new offer is generated with a new validity period. **No re-application and no manual re-keying by anyone.** Both decisions remain in history with their rule versions.

### UAT-JRN-008 — Approval with conditions through to disbursement

**Traces to** US-OFR-007, US-OFR-009, US-DSB-001 · **By** Loan ops processor · **P2**

**Precondition.** An approval carrying at least three conditions, of which two are applicant-owned.

**Steps.** Work the conditions to satisfaction. Attempt disbursement with one outstanding. Satisfy it. Disburse.

**Expected result.** Each condition is an individual item with owner, evidence requirement, due date and status. Applicant-owned conditions are visible to the applicant with specific descriptions, not a generic pending indicator. A condition is satisfied only when the designated verifying role confirms the evidence. **Disbursement with one condition outstanding is blocked, and the specific condition is named.** Once all are satisfied, disbursement proceeds.

**Evidence.** The blocked-disbursement attempt and its message.

## 10. Scenario cases — decisioning and rules

**This category cannot be written at volume without the business rules catalog.** The cases below show the method and cover the rule-mechanics that exist independently of any specific rule. The 120 to 160 cases in section 8's arithmetic are mechanical derivations once the catalog exists — four per rule, as set out below.

### Derivation per rule

For each rule in the catalog: condition met; condition not met; boundary at the threshold; boundary one unit either side; each override path; each stated exception. A rule with a single numeric threshold gives four cases. A rule with three conditions and an override gives eight or more.

| ID | Case | Executed by | Priority |
| --- | --- | --- | --- |
| UAT-DEC-001 | Decision record carries rule and model version | Compliance officer | P1 |
| UAT-DEC-002 | Decision reconstruction reproduces the original outcome | Compliance officer | P1 |
| UAT-DEC-003 | Rule change takes effect without a release | Credit policy manager | P2 |
| UAT-DEC-004 | Rule author cannot approve their own change | Credit policy manager | P1 |
| UAT-DEC-005 | Activation blocked without simulation | Credit policy manager | P2 |
| UAT-DEC-006 | Threshold boundary, each side | Credit policy manager | P2 |
| UAT-DEC-007 | Affordability calculation reproducible from retained inputs | Credit policy manager | P2 |
| UAT-DEC-008 | Decision service unavailable — no outcome assumed | Underwriter | P1 |
| UAT-DEC-009 | Material change triggers automatic re-decision | Underwriter | P2 |

### UAT-DEC-002 — Decision reconstruction

**Traces to** US-CTL-002, BR-CTL-002, CTL-AUD-02 · **By** Compliance officer · **P1**

**Precondition.** An application decided under rule set version N. The rule set then promoted to N+1 with a change that would alter this application's outcome.

**Steps.** Retrieve the original decision. Reconstruct it. Compare.

**Expected result.** The original decision is retrievable with its inputs, rule set version, model version and outcome. Re-executing the retained inputs against version N reproduces the identical outcome. **The reconstruction uses the retained bureau payload, not a fresh retrieval** — confirm by checking that no new bureau enquiry is generated during reconstruction. The explanation shown reflects version N's logic, not version N+1's.

**Evidence.** The reconstruction output alongside the original decision record; the bureau enquiry log showing no new call.

**Note.** This is the case that proves the control rather than the feature. A system that stores a decision but reconstructs it against current rules passes a naive test and fails this one.

### UAT-DEC-004 — Separation of duties on rule approval

**Traces to** US-RUL-002, CTL-GOV-02 · **By** Credit policy manager · **P1**

**Steps.** As an authorised author, submit a rule change. Attempt to approve it as the same user. Then have a second authorised user approve it. Finally, attempt to assign both the author and approver roles to one user.

**Expected result.** Self-approval is rejected and the attempt logged. Approval by a second authorised user succeeds, and both identities are retained on the change record. **Assigning both roles to one user is blocked as a role conflict.**

**Evidence.** The rejected self-approval in the audit log; the blocked role assignment.

**Note.** The third assertion is the one that matters. Enforcing separation at the transaction level while permitting the conflicting roles to be held together leaves the control depending on nobody noticing.

### UAT-DEC-006 — Threshold boundary

**Traces to** the rule under test · **By** Credit policy manager · **P2**

**Precondition.** A rule with a numeric threshold T. Credit states the expected outcome at T−1, T and T+1 **before execution**.

**Steps.** Submit three applications differing only in the value under test.

**Expected result.** Each outcome matches Credit's pre-stated expectation. The boundary behaves as policy intends — specifically, whether T itself passes or fails is confirmed against the policy wording, not inferred from the system.

**Note.** Inclusive-versus-exclusive boundary defects are among the most common in rule engines and among the least visible. Credit must state the expectation first; a result back-filled from observed behaviour proves only self-consistency.

### UAT-DEC-008 — Decision service unavailable

**Traces to** US-DEC-001, FR-DEC-001 · **By** Underwriter · **P1**

**Precondition.** Decision service made unavailable in the UAT environment.

**Steps.** Submit an application that would reach decisioning.

**Expected result.** The application holds and retries per policy. **No outcome is assumed, defaulted or inferred — the application is neither approved nor declined.** When the service returns, decisioning completes normally. The hold and the retries are visible to operations.

**Note.** A decision service failing open to approve under load is a real failure mode with real consequences. This case exists to prove it cannot happen, and should stay in the regression pack permanently.

## 11. Scenario cases — authority, exceptions, segregation

Every case here is P1. They cover the boundaries that stop one person doing something they should not be able to do, and a failure in any of them is a go-live blocker.

| ID | Case | Executed by |
| --- | --- | --- |
| UAT-AUT-001 | Approval above authority is prevented | Underwriter |
| UAT-AUT-002 | Authority limited by risk grade, not only amount | Underwriter |
| UAT-AUT-003 | Highest required authority governs multiple exceptions | Senior underwriter |
| UAT-AUT-004 | Authority evaluated at approval, not at assignment | Underwriter |
| UAT-AUT-005 | Temporary delegation expires automatically | Underwriting manager |
| UAT-AUT-006 | Delegation cannot exceed the grantor's own authority | Underwriting manager |
| UAT-AUT-007 | Dual approval — first approver cannot be second | Senior underwriter |
| UAT-AUT-008 | Related-party approval blocked | Underwriter |
| UAT-AUT-009 | Exception cannot be raised as free text | Senior underwriter |
| UAT-AUT-010 | Credit approver cannot authorise release of funds | Disbursement authoriser |

### UAT-AUT-004 — Authority evaluated at approval, not at assignment

**Traces to** US-UWR-005, US-UWR-006, CTL-AUT-01 · **By** Underwriter · **P1**

**Precondition.** An underwriter holding a temporary delegation that expires today. A case within the delegated authority but outside their substantive authority, assigned to them before expiry.

**Steps.** Allow the delegation to expire with the case still assigned. Attempt approval.

**Expected result.** The approval is prevented. Authority is evaluated against **current** effective authority at the moment of approval, not against what was held at assignment. The case re-routes to a qualifying authority. The attempt is recorded.

**Evidence.** The audit entry showing the authority evaluation and its rejection.

**Note.** Evaluating at assignment is a common implementation shortcut and produces approvals by users who no longer hold the authority. It passes every naive test.

### UAT-AUT-007 — Dual approval independence

**Traces to** US-UWR-007, CTL-AUT-03 · **By** Senior underwriter · **P1**

**Steps.** Take a case meeting the dual-approval criteria. Approve as the first approver. Attempt to provide the second approval as the same user. Then have a second qualified user approve. Finally, search the configuration for any setting that would permit one user to satisfy both roles.

**Expected result.** The case routes for second approval and is not yet approved after the first. The first approver's attempt at second approval is rejected and logged. The second approver sees the first decision and its rationale. **No configuration exists under which one user can satisfy both roles** — including under an availability or emergency setting.

**Evidence.** The rejected attempt; a written confirmation from the configuration review.

### UAT-AUT-009 — Exception cannot be raised as free text

**Traces to** US-EXC-001, CTL-CRD-02 · **By** Senior underwriter · **P1**

**Steps.** Raise an exception. Attempt to submit without selecting a type. Attempt to record a reason not on the controlled list. Submit a valid exception. Then attempt to commit the credit decision while the exception is undecided.

**Expected result.** Type selection from the controlled list is mandatory. A reason outside the list cannot be recorded. Quantum and rationale are mandatory. The exception is stored as structured fields. **The credit decision is blocked while any attached exception is undecided.**

**Evidence.** The stored exception record showing structured fields, not a text blob.

**Note.** The downstream consequence is US-EXC-003 — exception-approved loans must be identifiable by type a year later for arrears comparison. If this case passes with free text anywhere, that analysis becomes impossible and nobody discovers it until they try.

### UAT-AUT-010 — Credit approver cannot release funds

**Traces to** US-DSB-002, CTL-SOD-01 · **By** Disbursement authoriser · **P1**

**Precondition.** A user holding both credit approval and disbursement authority, if the role model permits it — which is itself part of the test.

**Steps.** Approve an application as user A. As user A, attempt to authorise release of funds on that same application. Attempt to assign both roles to one user. Then remove all eligible disbursement authorisers and request release.

**Expected result.** User A's release authorisation is rejected and logged with both role identities. Assigning both roles to one user is blocked as a conflict. **With no eligible authoriser available, the request queues and escalates — it does not fall back to the credit approver.**

**Evidence.** The rejected authorisation; the blocked role assignment; the escalation record.

**Note.** The last assertion is where this control is usually lost — not at build, but through an availability workaround added months later. Keep this case in the permanent regression pack.

## 12. Scenario cases — integration failure and degraded mode

**This entire category is blocked on the core banking failure-injection environment.** Without it, the booking cases cannot be executed at all, and testing them with mocks proves nothing about the real platform's behaviour.

| ID | Case | Executed by | Blocked |
| --- | --- | --- | --- |
| UAT-INT-001 | Bureau unavailable — lending continues on sufficient data | Credit policy manager |  |
| UAT-INT-002 | Bureau unavailable, insufficient — referred with missing data named | Underwriter |  |
| UAT-INT-003 | Ambiguous bureau timeout — no second footprint | Compliance officer | Bureau account |
| UAT-INT-004 | Screening unavailable — no bypass | Financial crime analyst |  |
| UAT-INT-005 | Core banking unavailable — queued, no funds released | Loan ops processor | **Core banking env** |
| UAT-INT-006 | Core banking rejects — resolution queue, no funds | Loan ops processor | **Core banking env** |
| UAT-INT-007 | Booking timeout, outcome unknown — query before retry | Loan ops processor | **Core banking env** |
| UAT-INT-008 | Payment rejected — booked-not-funded state | Loan ops processor |  |

### UAT-INT-001 — Bureau unavailable, lending continues

**Traces to** US-ACQ-003, CTL-RES-01 · **By** Credit policy manager · **P1**

**Precondition.** Bureau sandbox made unresponsive for a sustained period — not a single mocked timeout, a genuine outage lasting at least an hour of test time.

**Steps.** Submit a batch of applications throughout the outage, including some decidable on alternative data and some not.

**Expected result.** Applications decidable on available data are decided, and the decision record states which data was substituted. Applications not decidable are referred with reason codes naming the specific missing data. **No application is held in an undefined state, and no application fails with an error.** When the bureau returns, processing resumes normally.

**Evidence.** The decision records showing substitution; the referral reason codes.

**Note.** This is the case that proves the platform's availability is not the product of every provider's availability. Run it against a genuinely unresponsive sandbox — mocked timeouts do not reproduce partial responses, slow degradation or connection-pool exhaustion, which is where this design actually fails.

### UAT-INT-003 — Ambiguous bureau timeout

**Traces to** INT-DEC-03 (contingent), US-ACQ-002 · **By** Compliance officer · **P1** · **Blocked on the bureau test account**

**Precondition.** A hard search that reaches the bureau and is processed, but whose response does not reach orchestration before timeout.

**Steps.** Trigger the condition. Observe the recovery. Then inspect the applicant's bureau file.

**Expected result.** Orchestration queries by the composite client reference rather than retrying blindly. On `COMPLETED`, the existing result is recovered and processing continues. On an inconclusive query, the application is referred rather than resubmitted. **Exactly one hard-search footprint exists on the applicant's file** — verify directly, not by inference from logs.

**Evidence.** The applicant's bureau file showing a single enquiry.

**Note.** The footprint verification is the whole point and cannot be done against a mock. If INT-DEC-03 comes back negative — the bureau offers no query-by-reference — this case changes to confirming that no retry occurs and the application is referred.

### UAT-INT-004 — Screening unavailable, no bypass

**Traces to** US-VER-001, CTL-AML-01 · **By** Financial crime analyst · **P1**

**Steps.** Make the screening sandbox unavailable. Submit applications. Attempt to progress one to disbursement by every route available in the interface.

**Expected result.** Applications hold at the screening gate. **No route exists to progress past it, at any authority level, under any override.** Pre-disbursement re-screening likewise blocks release. When screening returns, held applications resume.

**Evidence.** Written confirmation of each route attempted and blocked.

**Note.** This is the one exception to graceful degradation in the whole design. Everything else proceeds on partial data; a sanctions check cannot be skipped because a provider is slow. The test is to try hard to bypass it and fail.

### UAT-INT-007 — Booking timeout, outcome unknown

**Traces to** US-DSB-004, SPIKE-01 · **By** Loan ops processor · **P1** · **Blocked**

**Precondition.** Core banking environment configured to accept a booking but withhold the response until after orchestration's timeout.

**Steps.** Trigger the condition. Observe recovery.

**Expected result.** Orchestration queries by idempotency key before any retry. The loan is booked exactly once. **No duplicate loan exists in core banking.** If the query is inconclusive, the case routes to the resolution queue and no funds are released.

**Evidence.** The core banking record count for that origination reference — expected: one.

**Note.** SPIKE-01 has not run, so whether the platform supports the query this case assumes is unknown. If it does not, the design moves to reconciliation-first and this case is rewritten. Do not schedule it until the spike reports.

## 13. Scenario cases — controls and regulatory obligations

All P1. All must pass to exit, with no deferral. Compliance and Risk sign these results, and they hold a veto.

**The regulatory subset cannot be finalised until DEC-01 is answered.** The control cases below hold regardless of jurisdiction; the obligation cases need the applicable instruments named before their expected results can be written.

| ID | Case | Signed by |
| --- | --- | --- |
| UAT-CTL-001 | Audit trail immutable, including to administrators | Internal audit |
| UAT-CTL-002 | Unaudited action cannot complete | Risk |
| UAT-CTL-003 | Administrator cannot act on an application | Risk |
| UAT-CTL-004 | PII masking holds in reports as well as the application | Privacy officer |
| UAT-CTL-005 | Override captured with reason and authority | Credit |
| UAT-CTL-006 | Pre-disbursement re-screening blocks on a new hit | Financial crime |
| UAT-CTL-007 | Screening status not inferable by the applicant | Compliance |
| UAT-CTL-008 | Retention and disposal executes and is evidenced | Privacy officer |

### UAT-CTL-002 — An unaudited action cannot complete

**Traces to** US-CTL-001, BR-CTL-001, CTL-AUD-01 · **Signed by** Risk

**Precondition.** The audit store made unavailable or unwritable in the UAT environment.

**Steps.** Attempt a decision, an approval, a data amendment and a booking.

**Expected result.** **Every one of them fails.** No business transaction completes while its audit write cannot. The failures are visible and the system does not silently proceed.

**Evidence.** Written confirmation of each attempted action and its failure.

**Note.** This will be challenged on performance grounds during build, with a proposal for asynchronous audit writes. That is a design change requiring Compliance sign-off, not an optimisation. If asynchronous writes have been implemented, this case fails and the control does not exist — the system would complete actions whose audit record is lost on a queue failure, and nobody would know until the record was needed.

### UAT-CTL-003 — Administrator cannot act on an application

**Traces to** US-CTL-003, CTL-SOD-02 · **Signed by** Risk

**Steps.** As a user holding only the administrator role, attempt to: open and amend an application, approve a credit decision, approve an exception, authorise a disbursement, and change a rule.

**Expected result.** All five are blocked. The administrator can manage users, roles and reference data, and nothing else.

**Note.** This is routinely absent in practice, because platform standard role models often grant administrators a superset of all permissions. An administrator who can also approve has unconstrained authority and defeats every other control in this section. If the platform cannot enforce it, that is a finding for Risk, not a configuration preference.

### UAT-CTL-004 — PII masking holds in reporting

**Traces to** US-CTL-004, CTL-PRIV-03 · **Signed by** Privacy officer

**Steps.** As a role whose function does not require full identity data, view a party record. Then run every report and extract available to that role, and inspect the output for the same fields.

**Expected result.** Masked in the application, and **masked identically in every report and extract.** Unmasking, where permitted, is logged with user, field, record and timestamp.

**Evidence.** The report outputs showing masked fields.

**Note.** Masking applied in the application and not in the reporting layer is a control with a documented workaround. The reporting path is where it is usually defeated, and it is usually defeated by accident.

### UAT-CTL-007 — Screening status not inferable

**Traces to** US-VER-004, FR-OFR, tipping-off obligations · **Signed by** Compliance

**Precondition.** Two applications progressing identically, one of which has a screening hit under adjudication.

**Steps.** As the applicant, observe both: status text, timing, notifications, any error or field differences, and the portal's network responses.

**Expected result.** **The two are indistinguishable from the applicant's position.** No status text, no distinctive delay, no error code, no difference in the fields returned reveals the adjudication.

**Evidence.** Side-by-side comparison, including the raw API responses.

**Note.** This is a legal exposure, not a UX nicety. It is also the control most likely to be broken months after launch by a well-intentioned status refinement, so it belongs in the permanent regression pack with the reason recorded alongside it.

### Obligation cases — structure pending DEC-01

| Obligation category | Case tests | Status |
| --- | --- | --- |
| Responsible lending and affordability | Assessment standard, evidence, retention | Pending jurisdiction |
| Pre-contract disclosure | Content, form, timing tolerance | Pending |
| Adverse action notification | Content, reason specificity, deadline, evidence | Pending |
| Credit reporting | Permissible purpose, consent, accuracy, disputes | Pending |
| Financial crime | CDD standard, screening, records, reporting triggers | Pending |
| Fair lending | Outcome analysis across protected characteristics | Pending |
| Data protection | Basis, purpose limitation, retention, subject rights | Pending |
| Vulnerable customers | Identification and adjusted handling | Pending |

Eight categories, each needing two to six cases once the instruments are named — which is where the 45 to 60 in section 8's arithmetic comes from. DEC-01 has been escalated since 1 October. Until it is answered this section cannot be completed, and UAT cannot exit.

## 14. Defect management

### Severity

Severity is about consequence, not about how annoyed anyone is. The triage chair assigns it, not the person who raised it.

| Severity | Definition | Triage | Fix |
| --- | --- | --- | --- |
| S1 | Blocks testing, or a control or regulatory obligation fails, or money moves incorrectly | Same day | Before UAT continues in that area |
| S2 | Core business function unusable or materially wrong; no workaround | Same day | Before exit |
| S3 | Function works incorrectly but a workaround exists | Within 2 days | Before exit, or accepted with an owner |
| S4 | Cosmetic, wording, minor usability | Weekly | Backlog |

**Any control or regulatory failure is S1 regardless of how small it looks.** A masking gap in one report is S1. An audit field missing a rule version is S1. These are not judgement calls.

### Priority is separate from severity

Severity is impact; priority is fix order. A severity 3 defect blocking twenty other test cases gets fixed before a severity 2 that blocks nothing. Keep them as separate fields or the triage conversation collapses into an argument about severity.

### Triage

Daily, timeboxed to 30 minutes, with the UAT lead, the delivery lead and a BA. Each new defect gets: severity, priority, owner, and a decision on whether it is a defect at all.

**The third one matters most.** A significant share of UAT findings are not defects — they are expected-result disagreements, test data problems, environment issues, or requirements working as specified but not as the user hoped. Each needs a different response:

| Finding | Response |
| --- | --- |
| System differs from the specification | Defect |
| Specification is wrong | Change request, not a defect |
| Expected result was wrong | Fix the test case |
| Test data wrong or already consumed | Data fix |
| Environment problem | Environment fix, not logged as a product defect |
| Works as specified, user wants different | Change request, assessed on its merits |

Misclassifying the second and sixth rows as defects is how a UAT defect count becomes meaningless, and how the delivery team ends up arguing about numbers rather than fixing things.

### Defect record

ID, title, severity, priority, test case, traced requirement or control, environment, build, steps to reproduce, actual, expected, evidence, owner, status. **Steps to reproduce is mandatory** — a defect that cannot be reproduced consumes developer time and is usually closed unfixed, which erodes trust in the whole log.

### Retest and regression

Every fix is retested by the person who raised it, against the original case. Fixes to shared components trigger a regression subset — the control cases and the end-to-end journeys at minimum, because those are the ones most likely to break silently.

No fix goes into UAT outside a controlled release. Hot-patching the UAT environment produces a build nobody can identify and results nobody can trust.

### The escalation that needs agreeing in advance

What happens when an S1 control defect cannot be fixed before the planned go-live. Agreeing the answer now — it blocks, and the date moves — is far easier than agreeing it in the final week with the date in the room. Section 3's exit criteria already say this; the defect process should say it too.

## 15. Execution

### Schedule shape

Five weeks of execution plus one of retest and closure, assuming the 280 to 340 cases in section 8 and the participant pool in section 4.

| Week | Focus | Why here |
| --- | --- | --- |
| 0 | Briefing, environment smoke test, data validation | Find environment problems before they cost participant time |
| 1 | Controls and regulatory | **First, not last.** These cannot be descoped, and defects here take longest to fix |
| 2 | Authority, exceptions, segregation | Also non-negotiable; also slow to fix |
| 3 | Decisioning and rules | Needs the credit policy manager concentrated, not spread thin |
| 4 | Integration failure and degraded mode | Needs the failure-injection environment; isolate it so a blocked environment does not stall everything |
| 5 | End-to-end journeys, migration, reporting | The easiest to schedule, so it absorbs slippage |
| 6 | Retest, regression, closure, sign-off |  |

**The sequence is deliberate and inverts the usual order.** Most plans start with the happy path because it is easy to organise and gives early green numbers. That leaves the hard categories until the end, when any defect they find has no time to be fixed. Running controls first means the worst news arrives when there is still budget to act on it.

It also means week 1 reporting will look bad. Say so in advance to the steering committee, or the first status report triggers a panic about a plan that is working correctly.

### Daily rhythm

| Time | Activity |
| --- | --- |
| Morning | 15-minute stand-up: yesterday's results, today's plan, blockers |
| Day | Execution, with the BA and a developer available for triage |
| Midday | Defect triage, 30 minutes, timeboxed |
| End of day | Results recorded same day, burndown updated |

Results recorded the same day, without exception. Results recorded from memory two days later are not results.

### Reporting

Daily burndown: planned, executed, passed, failed, blocked. Weekly to steering: progress by category, open defects by severity, blockers with owners, and the two numbers that actually matter — **control and regulatory cases passed**, and **participant days consumed against plan**.

The second is the early warning. When participant days burn faster than cases complete, the phase is running long and the cause is usually environment instability or unready builds, both fixable if caught in week two.

### What to watch for

**A pass rate above about 95% in week one.** Either the build is exceptional or participants are marking things passed without checking. Sample a few passed cases and re-execute them; it is worth the hour.

**Cases marked blocked accumulating.** Blocked means an environment or data problem, and blocked cases do not become passed cases on their own. A rising blocked count is a schedule problem disguised as a status.

**Participants quietly not turning up.** Day-job pressure wins unless the sponsor is visibly holding the commitment. Report attendance against plan weekly, by name, from week one.

## 16. How UAT fails

| Failure mode | Why it happens | Countermeasure |
| --- | --- | --- |
| UAT becomes system testing | Entry criteria waived under schedule pressure | Section 3's gate; return the build |
| Business time never materialises | Day job wins | Named days released by the sponsor; attendance reported weekly |
| Happy path first, exceptions never reached | Easier to schedule, better early numbers | Section 15's inverted sequence |
| Cases marked passed because something happened | Nobody defined what passed means | Briefing; sample and re-execute passed cases |
| Expected results back-filled from actuals | Nobody stated them first | Credit states decisioning expectations before execution |
| Control defects deferred to a remediation plan | Date pressure | Exit criteria has no tolerance; Compliance and Risk veto |
| Defect count argued rather than defects fixed | Findings misclassified as defects | Triage classifies every finding, including as not-a-defect |
| Environment instability eats the window | Shared environment, uncontrolled deploys | Dedicated, frozen build, controlled release only |
| Test data consumed, cases cannot rerun | No refresh policy agreed | Agree volumes and refresh before week 0 |
| Traceability assembled at the end | Felt like admin during execution | Reports run and clean on day one |
| Blocked cases silently accumulate | Reported as a status, not a risk | Blocked count on the daily burndown |
| Regulatory cases unwritable | Jurisdiction never confirmed | DEC-01; it has blocked a section in four consecutive documents |

### Anti-patterns to refuse

- **"We'll test the controls at the end if there's time."** There is never time at the end. That is why they are in week one.
- **"Mark it passed with a note."** A pass with a caveat is a fail with better manners. Record it as failed and triage it.
- **Testing with mocks where the real thing matters.** The bureau footprint and the core banking failure behaviour cannot be proven against a mock. A mocked pass there is worse than no test, because it produces false assurance.
- **Letting the delivery team execute UAT.** They know what the system does, so they drive it the way it was built. The whole value is people who do not know that.
- **A single sign-off at the end.** Sign off by domain as each completes. One signature covering everything means nobody read it.
- **Re-planning a slipped date without re-planning the participants.** People were released for specific weeks. Moving the window without re-securing them is how a four-week phase becomes nine.

### Where this plan actually stands

Executable in structure, blocked in substance. Four things gate it, all long-standing:

| Blocker | Blocks | Status |
| --- | --- | --- |
| Business rules catalog does not exist | The largest test category | Discovery never ran |
| Bureau test account | Footprint verification | Flagged twice, not raised |
| Core banking failure environment | The entire integration category | Flagged twice, not raised |
| DEC-01 jurisdiction | All regulatory cases, and therefore exit | Escalated 1 October |

None of these is a testing problem. They are upstream decisions and provisioning tasks with multi-week lead times, and they will set the UAT start date regardless of what the schedule says. Raising them now costs less than discovering them in week zero.
