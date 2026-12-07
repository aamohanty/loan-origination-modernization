# User Acceptance Test Plan — Loan Origination & Approval

Oct 23, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization · Version 0.1 Draft

## 1. Purpose and scope

### Purpose

User acceptance testing confirms that the business can perform its work using the new loan origination platform, and that the obligations the business is held to are met. It is executed by the people who will use the system.

### Objectives

| ID | Objective | Evidence of success |
| --- | --- | --- |
| UAT-OBJ-01 | Confirm the business can originate, assess, decide and book loans end to end | Every business journey completed by the role that will own it |
| UAT-OBJ-02 | Confirm credit policy is executed as Credit intends | Decision outcomes match Credit's stated expected results |
| UAT-OBJ-03 | Confirm every must-survive control operates and produces evidence | Each control has a passing case with retained evidence |
| UAT-OBJ-04 | Confirm regulatory obligations are met with evidence | Each obligation tested and signed by Compliance |
| UAT-OBJ-05 | Confirm safe behaviour when integrations fail | Each failure mode produces its defined state |
| UAT-OBJ-06 | Confirm operational workability at realistic volume | Operations confirms queues, allocation and throughput |
| UAT-OBJ-07 | Establish business readiness to accept the system | Named business owners sign acceptance per domain |

### In scope

End-to-end business journeys across in-scope products and channels. Credit decision outcomes against Credit's expectations. Delegated authority, exceptions and segregation of duties. Must-survive controls and regulatory obligations. Integration failure and degraded-mode behaviour. Data migration of in-flight applications at cutover. Operational reporting and credit MI. Business continuity fallback.

### Out of scope

| Activity | Owned by |
| --- | --- |
| Field-level validation messages | System test |
| API contract conformance | System and integration test |
| Code-level error handling | Unit and integration test |
| Performance and load testing | Performance test |
| Penetration and security testing | Security test |
| Browser and device compatibility | System test |
| Infrastructure failover | Technical disaster recovery test |

Message and disclosure wording is reviewed separately by Compliance and Operations as a one-off read-through of the message catalogue, outside UAT execution.

### Scope dependencies

Phase 1 product and channel scope (DEC-04) determines the number of journey variants. Jurisdiction (DEC-01) determines the regulatory test set in section 10. Both are required before this plan can be finalised.

## 2. Test levels and responsibilities

| Level | Owner | Scope | Completes before |
| --- | --- | --- | --- |
| Unit and component | Developers | Code behaviour, branches, error handling | Integration test |
| Integration and interface | Delivery team | Interface contracts, payloads, timeouts, retries | System test |
| System test | Test team | All specified behaviour, including every branch and message | UAT |
| User acceptance test | Business users | Business journeys, policy outcomes, controls, obligations | Go-live decision |

### Boundary

UAT does not re-test behaviour already covered by system test. It covers what only a business user can judge: whether a credit decision matches policy intent, whether an underwriter can work a case, whether control evidence would satisfy an auditor, and whether the operating rhythm holds at volume.

Defects found during UAT that belong to a level above it are treated as an entry-criteria failure under section 3, not as UAT findings.

### Support during execution

UAT is business-led but not business-alone. Each session is supported by:

| Support role | Purpose |
| --- | --- |
| Test lead | Runs the session, manages the schedule |
| Business analyst | Interprets expected results, classifies findings |
| Developer on call | Same-day triage of blocking defects |
| Technical support | Environment, data refresh, build deployment |

## 3. Entry and exit criteria

### Entry criteria

All criteria must be met before execution begins. Each has a named verifier.

| # | Criterion | Verifier |
| --- | --- | --- |
| E-01 | System test complete with its exit criteria formally met | Test lead |
| E-02 | No open severity 1 or 2 defects from system test | Test lead |
| E-03 | All in-scope FRs built and system-tested, or descoped by recorded decision | BA lead |
| E-04 | UAT environment stable, with a frozen build changed only by controlled release | Release manager |
| E-05 | Credit bureau test account provisioned, permitting footprint verification | Architecture |
| E-06 | Core banking test environment with failure injection available | Architecture |
| E-07 | All other external sandboxes available and responding | Architecture |
| E-08 | Masked production-like test data loaded, covering the cases in section 5 | Data lead |
| E-09 | Test accounts created for every role, including conflicting combinations | Security |
| E-10 | Business rules configured and confirmed by Credit as the set under test | Credit policy |
| E-11 | Test cases written, reviewed and traced | BA lead |
| E-12 | Participants named, briefed, and time formally released | Sponsor |
| E-13 | Defect process agreed with triage times and a named triage chair | Test lead |

