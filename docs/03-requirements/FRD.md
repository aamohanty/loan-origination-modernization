# Functional Requirements Document — Loan Origination & Approval Modernization

Audience: architecture, development, vendor implementation, test. Derived from the BRD tab; every FR traces to a BR.

## 1. Purpose and relationship to the BRD

The BRD states what the business requires. This document states how the system behaves to satisfy it. Every functional requirement here traces to at least one BR; a FR with no parent BR is either an invented requirement or a BR someone forgot to write, and both need resolving before approval.

### What belongs here and not in the BRD

| In the FRD | In the BRD |
| --- | --- |
| System behaviour, inputs, outputs, state transitions | Business capability and outcome |
| Validation logic and error handling | What must not be allowed to happen |
| Interface contracts and data structures | What information the business needs |
| Role-based permissions as implemented | Who is accountable |
| Performance and availability figures | Why the figure matters commercially |

### Document control

| Field | Value |
| --- | --- |
| Version | 0.1 Draft |
| Status | Draft — not for approval |
| Depends on | BRD v\[TBC\] approved; future-state process model v\[TBC\]; business rules catalog v\[TBC\] |
| Approvers | Enterprise Architect, platform technical lead, test lead, vendor implementation lead |

### A caution about sequencing

This FRD should not be finalised before the BRD is approved and the platform position is settled. Specifying system behaviour against unapproved requirements means respecifying when the requirements change — and they will. If the programme requires both in parallel, draft the FRD sections that are platform-independent (data model, interface contracts, state model) and hold the behavioural sections until the BRD is stable.

### Precedence

Where this document and the BRD conflict, the BRD governs and this document is corrected. Where this document and the future-state process model conflict, the model governs for sequence and the FRD governs for behaviour within a step. Record every conflict found — a conflict usually means one of the three artifacts was changed without the others, which is a process failure worth catching early.

## 2. System context

```mermaid
flowchart TD
  CH[Channels:<br/>digital, branch,<br/>broker, phone] --> ORC[Origination<br/>orchestration]
  ORC --> DEC[Decision<br/>service]
  ORC --> CASE[Case and work<br/>management]
  ORC --> DOC[Document<br/>services]
  DEC --> EXT[External data:<br/>bureau, screening,<br/>fraud, valuation]
  ORC --> CBS[Core banking<br/>and payments]
  ORC --> CRM[Customer<br/>master]
  ORC --> WH[Data warehouse<br/>and reporting]
```

### Components

| Component | Responsibility | System of record for |
| --- | --- | --- |
| Origination orchestration | Application lifecycle, state, sequencing, routing | Application, its state and history |
| Decision service | Rule and model execution, outcome and reason codes | Decision outcomes, rule versions |
| Case and work management | Queues, allocation, authority, exceptions, SLA | Case assignment, human decisions |
| Document services | Capture, classification, extraction, storage, generation | Documents and their metadata |
| External data adapters | Provider integration, timeout, retry, normalisation | Nothing; they hold no state |
| Customer master | Party identity and relationships | Customer and party records |
| Core banking | Account, loan, schedule, balances | The booked loan |
| Data warehouse | Analytics, MI, regulatory reporting | Historic reporting datasets |

### Boundaries to state explicitly

System-of-record ownership is where integration defects originate. The common failure is two systems both believing they own the customer address. Every entity in section 10 names exactly one owner, and every other system holds a copy that is explicitly a copy.

Second boundary worth naming: the decision service holds the decision, the orchestration holds the application. When an application is re-decided under BR-ASM-008, a new decision is created rather than the prior one amended. Decision history is immutable; the application's current decision is a pointer.

### Deployment and environments

`[TBC]` — hosting model, environment set (development, test, UAT, pre-production, production), data handling in non-production environments, and refresh approach. Production-like test data with appropriate masking is a UAT dependency, and it is routinely discovered late enough to delay testing by weeks.

## 3. Functional requirement conventions

### Format

Every FR is specified against this structure. A FR missing any field is not specifiable and will generate a clarification request during build, each of which costs days.

| Field | Content |
| --- | --- |
| ID | FR-\[module\]-\[nnn\] |
| Traces to | BR IDs, and the future-state element ID |
| Trigger | What causes this behaviour |
| Precondition | What must be true before it executes |
| Behaviour | What the system does, deterministically |
| Data in / out | Inputs consumed, outputs produced |
| Rules invoked | BR- rule catalog IDs |
| Postcondition | State after successful execution |
| Exceptions | Every failure mode and the system's response |
| Audit | What is written to the audit trail |
| Acceptance criteria | Conditions proving it works, written so a tester can execute them |

### Module codes

`CAP` capture and orchestration, `VER` verification and screening, `ACQ` data acquisition, `DEC` decision service, `CSE` case management and authority, `EXC` exception handling, `OFR` offer and documents, `DSB` disbursement and booking, `SEC` security and audit, `INT` interfaces.

### Behaviour must be deterministic

"The system should handle invalid input appropriately" specifies nothing. "On a validation failure the system rejects the submission, returns the failing field and the reason, retains entered data, and writes no application record" specifies something a tester can execute and a developer can build.