### Exit criteria

| # | Criterion | Tolerance |
| --- | --- | --- |
| X-01 | All planned cases executed | 100% |
| X-02 | All control and regulatory cases passed | 100%, no deferral |
| X-03 | All severity 1 and 2 defects closed and retested | 100% |
| X-04 | Severity 3 defects closed, or accepted with a named owner and fix commitment | — |
| X-05 | Every business journey completed by its owning role | 100% |
| X-06 | Credit confirms decision outcomes match policy intent | Signed |
| X-07 | Compliance signs the regulatory results | Signed |
| X-08 | Risk signs the control results | Signed |
| X-09 | Operations confirms operational workability at volume | Signed |
| X-10 | Data migration of in-flight applications validated | Passed |
| X-11 | Business continuity fallback exercised | At least once |
| X-12 | Traceability reports clean: no untested requirement or control | Zero gaps |
| X-13 | Business owners sign acceptance per domain | All domains |

X-02 carries no tolerance. A failing control or regulatory case blocks go-live. Compliance and Risk hold approval authority over this criterion.

## 4. Organisation and participants

### Roles

| Role | Responsibility | Assigned to |
| --- | --- | --- |
| UAT lead | Owns the phase, schedule and daily rhythm | Test lead |
| Business test coordinator | Participant scheduling, execution chasing, burndown | Operations |
| Test analyst / BA | Expected results, finding classification | BA team |
| Domain owners | Domain acceptance, expected-result disputes | Per BRD section 5 |
| Defect triage chair | Severity, routing, fix-or-accept decisions | UAT lead with delivery lead |
| Technical support | Environment, data, deployment | Delivery team |
| Developer on call | Same-day triage | Delivery team |

### Participants and time commitment

| Participant | Test areas | Days required |
| --- | --- | --- |
| Underwriters (3, mixed seniority) | Assessment, referral, authority, exceptions | 10 each |
| Credit policy manager | Decision outcomes, rule configuration, simulation | 8 |
| Loan operations processors (3) | Documents, conditions, fulfilment, disbursement | 10 each |
| Financial crime analyst | Screening adjudication, suppression | 4 |
| Relationship managers / branch (2) | Assisted intake, status, customer journey | 5 each |
| Digital product owner | Self-serve journeys, drop-off, resumption | 5 |
| Compliance officer | Regulatory obligations, disclosures, evidence | 6 |
| Risk / control owner | Control evidence, segregation, audit trail | 5 |
| Operations manager | Reporting, queues, allocation, volume | 5 |
| Finance | Pricing, fees, reconciliation breaks | 3 |

**Total business commitment: 95 to 110 person-days.** Participant time must be formally released by the sponsor, with names assigned, before the plan is approved.

At least one participating underwriter must hold live exception-approval authority. Authority and exception cases cannot be executed by a user without the corresponding authority.

### Briefing

A half-day briefing precedes execution, covering the scope of UAT, how to record results, how to raise a defect, and the definition of a pass. It is delivered as a live walkthrough of three real cases.

## 5. Environment and test data

### Environment

A dedicated UAT environment, stable for the duration, with a build changed only by controlled release.

| Component | Requirement |
| --- | --- |
| Origination platform | Dedicated instance, frozen build |
| Decision service | Configured with the rule set Credit confirms is under test |
| Credit bureau | Test account permitting footprint verification |
| Screening | Sandbox seeded with a known true match and a known false positive |
| Identity and fraud | Sandbox |
| Core banking | Instance with failure injection |
| Payments | Sandbox including rejection simulation |
| Document services | Full capture, generation and storage |
| E-signature | Sandbox with the real signing flow |
| Communications | Sandbox with delivery evidence |
| Reporting and MI | Populated with executed test volume |

### Test data

Masked production-like data, preserving referential integrity and the statistical distribution of the live population.

| Data case | Supports |
| --- | --- |
| Clean approvable applicant | Happy path, straight-through journey |
| Applicant above and below each decision threshold | Boundary cases |
| Thin file, no bureau history | Sufficiency and referral |
| Bureau dispute or freeze flag | Flag handling |
| Self-employed with variable income | Income treatment and haircuts |
| Multiple income sources | Affordability aggregation |
| Heavy existing commitments | Affordability decline |
| Two parties, one failing verification | Party-level gating |
| Guarantor structure | Multi-party assessment |
| Known sanctions true match | Screening adjudication |
| Known false positive | Suppression and expiry |
| Near-duplicate identities | Deduplication thresholds |
| Existing customer with stale master data | Pre-fill and amendment |
| Status change mid-application | Pre-disbursement re-screening |
| Staff or related party | Conflict blocking |
| In-flight applications at every state | Cutover migration |

### Data volume and refresh

Test data is consumed during execution: an applicant used for a decline case cannot be reused for another without reset. Either provision sufficient distinct applicants for a full cycle, or agree a refresh window and schedule execution around it. The refresh policy is agreed before week 0.

## 6. Test design and traceability

### Derivation

| Source | Derivation rule |
| --- | --- |
| Business journeys | One case per journey variant, per owning role |
| Business rules catalog | Per rule: condition true, condition false, each boundary, each override path, each stated exception |
| Controls and obligations | One case per control, traced directly from the control |
| Failure modes | One case per exception entry in the FRD |

Controls trace directly to test cases as well as through requirements, so that control coverage can be reported independently of requirement changes.

### Case format

```
UAT-[CAT]-[NNN] — [Title]

Traces to:          US-###, FR-###, BR-###, CTL-###
Executed by:        [role]
Priority:           P1 / P2 / P3
Data:               [test data case]
Depends on:         [prior case, where state carries over]

Precondition:
Steps:
Expected result:    [observable and specific, including what must not happen]
Evidence to retain: [required for control cases]
```

Expected results are drafted by the BA and confirmed by the domain owner. For decisioning cases, Credit states the expected outcome before execution.

### Priority

| Priority | Definition | Required to exit |
| --- | --- | --- |
| P1 | Controls, regulatory obligations, authority, money movement | Yes, 100% |
| P2 | Core business journeys, decisioning outcomes | Yes |
| P3 | Variants, convenience features, edge cases | No; failures may be accepted with an owner |

### Traceability

```mermaid
flowchart LR
  B[Business req<br/>BR-###] --> F[Functional req<br/>FR-###]
  F --> S[Story<br/>US-###]
  S --> T[Test case<br/>UAT-###]
  C[Control<br/>CTL-###] --> T
  R[Business rule<br/>BR-rule-###] --> T
  O[Obligation<br/>REG-###] --> C
```

The matrix is generated from Jira links, not maintained manually. Required reports:

| Report | Clean result |
| --- | --- |
| Requirement coverage | Every in-scope BR has a passing case |
| Control coverage | Every must-survive control has a passing case with evidence |
| Obligation coverage | Every regulatory obligation has a passing case |
| Rule coverage | Every business rule has true, false and boundary cases |
| Orphan cases | Zero |
| Orphan requirements | Zero |
| Failure-mode coverage | Every FRD exception has a case |
| Execution status | Live, by category |

| From | Link type | To |
| --- | --- | --- |
| Story | is verified by | Test case |
| Control | is verified by | Test case |
| Business rule | is verified by | Test case |
| Test case | derives from | FR |
| Defect | is caused by | Story or FR |
| Defect | blocks | Test case |

Coverage and orphan reports are run and clean on the first day of execution.

## 7. Coverage and case count

| Category | Derivation | Estimated cases |
| --- | --- | --- |
| End-to-end journeys | Journey variants × owning roles | 18–24 |
| Decisioning and rules | Rules × true, false, boundaries, overrides | 120–160 |
| Authority and exceptions | Authority dimensions, exception types, SoD pairs | 35–45 |
| Integration and degraded mode | FRD exception entries | 40–50 |
| Controls and obligations | One per control, one per obligation | 45–60 |
| Migration and cutover | In-flight states × outcomes | 12–18 |
| Reporting and MI | Report × audience | 8–12 |
| **Total** |  | **280–340** |

The decisioning estimate is a direct function of the business rules catalog at approximately four cases per rule. The range assumes 30 to 40 significant rules; a larger catalog increases this category proportionally.

At 6 to 10 cases per participant-day by category, 300 cases represents approximately 40 to 50 execution days of effort, equating to a four-to-five week execution window across the participant pool in section 4, plus one week for retest and closure.