The test: could two competent developers read this and build different things? If yes, it is underspecified.

### Exceptions are mandatory, not optional

The exceptions field is where FRDs are routinely thin, and it is where production defects come from. For every FR, state the behaviour when: a required input is missing, an external call times out, an external call errors, the user lacks permission, concurrent modification occurs, and a downstream system rejects the result. "Not applicable" is a valid answer; a blank field is not.

### Acceptance criteria

Written as conditions, not as descriptions. Given a stated precondition, when a stated trigger occurs, then a stated observable outcome. Every criterion must be falsifiable by a tester with no knowledge of the design, because that is who will be executing it.

### Volume note

The FRs that follow are an illustrative specification set covering the main modules at the level of detail an FRD requires. A complete FRD for a loan origination platform typically runs to several hundred FRs. These are the ones that carry the structural decisions — the rest are expansions of the same patterns, and the patterns are what is worth getting right first.

## 4. FR — Application capture and orchestration

### FR-CAP-001 — Create application

**Traces to** BR-INT-001 · **Trigger** Submission of minimum viable application data from any channel · **Precondition** Caller authenticated and authorised for the channel

**Behaviour.** Validates the payload against the canonical application schema. On success creates an application record with a system-generated immutable identifier, sets state to `Draft`, stamps channel, intermediary, campaign and originating user, and returns the identifier. Validation is identical for every channel; no channel-specific schema exists.

**Exceptions.** Schema validation failure returns the failing fields and reasons and creates no record. Duplicate submission of the same idempotency key returns the existing identifier without creating a second record. Customer master unavailable: the application is created without linkage and flagged for later resolution rather than rejected.

**Audit.** Creation event with channel, actor, timestamp, payload hash.

**Acceptance.** Given valid minimum data from each supported channel, when submitted, then applications are created with identical structure, state and validation outcome, distinguishable only by channel attribution.

### FR-CAP-002 — Application state model

**Traces to** BR-INT-001, BR-CTL-001

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Submitted
  Draft --> Abandoned
  Submitted --> InAssessment
  InAssessment --> Referred
  InAssessment --> Approved
  InAssessment --> Declined
  Referred --> Approved
  Referred --> Declined
  Approved --> Offered
  Offered --> Accepted
  Offered --> Lapsed
  Accepted --> Conditions
  Conditions --> Disbursed
  Disbursed --> Booked
  Booked --> [*]