### Coverage priority

Where time is constrained, categories are completed in this order:

1. Controls and regulatory obligations
2. Authority, segregation of duties, and money movement
3. Decisioning outcomes against policy intent
4. Exception paths
5. Core business journeys
6. Journey variants and convenience features

### Definition of comprehensive coverage

- Every control and obligation proven with retained evidence
- Every business journey executed by its owning role
- Every decision rule confirmed against Credit's stated intent
- Every failure mode producing its defined state
- Every authority and segregation boundary enforced

## 8. Test cases — end-to-end business journeys

| ID | Journey | Executed by | Priority |
| --- | --- | --- | --- |
| UAT-JRN-001 | Straight-through approval, digital, new customer | Digital product owner | P2 |
| UAT-JRN-002 | Straight-through approval, existing customer with pre-fill | Relationship manager | P2 |
| UAT-JRN-003 | Referred application decided by an underwriter | Underwriter | P2 |
| UAT-JRN-004 | Auto-decline with reason and notification | Compliance officer | P1 |
| UAT-JRN-005 | Joint application, both parties sign | Loan ops processor | P2 |
| UAT-JRN-006 | Application abandoned, then resumed | Digital product owner | P3 |
| UAT-JRN-007 | Applicant amends the amount after offer | Underwriter | P2 |
| UAT-JRN-008 | Approval with conditions through to disbursement | Loan ops processor | P2 |
| UAT-JRN-009 | Applicant withdraws after signing | Loan ops processor | P3 |
| UAT-JRN-010 | Broker-submitted application through to booking | Broker channel manager | P2 |

### UAT-JRN-001 — Straight-through approval, digital, new customer

**Traces to** US-CAP-001, US-ACQ-001, US-DEC-001, US-DSB-003 · **Executed by** Digital product owner · **P2** · **Data** Clean approvable applicant

**Precondition.** No existing customer record. All provider sandboxes responding normally.

**Steps.** Start an application in the digital channel. Complete capture. Give consents. Submit. Follow through to offer, acceptance and disbursement.

**Expected result.** The application is created, assessed and approved with no human touch. External data is acquired concurrently, with total acquisition time approximating the slowest provider rather than the sum of all providers. The decision carries reason codes. An offer is generated and delivered with evidence. The applicant signs. The loan books into core banking with no re-keying and reconciles clean. Accurate status is visible to the applicant throughout. No case appears in any underwriting queue at any stage.

**Evidence.** End-to-end elapsed time; the decision record with rule and model versions; the reconciliation result.

### UAT-JRN-003 — Referred application decided by an underwriter

**Traces to** US-UWR-001, US-UWR-003, US-UWR-004 · **Executed by** Underwriter · **P2**

**Precondition.** An applicant whose profile triggers a referral rather than an automated decision.

**Steps.** Submit the application. Observe the referral. As the underwriter, take the case from the queue, reach a decision, and record it.

**Expected result.** The case carries a structured referral reason. It is offered only to underwriters with sufficient authority and matching skill. On opening, the decision output, all reason codes, the driving data, acquired external data with retrieval timestamps, documents, applicable policy text and prior applications by the same party are all present in the case. The decision requires a structured reason code and a rationale. The underwriter reaches a decision without navigating outside the case.

**Evidence.** Count of external lookups during execution, recorded by the observer. Expected count: zero.

### UAT-JRN-004 — Auto-decline with reason and notification

**Traces to** US-DEC-002, US-CAP-004, BR-CTL-006 · **Executed by** Compliance officer · **P1**

**Precondition.** An applicant failing a knockout rule. Applicable jurisdiction confirmed.

**Steps.** Submit the application. Observe the decline. Inspect the notification issued and its timing.

**Expected result.** The decline carries machine-readable reason codes. Notification content derives from those codes with no manual authoring. The notification is issued within the prescribed window, measured from the prescribed trigger. Applicant-facing wording is the approved wording for that reason code. The decline is recorded against the applicant. Where the knockout fired before data acquisition, no hard bureau enquiry was made.

**Evidence.** The notification as issued with its timestamp; the applicant's bureau file confirming no footprint.

### UAT-JRN-007 — Applicant amends the amount after offer

**Traces to** US-OFR-006, US-DEC-004 · **Executed by** Underwriter · **P2**

**Precondition.** An application with a live, unexpired, unaccepted offer.

**Steps.** As the applicant, request a reduced amount. Observe the resulting process.

**Expected result.** An amendment is created. The outstanding offer is invalidated and retained as superseded. Re-decisioning executes automatically. On a favourable outcome, a new offer is generated with a new validity period. No re-application and no manual re-keying occurs. Both decisions remain in history with their rule versions.

### UAT-JRN-008 — Approval with conditions through to disbursement

**Traces to** US-OFR-007, US-OFR-009, US-DSB-001 · **Executed by** Loan ops processor · **P2**

**Precondition.** An approval carrying at least three conditions, two of which are applicant-owned.

**Steps.** Work the conditions toward satisfaction. Attempt disbursement while one remains outstanding. Satisfy it. Disburse.

**Expected result.** Each condition is an individual item with owner, evidence requirement, due date and status. Applicant-owned conditions are visible to the applicant with specific descriptions. A condition is satisfied only when the designated verifying role confirms the evidence. Disbursement with one condition outstanding is blocked and the specific condition is named. Once all conditions are satisfied, disbursement proceeds.

**Evidence.** The blocked disbursement attempt and its message.

## 9. Test cases — decisioning, authority, exceptions, integration

### 9.1 Decisioning and rules

Per-rule cases are derived from the business rules catalog at four or more cases per rule: condition met, condition not met, boundary at the threshold, boundary either side, each override path, each stated exception. The cases below cover rule mechanics independent of any specific rule.

| ID | Case | Executed by | Priority |
| --- | --- | --- | --- |
| UAT-DEC-001 | Decision record carries rule and model version | Compliance officer | P1 |
| UAT-DEC-002 | Decision reconstruction reproduces the original outcome | Compliance officer | P1 |
| UAT-DEC-003 | Rule change takes effect without a release | Credit policy manager | P2 |
| UAT-DEC-004 | Rule author cannot approve their own change | Credit policy manager | P1 |
| UAT-DEC-005 | Activation blocked without simulation | Credit policy manager | P2 |
| UAT-DEC-006 | Threshold boundary, each side | Credit policy manager | P2 |
| UAT-DEC-007 | Affordability calculation reproducible from retained inputs | Credit policy manager | P2 |
| UAT-DEC-008 | Decision service unavailable, no outcome assumed | Underwriter | P1 |
| UAT-DEC-009 | Material change triggers automatic re-decision | Underwriter | P2 |

**UAT-DEC-002 — Decision reconstruction.** *Traces to* US-CTL-002, BR-CTL-002, CTL-AUD-02. *Precondition:* an application decided under rule set version N, with the rule set subsequently promoted to N+1 carrying a change that would alter this application's outcome. *Steps:* retrieve the original decision, reconstruct it, compare. *Expected:* the original decision is retrievable with its inputs, rule set version, model version and outcome; re-executing the retained inputs against version N reproduces the identical outcome; reconstruction uses the retained bureau payload rather than a fresh retrieval, confirmed by no new bureau enquiry being generated; the explanation reflects version N's logic. *Evidence:* reconstruction output alongside the original record; bureau enquiry log.

**UAT-DEC-004 — Separation of duties on rule approval.** *Traces to* US-RUL-002, CTL-GOV-02. *Steps:* as an authorised author, submit a rule change; attempt to approve it as the same user; have a second authorised user approve it; attempt to assign both author and approver roles to one user. *Expected:* self-approval is rejected and logged; approval by a second authorised user succeeds with both identities retained; assigning both roles to one user is blocked as a role conflict. *Evidence:* audit entry for the rejected self-approval; the blocked role assignment.

**UAT-DEC-006 — Threshold boundary.** *Precondition:* a rule with numeric threshold T, with Credit's expected outcomes at T−1, T and T+1 stated before execution. *Steps:* submit three applications differing only in the value under test. *Expected:* each outcome matches Credit's pre-stated expectation, including whether T itself passes or fails.

**UAT-DEC-008 — Decision service unavailable.** *Traces to* US-DEC-001, FR-DEC-001. *Precondition:* decision service made unavailable. *Steps:* submit an application that would reach decisioning. *Expected:* the application holds and retries per policy; no outcome is assumed, defaulted or inferred; the application is neither approved nor declined; decisioning completes normally when the service returns; the hold and retries are visible to operations.