```

**Behaviour.** State transitions occur only through defined system events. No user may set a state directly. Withdrawal by the applicant is permitted from any state before `Booked` and is modelled as a terminating transition from the current state. Every transition writes an audit record carrying the previous state, new state, trigger and actor.

**Exceptions.** An attempted invalid transition is rejected and logged as a defect signal rather than silently ignored — silent rejection hides integration bugs for months.

**Acceptance.** Given an application in each state, when every transition not permitted by the model is attempted, then each is rejected and logged, and the application state is unchanged.

### FR-CAP-003 — Save and resume

**Traces to** BR-INT-005 · **Behaviour.** A `Draft` application persists for a configurable period (`[TBC]` days). Resumption is permitted from any channel by an authenticated applicant or an authorised colleague. Data entered is retained in full. On expiry the application transitions to `Abandoned` and retention rules apply per FR-SEC-004.

**Exceptions.** Resumption after a product or rule change: the application is revalidated against current rules and the applicant informed of any change affecting them, rather than silently continuing under superseded terms.

### FR-CAP-004 — Multi-party application

**Traces to** BR-INT-006 · **Behaviour.** An application supports one or more parties, each with a role (`Primary`, `Joint`, `Guarantor`, `Co-borrower`) and an independent verification, consent and assessment status. Party-level status is tracked separately from application-level status. The application cannot progress past verification until every party's required status is satisfied.

**Exceptions.** A party failing verification does not fail the application automatically; it transitions to a defined handling path determined by that party's role.

**Acceptance.** Given a three-party application where one guarantor fails verification, when assessment is attempted, then the application is held with the specific party and failure identified, not declined wholesale.

### FR-CAP-005 — Concurrent application detection

**Traces to** BR-INT-012 · **Behaviour.** On creation and again on submission, the system checks for other non-terminal applications involving any party. Matches are surfaced to the handling colleague with the other application's identifier, state and product. Handling is determined by a configurable rule, not by the colleague's discretion.

**Acceptance.** Given a party with an in-progress application, when a second application is created for that party, then the match is surfaced before assessment effort is expended.

## 5. FR — Verification, screening, and deduplication

### FR-VER-001 — Verification orchestration

**Traces to** BR-VER-001, BR-VER-002 · **Trigger** Application transitions to `Submitted`, or a new party is added

**Behaviour.** Determines the required verification set per party from the risk tier rule, then invokes the required checks concurrently: electronic identity verification, sanctions and PEP screening, internal watchlist, deduplication, and fraud or device signals. Each check returns pass, refer, or fail with a provider reference retained for audit. Party-level verification status is derived from the combined results per a configurable rule.

**Exceptions.** A provider timeout or error does not fail the party; the check is marked `Unavailable` and the sufficiency rule determines whether verification can complete without it. Retry policy is configurable per provider: `[TBC]` attempts at `[TBC]` intervals.

**Audit.** Every check invocation and response, including failures, with provider reference, timestamp and the rule version that selected the check set.

**Acceptance.** Given a low-risk-tier party with all providers available, when verification runs, then all checks execute concurrently and total elapsed time approximates the slowest single provider rather than their sum.

### FR-VER-002 — Screening adjudication

**Traces to** BR-VER-003, BR-VER-004 · **Behaviour.** A screening hit creates an adjudication task routed to the financial crime queue. The task presents the matched list entry, the matching data, the match score, the party's full record, and any prior adjudication for the same party. The adjudicator records a decision from a controlled list (`True match`, `False positive`, `Requires escalation`) with mandatory rationale. A false positive may be recorded as a persistent discount for that party and list entry, subject to a configurable review period.

**Exceptions.** Escalation routes to a defined role; the application is held, not declined. Where the match triggers a reporting obligation, the obligation workflow is initiated independently of the application outcome and is not visible to customer-facing staff.

**Acceptance.** Given a screening hit, when the adjudicator opens the task, then the match, the underlying data, and prior decisions for that party are all visible without navigating to another system.

### FR-VER-003 — Pre-disbursement re-screening

**Traces to** BR-VER-003, BR-FUL-008 · **Behaviour.** Immediately before disbursement authorisation the system re-executes screening for all parties. A new hit not present at application blocks disbursement and creates an urgent adjudication task. A clear result records the re-screen event and permits release.

**Acceptance.** Given a party clear at application and matching a list entry added subsequently, when disbursement is attempted, then release is blocked and an adjudication task is raised.

### FR-VER-004 — Deduplication

**Traces to** BR-VER-005 · **Behaviour.** Matches party data against the customer master and against in-flight applications using a configurable rule set: fields compared, matching algorithm per field (exact, fuzzy, phonetic), weights and thresholds. Returns match candidates with scores. Above the auto-link threshold the party links to the existing customer; between thresholds a review task is raised; below, a new party is created.

**Configuration.** Fields, algorithms, weights and both thresholds are editable by an authorised business role. Every change is versioned with author, approver and effective date.

**Exceptions.** Where linking would merge parties with conflicting verified identity data, the system raises a review task rather than merging.

**Acceptance.** Given a threshold change by an authorised user, when applied, then the change is versioned and takes effect without a release, and prior decisions retain the threshold version under which they were made.

### FR-VER-005 — Document checklist derivation

**Traces to** BR-VER-006 · **Behaviour.** The required document set is derived by rule from product, segment, party role, employment type, amount band, security type and risk tier. The checklist recalculates automatically when any driving attribute changes, preserving already-satisfied items and clearly identifying newly required ones.

**Exceptions.** Manual addition of a document requirement is permitted with a recorded reason. Manual removal requires authority per FR-CSE-003 and records a reason.

**Acceptance.** Given an application where the requested amount increases across a threshold, when the amount is amended, then the checklist recalculates, retains satisfied items, and identifies the additional requirement without re-requesting what is already held.

## 6. FR — Data acquisition and decision service

### FR-ACQ-001 — Parallel data acquisition

**Traces to** BR-ASM-004 · **Trigger** Eligibility passed and consent captured

**Behaviour.** Determines the required data set by rule, then issues all provider requests concurrently. Each request carries its own timeout, retry policy and circuit-breaker state. Responses are normalised to a canonical structure, so downstream logic is independent of which provider supplied the data. Raw provider responses are retained alongside the normalised form for audit and dispute handling.

**Exceptions.** Timeout marks the item `Unavailable` and proceeds to the sufficiency evaluation. Provider error triggers the configured fallback provider where one exists, otherwise `Unavailable`. An open circuit breaker skips the provider without attempting the call and records the skip.

**Acceptance.** Given five required providers of which one is unresponsive, when acquisition runs, then four results return within their individual timeouts, the fifth is marked `Unavailable`, and total elapsed time does not exceed the configured maximum.

### FR-ACQ-002 — Sufficiency evaluation

**Traces to** BR-ASM-005 · **Behaviour.** On completion of acquisition the sufficiency rule evaluates which data arrived against what the decision requires. Outcomes: `Sufficient` proceeds to decisioning; `Recoverable` triggers retry or an alternative source; `Insufficient` refers the case with reason codes naming the specific missing data.

**Acceptance.** Given a bureau outage, when applications are submitted, then those decidable on available data proceed and those not are referred with the missing data identified — in no case is the application queued indefinitely or failed without explanation.

This FR is what prevents a single provider outage from halting lending. Test it with the provider genuinely unavailable, not with a mocked timeout, because mocked timeouts do not reproduce partial responses or slow degradation.

### FR-DEC-001 — Decision execution

**Traces to** BR-ASM-006, BR-ASM-011 · **Behaviour.** Invokes the decision service with application data, acquired data and product parameters. Decisions evaluate in the sequence defined by the decision requirements graph: eligibility, identity and fraud, affordability, risk grade, credit decision, pricing, conditions. Returns outcome (`Approve`, `Decline`, `Refer`), reason codes, score and band, applicable conditions, indicative pricing, and referral reason where applicable.

A new immutable decision record is created on every invocation, stamped with the rule set version, model version, and a snapshot reference to the input data. Prior decisions are never amended.

**Exceptions.** Decision service unavailable: the application holds and retries per policy; it is never defaulted to an outcome. A rule evaluation error refers the case with a technical reason code and raises a defect alert — it does not approve or decline.

**Audit.** Decision record, rule set version, model version, input snapshot reference, all reason codes, elapsed time.

**Acceptance.** Given an application decided under rule version N, when the rules later change to version N+1, then the original decision remains retrievable with version N's logic and outputs intact.

### FR-DEC-002 — Rule configuration and versioning

**Traces to** BR-ASM-001, BR-ASM-002 · **Behaviour.** Authorised business users author and amend rules in the configured set through a business-facing interface. Every change creates a new version with author, timestamp, rationale and an effective date range. Activation requires approval by a different user holding the approval permission. Prior versions are retained indefinitely and remain retrievable.

**Exceptions.** Self-approval is rejected. Activation of a change whose simulation (FR-DEC-003) has not run is rejected. Overlapping effective dates for the same rule are rejected at authoring, not discovered at execution.

**Acceptance.** Given an authorised author submitting a rule change, when the same user attempts approval, then approval is rejected and the attempt is logged.

### FR-DEC-003 — Rule change simulation

**Traces to** BR-ASM-003 · **Behaviour.** Executes a proposed rule version against a defined historical application population and reports the outcome distribution before and after, the count of applications whose outcome changes, and a drill-down to affected cases. Results are retained against the change record and are visible to the approver.

**Acceptance.** Given a proposed cut-off change, when simulation runs against twelve months of applications, then the approver sees the shift in approve, decline and refer volumes before activation.

FR-DEC-003 is what makes FR-DEC-002 safe. If the platform cannot deliver it, business-owned rules become an operational risk rather than a capability — raise that as a procurement finding rather than accepting the pair unbundled.

### FR-DEC-004 — Re-decisioning on material change

**Traces to** BR-ASM-008 · **Behaviour.** Changes to defined material attributes (amount, term, income, employment, valuation, bureau data, party composition) trigger automatic re-invocation. Materiality is rule-configured, not hard-coded. The new decision supersedes the prior one as current; both remain in history. Where the outcome changes adversely, the case routes for human review rather than auto-declining a previously approved applicant.

**Acceptance.** Given an approved application whose valuation returns below assumption, when the valuation is recorded, then re-decisioning executes automatically and the case routes per the new outcome without manual re-keying.

## 7. FR — Case management, authority, and exceptions

### FR-CSE-001 — Case creation and routing

**Traces to** BR-AUT-004 · **Trigger** A decision outcome of `Refer`, or any event requiring human action

**Behaviour.** Creates a case carrying the referral reason, required authority level, required skill, and priority derived by rule. Routing selects an eligible queue or user by skill match, authority sufficiency, current workload and priority. Cases are offered from a queue rather than pushed to individuals, unless configuration specifies push.

**Exceptions.** No eligible user available: the case holds in queue and escalates on timer. The assigned user becomes unavailable: the case returns to queue after a configurable idle period rather than remaining locked indefinitely.

**Acceptance.** Given a referral requiring an authority level held by two of five available underwriters, when routing executes, then the case is offered only to those two.

### FR-CSE-002 — Case presentation

**Traces to** BR-AUT-005 · **Behaviour.** The case presents, in one view: decision outcome and all reason codes, the data driving each code, the applicant and party records, acquired external data with retrieval timestamps, documents, the applicable policy text for every rule that fired, any requested exceptions, case history, and prior applications by the same parties.

**Acceptance.** Given each of the twelve walkthrough scenarios, when an underwriter decides the case, then no scenario requires navigating outside the case to reach a decision. This is measurable — count the external lookups.

### FR-CSE-003 — Authority enforcement

**Traces to** BR-AUT-001, BR-AUT-002, BR-AUT-003 · **Behaviour.** Before any approval is committed the system evaluates the acting user's effective authority against the case: amount, product, risk grade, security type, and exception types present. Approval beyond authority is prevented, not flagged. Effective authority includes substantive and in-force temporary delegations; expired delegations are excluded automatically.

Where dual approval is required, the second approver must be a different user with sufficient authority, and sees the first decision and rationale. The system permits no configuration in which one user satisfies both.

**Exceptions.** Authority insufficient: the case routes to the next qualifying level with the attempt recorded. Delegation expired mid-case: authority recalculates at the point of approval, not at assignment.

**Audit.** Every authority evaluation, including the rejections.

**Acceptance.** Given a user whose delegation expired after case assignment, when approval is attempted, then it is rejected on current effective authority and the case re-routes.

### FR-EXC-001 — Exception request

**Traces to** BR-AUT-007 · **Behaviour.** An exception is created as a structured record: type from a controlled list, the policy rule being deviated from, quantum where applicable, requester, rationale (mandatory), and supporting evidence. Multiple exceptions may attach to one application, each independently routed and decided. The decision cannot be committed while any attached exception is undecided.

**Exceptions.** An exception type not on the list cannot be created; the list is configurable by Credit, and additions are versioned. This is deliberate — a free-text escape hatch defeats FR-EXC-003.

### FR-EXC-002 — Exception routing and approval

**Traces to** BR-AUT-008 · **Behaviour.** Required approval authority is derived from exception type and quantum by configurable rule. The requester cannot select or influence the approver. Approval, rejection, or approval-with-amendment is recorded with rationale. Where multiple exceptions attach, the governing authority is the highest required across them, not each handled separately.

**Acceptance.** Given an application with two exceptions requiring different authority levels, when routed, then approval is sought at the higher level for both, and the requester cannot route to the lower.

### FR-EXC-003 — Exception reporting

**Traces to** BR-AUT-009 · **Behaviour.** Exception data is available for reporting by type, product, requester, approver, outcome, and period. Exception-flagged applications remain identifiable after booking so that subsequent portfolio performance can be analysed against exception type.

**Acceptance.** Given twelve months of booked lending, when performance is analysed, then arrears rates are comparable between exception-approved and non-exception lending, by exception type.

This acceptance criterion requires the exception flag to survive into the core banking record or a linked data store. It is a data-model requirement disguised as a reporting one, and it is the reason FR-EXC-001 insists on structure — if it is missed here, the analysis is impossible later and nobody discovers that until they try.

## 8. FR — Offer, documents, and e-signature

### FR-OFR-001 — Offer generation

**Traces to** BR-FUL-001 · **Trigger** Application transitions to `Approved`

**Behaviour.** Assembles the offer from a versioned template, populated with approved terms, pricing, fees, conditions and prescribed disclosures. The template version used is recorded against the application. Regulated content blocks are locked and cannot be altered by the assembling process or by any user.

**Exceptions.** A required data element missing from the template population blocks generation and raises a defect alert rather than producing a document with a gap. A template with no approved active version for the product blocks generation and escalates.

**Audit.** Document generated, template version, the exact rendered output retained, timestamp.

**Acceptance.** Given an offer issued under template version N, when the template is later revised, then the document the applicant received remains retrievable exactly as issued.

### FR-OFR-002 — Offer delivery and evidencing

**Traces to** BR-FUL-002, BR-CTL-007 · **Behaviour.** Delivers via the applicant's elected channel, recording method, address or identifier, timestamp, and delivery confirmation where the channel provides one. Non-delivery triggers a defined retry and fallback. The evidence record is sufficient to demonstrate what was sent, when, and to whom.

**Exceptions.** Delivery failure after retries routes to a colleague for alternative delivery; the offer validity clock behaviour on failed delivery must be defined: `[TBC]`.

### FR-OFR-003 — Offer validity and lapse

**Traces to** BR-FUL-004 · **Behaviour.** A validity timer starts at delivery confirmation. Reminders issue at configured intervals before expiry. At expiry the application transitions to `Lapsed` automatically. A lapsed offer cannot be accepted; reinstatement requires re-decisioning per FR-DEC-004, because the data it was based on has aged.

**Acceptance.** Given an offer reaching its validity end, when the applicant attempts acceptance one minute after expiry, then acceptance is rejected and re-decisioning is required.

### FR-OFR-004 — Acceptance and e-signature

**Traces to** BR-FUL-003 · **Behaviour.** Captures acceptance with signatory identity bound to the verified party record, the document version signed, timestamp, method, and the signature evidence package. Each party on a multi-party application signs independently; the application progresses only when all required signatures are captured.

**Exceptions.** Partial signature: the application holds with outstanding signatories identified and chased on timer. A signatory declining terminates the application through a defined path, not by abandonment. Where e-signature is not legally sufficient for a product or jurisdiction, a wet-signature path is available with equivalent evidencing — this depends on assumption A-05.

**Acceptance.** Given a joint application, when one party signs, then the application holds with the outstanding party identified, and the signed party's evidence is retained independently.

### FR-OFR-005 — Post-offer amendment

**Traces to** BR-FUL-005 · **Behaviour.** An applicant request to change amount, term or structure after offer creates an amendment, invalidates the outstanding offer, triggers re-decisioning per FR-DEC-004, and on a favourable outcome generates a new offer with a new validity period. No re-application and no manual re-keying.

**Acceptance.** Given an applicant reducing the requested amount after offer, when the amendment is submitted, then re-decisioning and offer regeneration occur automatically and the original offer is marked superseded rather than deleted.

### FR-OFR-006 — Conditions precedent tracking

**Traces to** BR-FUL-006 · **Behaviour.** Each condition is an individually tracked item with type, description, owner (applicant, bank, or third party), evidence requirement, due date and status. Satisfaction requires the specified evidence, verified by the role designated for that condition type. Progress is visible to the applicant for conditions they own. Outstanding conditions chase automatically on their own schedules.

**Exceptions.** A condition that cannot be satisfied routes for a waiver decision under FR-CSE-003 authority, or terminates the application through a defined path. A condition outstanding beyond its due date escalates.

**Acceptance.** Given an application with five conditions of which three are applicant-owned, when the applicant views their status, then they see the three they own with specific descriptions of what is required, not a generic pending indicator.

## 9. FR — Disbursement and core banking integration

### FR-DSB-001 — Pre-disbursement gate

**Traces to** BR-FUL-007, BR-FUL-008 · **Trigger** Request to authorise disbursement

**Behaviour.** Evaluates a mandatory gate before release: all conditions precedent satisfied or formally waived, all parties' signatures captured, re-screening executed and clear per FR-VER-003, security perfected where applicable, and the disbursement instruction validated. Any failure blocks release and states which check failed.

**Exceptions.** No override of the gate as a whole. Individual condition waivers occur upstream under FR-OFR-006 with recorded authority — the gate itself evaluates the resulting state and is not itself overridable. This distinction matters: a gate that can be overridden is advice.

**Acceptance.** Given an application with one unsatisfied condition, when disbursement is attempted, then release is blocked, the specific condition is named, and no partial action occurs.

### FR-DSB-002 — Release authorisation

**Traces to** BR-FUL-009 · **Behaviour.** Release requires authorisation by a user holding disbursement authority who did not approve the credit decision. The system enforces this independently of configuration — there is no setting permitting the same user to do both.

**Exceptions.** Where no eligible authoriser is available, the request queues and escalates. It does not fall back to the credit approver.

**Audit.** Authorisation event with user, authority basis, amount, destination, and the credit approver identity for the segregation check.

**Acceptance.** Given the credit approver also holding disbursement authority, when they attempt to authorise release on their own approved case, then it is rejected and logged.

### FR-DSB-003 — Core banking booking

**Traces to** BR-FUL-010 · **Behaviour.** Transmits the complete loan record to core banking: parties, product, amount, rate, term, schedule, fees, security, and the origination reference. Every field is mapped; no field requires manual entry. The mapping is documented, versioned and independently testable.

**Exceptions.** Core banking unavailable: the request queues with defined retry; the application state reflects pending booking rather than completion. Core banking rejects: the rejection reason is captured, the case routes to an owned resolution queue, and no funds are released. Partial booking: detected by reconciliation per FR-DSB-004 and either completed or reversed by a defined compensating action. Batch cut-off missed: the case is identified and carried to the next window with the delay visible, not silently held.

**Acceptance.** Given core banking returning a rejection, when booking is attempted, then the loan is not booked, no funds move, the reason is captured, and the case appears in the resolution queue within `[TBC]` minutes.

### FR-DSB-004 — Post-booking reconciliation

**Traces to** BR-FUL-011 · **Behaviour.** After every booking the system compares the core banking record against the approved terms field by field. Matches close the application as `Booked`. Any discrepancy creates a break record routed to an owned queue with the differing fields identified. Reconciliation runs on every booking, not as a periodic sweep.

**Acceptance.** Given a booking where the rate differs from approved terms by any amount, when reconciliation runs, then a break is raised naming the field, the approved value and the booked value.

### FR-DSB-005 — Payment execution

**Traces to** BR-FUL-012 · **Behaviour.** Executes the disbursement instruction through the payment channel appropriate to the method and destination. Payment status is tracked to confirmation. The loan is not considered complete until both booking and payment are confirmed.

**Exceptions.** Payment rejection (closed account, invalid details, limits) captures the reason, holds the case, and notifies both the applicant and the owning colleague. A booked loan with a failed payment is an explicit state requiring resolution, not an error — model it, because it occurs.

### FR-DSB-006 — Repayment setup

**Traces to** BR-FUL-014 · **Behaviour.** Establishes the repayment schedule and collection instruction as part of booking. First repayment date derives by rule from disbursement date and product terms. Instruction setup failure is surfaced before the application closes.

**Acceptance.** Given a disbursement where the collection instruction fails validation, when booking completes, then the application does not close as successful and the failure is visible to an owner.

## 10. Data requirements and interfaces

### Core entities

| Entity | Key attributes | System of record | Retention |
| --- | --- | --- | --- |
| Application | ID, product, channel, state, amount, term, created, attribution | Origination | \[TBC\] |
| Party | ID, type, identity data, contact, verification status | Customer master | \[TBC\] |
| Application-party | Role, consent, party-level status | Origination | \[TBC\] |
| Decision | ID, outcome, reason codes, score, rule version, model version, input snapshot | Decision service | \[TBC\], immutable |
| Acquired data | Provider, request, raw response, normalised form, timestamp, validity | Origination | \[TBC\] |
| Document | Type, source, status, extracted data, evidence of acceptance | Document services | By type |
| Case | Type, referral reason, assignment, authority required, status, SLA | Case management | \[TBC\] |
| Exception | Type, rule deviated from, quantum, requester, approver, outcome, rationale | Origination | Life of loan + \[TBC\] |
| Condition | Type, owner, evidence requirement, status, waiver | Origination | \[TBC\] |
| Offer | Template version, terms, delivery evidence, validity, signature evidence | Origination | \[TBC\] |
| Audit event | Actor, action, timestamp, before/after, rule version | Audit store | \[TBC\], immutable |

### Data principles

One system of record per entity, stated above; every other holding is a copy and is labelled as such. Reference data (products, rules, reason codes, exception types, document types) is versioned with effective dating, never overwritten. Every decision retains a snapshot reference to its inputs — a decision that cannot reproduce its inputs cannot be explained, and BR-ASM-011 then fails.

The decision record is immutable. Re-decisioning creates a new record. Nothing amends a prior decision.

### Interface inventory

| ID | Interface | Direction | Mode | Criticality | Failure behaviour |
| --- | --- | --- | --- | --- | --- |
| INT-01 | Credit bureau | Out/in | Sync | High | Timeout to sufficiency rule (FR-ACQ-002) |
| INT-02 | Sanctions and PEP screening | Out/in | Sync | Critical | No bypass; application holds |
| INT-03 | Identity verification | Out/in | Sync | High | Fallback to documentary route |
| INT-04 | Fraud and device intelligence | Out/in | Sync | Medium | Proceed without; flag |
| INT-05 | Income or bank data | Out/in | Async | Medium | Fallback to documentary income |
| INT-06 | Collateral valuation | Out/in | Async | High (secured) | Case holds; SLA escalation |
| INT-07 | Customer master | Bi | Sync | High | Degrade to unlinked application |
| INT-08 | Core banking booking | Out/in | \[TBC\] | Critical | Queue and retry; never silent |
| INT-09 | Payments | Out/in | Sync | Critical | Explicit failed-payment state |
| INT-10 | Document generation | Out/in | Sync | High | Block issuance; no partial document |
| INT-11 | E-signature | Out/in | Async | High | Fallback path per A-05 |
| INT-12 | Customer communications | Out | Async | Medium | Retry; evidence of failure retained |
| INT-13 | Data warehouse | Out | Batch | Medium | Replay on failure |

### Per-interface specification

Each interface requires: endpoint and protocol, authentication, request and response schema, field mapping to canonical entities, synchronous timeout, retry policy, circuit breaker thresholds, idempotency handling, error code mapping, volume and peak concurrency, contractual rate limits, and the Postman collection reference holding real captured payloads.

That last item matters more than it sounds. Published interface specifications in banking are frequently out of date; the actual payload is not. Capture them during design and commit them, rather than reconstructing from documentation during build.

### Data migration

`[TBC]` — in-flight applications at cutover are the hard part. Decide and specify: which states migrate, which complete on the legacy platform, how a part-decided application is represented in the new system, and whether historic decisions migrate or remain queryable in place for the retention period. This is routinely left until implementation planning and routinely becomes a critical-path problem.

## 11. Roles, audit, and behaviour under failure

### FR-SEC-001 — Role model

**Traces to** BR-CTL-003, BR-CTL-004 · **Behaviour.** Permissions are granted to roles, never to individuals. A user may hold multiple roles subject to conflict rules. Conflicting role pairs are defined and enforced at assignment, not detected afterwards.

| Role | Can | Cannot |
| --- | --- | --- |
| Application handler | Create, amend, submit applications | Approve, authorise release |
| Underwriter | Decide referred cases within authority | Approve own exception requests, authorise release |
| Senior underwriter | As above, higher authority, approve exceptions within limit | Authorise release |
| Credit policy author | Author rule changes, run simulation | Approve rule changes |
| Credit policy approver | Approve rule changes | Author rule changes |
| Financial crime analyst | Adjudicate screening hits | Decide credit, authorise release |
| Loan operations | Verify conditions, prepare disbursement | Approve credit, authorise release |
| Disbursement authoriser | Authorise release of funds | Approve credit on the same application |
| Administrator | Manage users, roles, reference data | Act on applications; approve anything |

The administrator exclusion is deliberate and routinely violated in practice. An administrator who can also approve has unconstrained authority and defeats every control above.

### FR-SEC-002 — Audit trail

**Traces to** BR-CTL-001, BR-CTL-002 · **Behaviour.** Every state change, decision, data amendment, permission use, authority evaluation (including rejections), rule change and document issuance writes an immutable audit record: actor, action, timestamp, before and after values, rule and model version where applicable, and source system or channel. No role, including administrator, can amend or delete audit records.

**Acceptance.** Given any booked application, when reconstruction is attempted, then every decision is reproducible with the exact rule version, model version and input data that produced it.

### FR-SEC-003 — Override logging

**Traces to** BR-CTL-005 · **Behaviour.** Every manual override of an automated outcome captures the automated outcome, the manual outcome, the acting user, their authority basis, and a mandatory reason from a controlled list plus free text. Overrides are reportable by user, rule and frequency.

### FR-SEC-004 — Retention and disposal

**Traces to** BR-CTL-014 · **Behaviour.** Retention is applied per data type and application outcome, with disposal executed automatically and evidenced. Legal hold suspends disposal for identified records. Disposal of a record under hold is prevented.

### Behaviour under failure — system-wide

These rules apply to every FR and override any local specification that contradicts them.

| Condition | Required behaviour |
| --- | --- |
| Any external service unavailable | Defined degraded behaviour; never an undefined state, never a silent default to approve |
| Decision service unavailable | Applications hold and retry; no outcome is assumed |
| Screening unavailable | No bypass under any circumstance; application holds |
| Core banking unavailable | Queue with retry; application state reflects pending booking |
| Partial transaction failure | Compensating action defined; no half-completed state persists |
| Concurrent modification | Optimistic locking with a clear message; last-write-wins is not acceptable on an application |
| Audit write failure | The business transaction fails. An unaudited action must not complete. |

The last row is the one implementations get wrong, usually for performance reasons. An action that completes without its audit record breaks BR-CTL-001 and BR-CTL-002, and the failure is invisible until someone needs the record. State it explicitly in the FRD so it is not quietly optimised away during build.

## 12. Non-functional requirements and traceability

### NFRs

Every figure below is `[TBC]` and must come from the discovery volumetrics and a business decision, not from a vendor's standard table. An NFR nobody can justify will be the first thing negotiated away during build.

| ID | Requirement | Target | Measured | Source |
| --- | --- | --- | --- | --- |
| NFR-01 | Application submission response | \[TBC\] | P95 | Applicant abandonment data |
| NFR-02 | Decision service response, data available | \[TBC\] | P95 | Journey design |
| NFR-03 | End-to-end automated decision, including acquisition | \[TBC\] | P95 | OBJ-01 |
| NFR-04 | Case list and case open | \[TBC\] | P95 | Underwriter productivity |
| NFR-05 | Service availability, business hours | \[TBC\] | Monthly | Cost of outage |
| NFR-06 | Service availability, outside business hours | \[TBC\] | Monthly | Digital channel hours |
| NFR-07 | Peak throughput, applications per hour | \[TBC\] | Sustained | Volumetrics peak |
| NFR-08 | Concurrent users by role | \[TBC\] | Peak | Operating model |
| NFR-09 | Recovery time objective | \[TBC\] | Tested | BCP |
| NFR-10 | Recovery point objective | \[TBC\] | Tested | BCP |
| NFR-11 | Audit record retention | \[TBC\] | — | Regulatory |
| NFR-12 | Decision reconstruction period | \[TBC\] | — | Regulatory |
| NFR-13 | Encryption at rest and in transit | \[TBC\] | Verified | Security policy |
| NFR-14 | Accessibility standard, customer channels | \[TBC\] | Audited | Regulatory |
| NFR-15 | Rule change activation time | \[TBC\] | — | BR-ASM-001 |

### The NFRs that are business requirements in disguise

NFR-11, NFR-12 and NFR-15 are not technical preferences. NFR-11 and NFR-12 are regulatory obligations and belong in BRD section 13 as well. NFR-15 determines whether BR-ASM-001 delivers anything — a rule change that takes a week to activate is not business ownership, it is a slower release.

NFR-05 and NFR-06 need a quantified cost of outage behind them. "Four nines" chosen without that number is an expensive arbitrary commitment, and it is the NFR most likely to drive infrastructure cost.

### Business continuity

`[TBC]` — the manual fallback when the platform is unavailable. Most banks have one on paper that has not been exercised in years. Specify what can be done manually, by whom, at what volume, and how work re-enters the system on recovery. Then test it, because a fallback that has not been exercised is a document, not a capability.

### Traceability

Every FR traces upward to a BR and a future-state element, and downward to test cases. The matrix is generated from the IDs, not maintained by hand.

```mermaid
flowchart LR
  G[Gap<br/>GAP-###] --> B[Business req<br/>BR-###]
  F[Future element<br/>FS-###] --> R[Functional req<br/>FR-###]
  B --> R
  R --> T[Test case<br/>UAT-###]
  C[Control<br/>CTL-###] --> T
  X[Business rule<br/>BR-rule-###] --> T
```

### Coverage rules for UAT scope

Derive test scope arithmetically rather than by judgement:

- Every FR acceptance criterion is at least one test case
- Every exception listed in an FR is a negative test case
- Every business rule gets a true case, a false case, and boundary cases
- Every control in BRD section 13 gets a dedicated test, traced from the control not the requirement
- Every state transition in FR-CAP-002 is tested, including the invalid ones
- Every interface failure mode in section 11 is tested with the real failure, not a mock

Priority order when time runs short: controls and regulatory obligations, then authority and segregation, then exception paths, then the happy path. Most UAT plans invert this and run out of time before reaching exceptions, which is exactly where production defects originate.

### Orphan check before approval

Run both directions. An FR with no parent BR is unsourced scope. A BR with no child FR is a requirement nobody specified — and it will be discovered missing during UAT, when it is expensive. Neither should survive to sign-off.