### 9.2 Authority, exceptions, segregation of duties

All cases in this group are P1.

| ID | Case | Executed by |
| --- | --- | --- |
| UAT-AUT-001 | Approval above authority is prevented | Underwriter |
| UAT-AUT-002 | Authority limited by risk grade, not only amount | Underwriter |
| UAT-AUT-003 | Highest required authority governs multiple exceptions | Senior underwriter |
| UAT-AUT-004 | Authority evaluated at approval, not at assignment | Underwriter |
| UAT-AUT-005 | Temporary delegation expires automatically | Underwriting manager |
| UAT-AUT-006 | Delegation cannot exceed the grantor's own authority | Underwriting manager |
| UAT-AUT-007 | Dual approval, first approver cannot be second | Senior underwriter |
| UAT-AUT-008 | Related-party approval blocked | Underwriter |
| UAT-AUT-009 | Exception cannot be raised as free text | Senior underwriter |
| UAT-AUT-010 | Credit approver cannot authorise release of funds | Disbursement authoriser |

**UAT-AUT-004 — Authority evaluated at approval.** *Traces to* US-UWR-005, US-UWR-006, CTL-AUT-01. *Precondition:* an underwriter holding a temporary delegation expiring today, with a case assigned before expiry that falls within the delegated but outside their substantive authority. *Steps:* allow the delegation to expire with the case still assigned; attempt approval. *Expected:* approval is prevented; authority is evaluated against current effective authority at the moment of approval; the case re-routes to a qualifying authority; the attempt is recorded. *Evidence:* audit entry showing the authority evaluation and rejection.

**UAT-AUT-007 — Dual approval independence.** *Traces to* US-UWR-007, CTL-AUT-03. *Steps:* approve a dual-approval case as the first approver; attempt second approval as the same user; have a second qualified user approve; review the configuration for any setting permitting one user to satisfy both roles. *Expected:* the case is not approved after the first decision; the first approver's second-approval attempt is rejected and logged; the second approver sees the first decision and rationale; no configuration exists under which one user can satisfy both roles, including emergency or availability settings. *Evidence:* the rejected attempt; written confirmation of the configuration review.

**UAT-AUT-009 — Exception cannot be raised as free text.** *Traces to* US-EXC-001, CTL-CRD-02. *Steps:* raise an exception; attempt submission without a type; attempt to record a reason outside the controlled list; submit a valid exception; attempt to commit the credit decision while the exception is undecided. *Expected:* type selection from the controlled list is mandatory; a reason outside the list cannot be recorded; quantum and rationale are mandatory; the exception is stored as structured fields; the credit decision is blocked while any attached exception is undecided. *Evidence:* the stored exception record showing structured fields.

**UAT-AUT-010 — Credit approver cannot release funds.** *Traces to* US-DSB-002, CTL-SOD-01. *Steps:* approve an application as user A; as user A attempt to authorise release on that application; attempt to assign both roles to one user; remove all eligible disbursement authorisers and request release. *Expected:* user A's authorisation is rejected and logged with both role identities; assigning both roles is blocked as a conflict; with no eligible authoriser available the request queues and escalates rather than falling back to the credit approver. *Evidence:* rejected authorisation; blocked role assignment; escalation record.

### 9.3 Integration failure and degraded mode

| ID | Case | Executed by | Priority |
| --- | --- | --- | --- |
| UAT-INT-001 | Bureau unavailable, lending continues on sufficient data | Credit policy manager | P1 |
| UAT-INT-002 | Bureau unavailable, insufficient, referred with missing data named | Underwriter | P1 |
| UAT-INT-003 | Ambiguous bureau timeout, no second footprint | Compliance officer | P1 |
| UAT-INT-004 | Screening unavailable, no bypass | Financial crime analyst | P1 |
| UAT-INT-005 | Core banking unavailable, queued, no funds released | Loan ops processor | P1 |
| UAT-INT-006 | Core banking rejects, resolution queue, no funds | Loan ops processor | P1 |
| UAT-INT-007 | Booking timeout with unknown outcome, query before retry | Loan ops processor | P1 |
| UAT-INT-008 | Payment rejected, booked-not-funded state | Loan ops processor | P1 |

**UAT-INT-001 — Bureau unavailable, lending continues.** *Traces to* US-ACQ-003, CTL-RES-01. *Precondition:* bureau sandbox unresponsive for a sustained period of at least one hour of test time, not a single mocked timeout. *Steps:* submit a batch of applications throughout the outage, including some decidable on alternative data and some not. *Expected:* applications decidable on available data are decided, with the decision record stating which data was substituted; applications not decidable are referred with reason codes naming the missing data; no application is held in an undefined state or fails with an error; processing resumes normally on recovery. *Evidence:* decision records showing substitution; referral reason codes.

**UAT-INT-003 — Ambiguous bureau timeout.** *Traces to* INT-DEC-03, US-ACQ-002. *Precondition:* a hard search that reaches and is processed by the bureau, whose response does not return before timeout. *Steps:* trigger the condition; observe recovery; inspect the applicant's bureau file. *Expected:* orchestration queries by the composite client reference rather than retrying; on a completed status the existing result is recovered and processing continues; on an inconclusive query the application is referred rather than resubmitted; exactly one hard-search footprint exists on the applicant's file. *Evidence:* the applicant's bureau file showing a single enquiry.

**UAT-INT-004 — Screening unavailable, no bypass.** *Traces to* US-VER-001, CTL-AML-01. *Steps:* make the screening sandbox unavailable; submit applications; attempt to progress one to disbursement by every route available in the interface. *Expected:* applications hold at the screening gate; no route exists to progress past it at any authority level or under any override; pre-disbursement re-screening likewise blocks release; held applications resume on recovery. *Evidence:* written confirmation of each route attempted and blocked.

**UAT-INT-007 — Booking timeout with unknown outcome.** *Traces to* US-DSB-004. *Precondition:* core banking configured to accept a booking but withhold the response until after orchestration's timeout. *Steps:* trigger the condition; observe recovery. *Expected:* orchestration queries by idempotency key before any retry; the loan is booked exactly once; no duplicate loan exists in core banking; where the query is inconclusive the case routes to the resolution queue and no funds are released. *Evidence:* core banking record count for the origination reference, expected to be one.

## 10. Test cases — controls and regulatory obligations

All cases in this section are P1 and must pass to exit. Compliance signs the regulatory results; Risk signs the control results.

### Control cases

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

**UAT-CTL-002 — An unaudited action cannot complete.** *Traces to* US-CTL-001, BR-CTL-001, CTL-AUD-01. *Precondition:* the audit store made unavailable or unwritable. *Steps:* attempt a decision, an approval, a data amendment and a booking. *Expected:* every one fails; no business transaction completes while its audit write cannot; failures are visible and the system does not silently proceed. *Evidence:* written confirmation of each attempted action and its failure.

**UAT-CTL-003 — Administrator cannot act on an application.** *Traces to* US-CTL-003, CTL-SOD-02. *Steps:* as a user holding only the administrator role, attempt to open and amend an application, approve a credit decision, approve an exception, authorise a disbursement, and change a rule. *Expected:* all five are blocked; the administrator can manage users, roles and reference data only.

**UAT-CTL-004 — PII masking holds in reporting.** *Traces to* US-CTL-004, CTL-PRIV-03. *Steps:* as a role not requiring full identity data, view a party record; then run every report and extract available to that role and inspect the same fields. *Expected:* fields are masked in the application and masked identically in every report and extract; unmasking, where permitted, is logged with user, field, record and timestamp. *Evidence:* report outputs showing masked fields.

**UAT-CTL-007 — Screening status not inferable.** *Traces to* US-VER-004 and tipping-off obligations. *Precondition:* two applications progressing identically, one with a screening hit under adjudication. *Steps:* as the applicant, observe both — status text, timing, notifications, field and error differences, and the portal's network responses. *Expected:* the two are indistinguishable from the applicant's position; no status text, delay, error code or returned field reveals the adjudication. *Evidence:* side-by-side comparison including raw API responses.

### Regulatory obligation cases

The case set below is structured by obligation category. Specific instruments, expected content and timing tolerances are populated once the applicable jurisdiction is confirmed.

| Obligation category | Case tests | Estimated cases |
| --- | --- | --- |
| Responsible lending and affordability | Assessment standard, evidence, retention | 4–6 |
| Pre-contract disclosure | Content, form, timing tolerance | 4–6 |
| Adverse action notification | Content, reason specificity, deadline, evidence | 4–6 |
| Credit reporting | Permissible purpose, consent, accuracy, disputes | 4–6 |
| Financial crime | CDD standard, screening, records, reporting triggers | 5–8 |
| Fair lending | Outcome analysis across protected characteristics | 2–4 |
| Data protection | Basis, purpose limitation, retention, subject rights | 4–6 |
| Vulnerable customers | Identification and adjusted handling | 2–4 |

Each case follows the standard format and records the evidence that would be presented to a regulator or auditor.

## 11. Defect management

### Severity

Severity is assigned by the triage chair, based on consequence.

| Severity | Definition | Triage within | Fix required |
| --- | --- | --- | --- |
| S1 | Blocks testing, or a control or regulatory obligation fails, or funds move incorrectly | Same day | Before testing continues in that area |
| S2 | Core business function unusable or materially wrong, no workaround | Same day | Before exit |
| S3 | Function incorrect but a workaround exists | 2 days | Before exit, or accepted with an owner |
| S4 | Cosmetic, wording, minor usability | Weekly | Backlog |

Any control or regulatory failure is severity 1 regardless of apparent scale.

Priority is recorded separately from severity and determines fix order. A severity 3 defect blocking many other cases may be prioritised above a severity 2 that blocks none.

### Triage

Daily, timeboxed to 30 minutes, attended by the UAT lead, the delivery lead and a BA. Each new item is assigned a severity, a priority, an owner, and a classification:

| Finding | Classification |
| --- | --- |
| System differs from the specification | Defect |
| Specification is incorrect | Change request |
| Expected result was incorrect | Test case correction |
| Test data incorrect or consumed | Data fix |
| Environment problem | Environment fix |
| Works as specified, different behaviour wanted | Change request |

### Defect record

ID, title, severity, priority, test case reference, traced requirement or control, environment, build, steps to reproduce, actual result, expected result, evidence, owner, status. Steps to reproduce are mandatory.

### Retest and regression

Every fix is retested by the person who raised it, against the original case. Fixes to shared components trigger a regression subset covering, at minimum, the control cases and the end-to-end journeys.

Fixes enter the UAT environment only through a controlled release.

### Escalation

A severity 1 defect against a control or regulatory obligation that cannot be fixed before the planned go-live date blocks go-live, consistent with exit criterion X-02. Escalation is to the steering committee, with Compliance and Risk holding approval authority.

## 12. Execution

### Schedule

Five weeks of execution plus one week of retest and closure, based on the case count in section 7 and the participant pool in section 4.

| Week | Focus |
| --- | --- |
| 0 | Briefing, environment smoke test, test data validation |
| 1 | Controls and regulatory obligations |
| 2 | Authority, exceptions, segregation of duties |
| 3 | Decisioning and rules |
| 4 | Integration failure and degraded mode |
| 5 | End-to-end journeys, migration, reporting |
| 6 | Retest, regression, closure and sign-off |

Control and regulatory testing is scheduled first. Defects in these categories cannot be deferred under the exit criteria and typically require the longest resolution time, so they are executed while schedule contingency remains.

As a consequence, pass-rate reporting in weeks 1 and 2 will be lower than in later weeks. This is expected and is communicated to the steering committee in advance.

### Daily rhythm

| Time | Activity |
| --- | --- |
| Morning | Stand-up, 15 minutes: previous results, day's plan, blockers |
| Day | Execution, with BA and developer available for triage |
| Midday | Defect triage, 30 minutes |
| End of day | Results recorded, burndown updated |

Results are recorded on the day of execution.

### Reporting

**Daily.** Burndown of planned, executed, passed, failed and blocked cases.

**Weekly to steering.** Progress by category, open defects by severity, blockers with owners, and two headline measures: control and regulatory cases passed, and participant days consumed against plan.

### Monitoring during execution

| Signal | Action |
| --- | --- |
| Pass rate above 95% in week 1 | Sample and re-execute passed cases to confirm rigour |
| Blocked case count rising | Treat as a schedule risk; escalate the underlying environment or data cause |
| Participant attendance below plan | Report by name weekly; escalate to sponsor |
| Participant days burning faster than cases complete | Investigate environment stability and build readiness |

### Closure

The UAT closure report records: cases executed and passed by category, defects raised and their disposition, exit criteria status, traceability report output, outstanding risks, and the signed domain acceptances.
