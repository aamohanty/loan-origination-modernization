# Business Requirements Document — Loan Origination & Approval Modernization

Oct 1, 2026 · Owner: Adarsh Mohanty · Audience: sponsor, credit, operations, compliance, distribution

## 1. How to use this document

This is an authored BRD structure with the requirement content written out for loan origination. It is not your BRD yet. Every requirement below is drafted from how origination works in general, not from your discovery findings — because discovery has not run. Treat each one as a candidate: keep it, amend it, or delete it against your own evidence, and delete the ones you cannot source.

The Standards & Governance tab explains the sequencing problem in full and how to write requirements that survive review. Read it before editing this tab.

Anything marked `[TBC]` requires a figure, name, or decision from your organisation. Leaving a `[TBC]` in a document presented for approval is a defect.

### Document control

| Field | Value |
| --- | --- |
| Document | Business Requirements Document |
| Programme | Core Banking Loan Origination & Approval System Modernization |
| Version | 0.1 Draft |
| Author | Lead Business Systems Analyst |
| Status | Draft — not for approval |
| Source artifacts | As-is process maps, business rules catalog, gap register, future-state design |

### Version history

| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 0.1 | \[TBC\] | \[TBC\] | Initial draft |

### Approval

Approval means the signatory agrees these are the business requirements their function will be held to, and that they have read the sections relevant to them. It does not mean the requirements are achievable within the budget — that is the programme's judgement, not theirs.

| Role | Name | Sections owned | Signature | Date |
| --- | --- | --- | --- | --- |
| Programme Sponsor | \[TBC\] | All |  |  |
| Head of Credit | \[TBC\] | 9, 10, 13 |  |  |
| Head of Operations | \[TBC\] | 8, 11 |  |  |
| Head of Distribution | \[TBC\] | 7 |  |  |
| Compliance Officer | \[TBC\] | 12, 13 |  |  |
| Chief Risk Officer delegate | \[TBC\] | 10, 13, 14 |  |  |
| Enterprise Architect | \[TBC\] | 4, 14 |  |  |

Assign section ownership explicitly rather than circulating the whole document to everyone. A reviewer given the whole thing reads none of it; a reviewer given three sections they own reads three sections.

## 2. Executive summary

The bank will replace its loan origination platform to reduce turnaround time, raise straight-through processing, move credit policy into business-owned configuration, and strengthen the control environment. This document states what the business requires. It does not state how the system will deliver it — that is the FRD.

### The case in four numbers

These are the figures that justify the programme. Each must come from the discovery baseline, not from an industry benchmark, and each becomes a post-implementation measure.

| Measure | Current | Target | Source |
| --- | --- | --- | --- |
| Median application-to-decision turnaround | \[TBC\] | \[TBC\] | Discovery volumetrics |
| Straight-through decision rate | \[TBC\] | \[TBC\] | Decision path distribution |
| Manual touchpoints per application | \[TBC\] | \[TBC\] | Discovery touchpoint analysis |
| Credit policy change lead time | \[TBC\] | \[TBC\] | Credit policy change log |

The fourth measure is the one most often omitted and arguably the most valuable over the platform's life. If credit policy currently takes a release cycle to change, the organisation is running yesterday's risk appetite permanently.

### What is being asked for

1. One origination journey serving every channel, rather than a separate process per channel.
2. Credit decisioning as a configurable service, with policy owned and changed by Credit under governance rather than by IT under a release.
3. External data acquired in parallel rather than in sequence, with defined behaviour when a provider is slow or unavailable.
4. Exceptions and deviations managed as structured, routed, auditable objects rather than as free text and informal escalation.
5. Straight-through booking into core banking with automated reconciliation, eliminating re-keying.
6. Every control and regulatory obligation in the current environment preserved or strengthened, with evidence.

### What is explicitly not being asked for

Automation for its own sake. The target straight-through rate is a risk appetite decision owned by Credit and Risk, stated in section 3, and the design serves that number rather than maximising it.

### Decisions required to finalise this document

| Decision | Owner | Needed by |
| --- | --- | --- |
| Straight-through processing target per product | Credit / Risk | Before FRD |
| Which rules are business-configurable | Credit policy + Architecture | Before FRD |
| Product and channel scope for phase 1 | Sponsor | Before FRD |
| Platform position: package, custom, or undecided | Sponsor + Architecture | Before FRD |
| Jurisdiction and regulatory regime in scope | Compliance | Before section 13 can be completed |

## 3. Business context and objectives

### Problem statement

The current origination platform constrains the business in four ways. Each is stated as a problem with evidence, not as a complaint; where the evidence is marked `[TBC]` the statement is not yet defensible and must not be presented as fact.

1. **Turnaround is uncompetitive and largely queue time.** Median application-to-decision is `[TBC]` days against a market expectation of `[TBC]`. Discovery analysis attributes `[TBC]`% of elapsed time to waiting rather than work, meaning the constraint is process design rather than underwriter capacity.
2. **Credit policy cannot be changed at the speed the risk environment moves.** Policy changes require a software release, with a lead time of `[TBC]`. Credit therefore operates with policy that lags its own risk appetite.
3. **Manual effort is concentrated on work that is not judgement.** `[TBC]` manual touchpoints per application, of which discovery identified `[TBC]`% as rule application or data re-entry rather than credit judgement.
4. **The control environment depends on people noticing.** `[TBC]` of the controls in the origination risk and control self-assessment are manual and detective. Open audit findings: `[TBC]`.

### Business objectives

Each objective has a measure and an owner. An objective without a measure is a slogan and will not survive post-implementation review.

| ID | Objective | Measure | Baseline | Target | Owner |
| --- | --- | --- | --- | --- | --- |
| OBJ-01 | Reduce time to decision | Median and P90 application-to-decision | \[TBC\] | \[TBC\] | Operations |
| OBJ-02 | Increase straight-through decisioning within risk appetite | % decided without human touch, by product | \[TBC\] | \[TBC\] | Credit |
| OBJ-03 | Move credit policy to business ownership | Policy change lead time; % of rules business-configurable | \[TBC\] | \[TBC\] | Credit policy |
| OBJ-04 | Reduce cost to originate | Fully loaded cost per booked loan | \[TBC\] | \[TBC\] | Finance |
| OBJ-05 | Strengthen the control environment | % of controls automated and preventive; open audit findings closed | \[TBC\] | \[TBC\] | Risk |
| OBJ-06 | Improve applicant experience | Application completion rate; status enquiry contact volume | \[TBC\] | \[TBC\] | Product |
| OBJ-07 | Enable product and channel change without release | Time to launch a product variant | \[TBC\] | \[TBC\] | Product |

### Objectives in tension

State these explicitly rather than letting them surface as disputes during design.

- **OBJ-02 against OBJ-05.** Higher automation removes the implicit controls that manual review provides. The design must replace them, and the control mapping is how that is evidenced.
- **OBJ-01 against credit quality.** Faster decisions are only an improvement if loss rates hold. Portfolio performance is a guardrail measure, not an objective — monitored, not optimised.
- **OBJ-04 against OBJ-06.** Cost reduction through self-service shifts effort to the applicant. Acceptable for some segments, not others. Segment-level completion rates are the check.
- **OBJ-07 against control.** Faster configuration change means more change. Rule governance (section 12) is what makes speed safe rather than reckless.

### Strategic alignment

`[TBC]` — reference the specific organisational strategy, digital agenda, or regulatory remediation plan this programme serves. If none can be named, the programme has a funding justification but not a strategic one, and that is worth knowing now.

## 4. Scope

### Process scope

In scope: first customer contact through to loan booked in core banking and first repayment instruction established.

Out of scope: servicing, variation and restructure, arrears and collections, recovery, and customer offboarding. Interfaces to those domains are in scope; the domains themselves are not.

### Product and channel scope

| Dimension | Phase 1 | Later phase | Out |
| --- | --- | --- | --- |
| Products | \[TBC\] | \[TBC\] | \[TBC\] |
| Channels | \[TBC\] | \[TBC\] | \[TBC\] |
| Segments | \[TBC\] | \[TBC\] | \[TBC\] |
| Jurisdictions / entities | \[TBC\] | \[TBC\] | \[TBC\] |

### Origination types — confirm each explicitly

These are routinely assumed in and discovered out, or the reverse, late enough to hurt.

| Type | In scope | Note |
| --- | --- | --- |
| New-to-bank application | \[TBC\] |  |
| Existing customer, new facility | \[TBC\] | Different pre-fill and verification profile |
| Top-up or further advance | \[TBC\] | Reuses origination rails, different rules |
| Refinance or balance transfer | \[TBC\] |  |
| Pre-approved and pre-qualified offers | \[TBC\] | Bypasses parts of assessment; own disclosure obligations |
| Joint, guarantor, co-borrower | \[TBC\] | Shapes the data model; assume multi-party unless ruled out |
| Broker or intermediary originated | \[TBC\] | Distinct intake, fraud profile, commission logic |
| Staff and related-party lending | \[TBC\] | Distinct authority and conflict controls |

### Functional scope

In: application capture and orchestration, identity and screening, document capture, external data acquisition, credit decisioning and rule execution, case management and work allocation, delegated authority enforcement, exception management, pricing, offer and document generation, e-signature, conditions management, disbursement, core banking booking, reconciliation, audit and reporting.

Out: customer master data management (consumed, not owned), core banking account servicing, general ledger, scorecard development (consumed, not built), and the regulatory reporting engine (fed, not replaced).

### Phasing principle

If delivery is phased, phase by product or channel rather than by capability. A phase that delivers half the capability for all products leaves the organisation running two processes for everything. A phase that delivers full capability for one product leaves one clean migration and a repeatable pattern.

This has a consequence worth stating to the sponsor now: phase 1 must include the full control and compliance capability, because a product cannot go live with partial controls. Capability-based phasing that defers controls to phase 2 is not a viable plan.

### Explicitly deferred

`[TBC]` — list anything the business wants but is not in this programme, with the reason and the phase it is deferred to. An empty list here usually means the deferred items are hiding in stakeholders' expectations instead.

## 5. Stakeholders and governance

| Stakeholder | Interest | Requirement sections owned | Approval right |
| --- | --- | --- | --- |
| Programme sponsor | Benefits, cost, timeline | All | Final |
| Head of Credit | Risk appetite, policy ownership, decision quality | 9, 10, 13 | Yes |
| Credit policy manager | Rule authoring, configurability, governance | 9, 10 | Contributes |
| Chief Underwriter | Underwriting workflow, authority, referral quality | 10 | Yes |
| Head of Operations | Processing efficiency, capacity, fulfilment | 8, 11 | Yes |
| Head of Distribution | Channel capability, intake, broker experience | 7 | Yes |
| Digital product owner | Applicant journey, completion, self-service | 7 | Contributes |
| Compliance officer | Regulatory obligations, disclosures, evidencing | 12, 13 | Yes, veto on 13 |
| AML / financial crime lead | Screening, dedupe, reporting triggers | 8, 13 | Yes on scope |
| Chief Risk Officer delegate | Control environment, risk acceptance | 10, 12, 13, 14 | Yes, veto on 13 |
| Model risk | Scorecard governance, monitoring, explainability | 9 | Contributes |
| Data privacy officer | Consent, retention, purpose limitation | 8, 12 | Yes on data |
| Internal audit | Auditability, open findings | 12 | Advisory |
| Finance | Pricing, fees, cost model, benefits | 11, 15 | Contributes |
| Enterprise architect | Integration, data, feasibility | 4, 14 | Yes on feasibility |
| Legal | Documentation, enforceability, e-signature | 11 | Yes on 11 |

### Governance

| Forum | Purpose | Frequency | Decides |
| --- | --- | --- | --- |
| Design authority | Requirement disputes, scope interpretation, trade-offs | Weekly | Requirement content and priority |
| Credit policy forum | Rule content, thresholds, configurability boundary | Fortnightly | Decision logic |
| Steering committee | Scope, budget, timeline, risk acceptance | Monthly | Programme-level |
| Risk and compliance review | Control adequacy, regulatory sufficiency | At milestones | Veto on 13 |

### Two points on governance that matter more than the table

**The veto rights are real.** Compliance and Risk can block a requirement set that removes a control, and they should be able to. Everyone else negotiates. Making this explicit in advance prevents a late discovery that a signed BRD is unacceptable to Risk.

**The design authority must be a person, not the forum.** A weekly forum resolves things weekly. Requirements work generates several disputes a day, most of them small. One named person with authority to settle them between meetings is the difference between an eight-week BRD and a sixteen-week one. Name them here: `[TBC]`.

## 6. Requirement conventions

### Format

Every business requirement is stated as: **the business must be able to \[capability\], so that \[outcome\]**, with acceptance criteria that make it testable. Requirements state capability and outcome. They do not state screens, systems, or technical mechanisms — those belong in the FRD.

### Identifiers

`BR-[domain]-[nnn]`. Domains: `INT` intake, `VER` verification and documents, `ASM` assessment and decisioning, `AUT` authority and exceptions, `FUL` fulfilment and disbursement, `CTL` controls, compliance and reporting.

IDs are permanent. A deleted requirement's ID is retired, never reused. Reused IDs break traceability silently and the failure is nearly impossible to find later.

### Priority

| Level | Meaning |
| --- | --- |
| Must | Phase 1 cannot go live without it. Regulatory and control requirements are always Must. |
| Should | Significant value, but go-live is possible without it. Needs a stated workaround. |
| Could | Desirable. First to be cut. |
| Won't (this phase) | Agreed out, recorded so it is not re-raised |

If more than roughly 60% of requirements are Must, the prioritisation has not been done — it has been avoided. Force the question: what would actually happen on day one without this?

### Requirement attributes

Each requirement carries: ID, statement, rationale, priority, source (gap ID, finding ID, or regulatory obligation), owner, acceptance criteria, and linked business rules. A requirement with no source is one somebody wanted rather than one evidence supports — and it will be the first thing challenged in review.

### What a requirement is not

- Not a solution. "The system shall provide a dashboard" is a design decision wearing a requirement's clothes. The requirement is the information need.
- Not a process step. Process belongs in the future-state model, referenced from here.
- Not a rule. "Applicants under 18 are ineligible" is a business rule, held in the rules catalog with its own ID and governance, referenced from the requirement. Rules change on a different cycle from requirements, which is exactly why they live apart.
- Not a wish. If nobody can state what breaks without it, it is not a requirement.

### A note on the content that follows

The requirements in sections 7 to 12 are drafted from how loan origination generally works. They are a starting set to amend against your evidence, not findings. Each carries `[source: TBC]` until you can point at a gap ID or an obligation. Requirements that reach approval still carrying `[source: TBC]` are requirements nobody can defend when they are challenged during build — and they will be challenged, usually when they turn out to be expensive.

## 7. Intake, channels, and application capture

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-INT-001 | Capture an application through any supported channel into a single application record with one state model and one validation standard | Must | The same application is created, validated and stated identically whichever channel originates it; no channel-specific application record exists |
| BR-INT-002 | Give an applicant an indicative eligibility outcome before full application effort, without a hard credit enquiry | Must | Eligibility outcome returned on minimum data; enquiry recorded as soft; outcome and its basis retained |
| BR-INT-003 | Decline ineligible applicants at the earliest point the data supports, with reason | Must | Knockout rules evaluate on minimum data; applicant informed with a reason code; no further assessment effort expended |
| BR-INT-004 | Pre-populate known data for existing customers and require explicit confirmation rather than silent acceptance | Must | Pre-filled fields visibly marked; applicant confirms or amends; amendments recorded against the customer record for review |
| BR-INT-005 | Allow an application to be saved and resumed within a defined period, across channels and devices | Should | Partially complete application retrievable for \[TBC\] days; resumption possible in a different channel from origination |
| BR-INT-006 | Support multiple parties on one application: joint applicants, guarantors, co-borrowers | Must | Each party held as a distinct record with a stated relationship and role; per-party consent, verification and assessment supported |
| BR-INT-007 | Capture applicant consents with wording version, timestamp, channel and evidence | Must | Each consent retrievable with the exact wording presented at the time; evidence survives wording changes |
| BR-INT-008 | Allow intermediaries to submit applications with the same validation applied as direct channels | \[TBC\] | Broker-submitted applications pass identical validation; submission quality measurable by intermediary |
| BR-INT-009 | Show an applicant the status of their application and what is required from them next | Should | Status visible without contacting the bank; outstanding actions stated specifically, not generically |
| BR-INT-010 | Treat an abandoned application under a defined retention and closure rule | Must | Automatic closure after \[TBC\]; retention and deletion applied per the data policy without manual intervention |
| BR-INT-011 | Capture the channel, intermediary, campaign and branch attribution on every application | Should | Attribution recorded at creation and immutable thereafter; reportable |
| BR-INT-012 | Detect at intake that an applicant has another application in progress | Must | Concurrent applications surfaced before assessment effort; defined handling applied rather than left to whoever notices |

### Notes on this section

**BR-INT-002 and BR-INT-003 are the ones distribution will resist.** Early hard decline protects assessment cost and applicant time, but it removes the relationship manager's ability to manage a decline conversation. That is a legitimate commercial position and it needs resolving by the sponsor, not designed around. Record the decision in the design decision log.

**BR-INT-006 is load-bearing for the data model.** If multi-party is deferred, the data model is built single-party and retrofitting it later is a rebuild, not a change. Decide it now even if the capability ships later.

**BR-INT-008 priority is `[TBC]` deliberately** — it depends on the broker channel scope decision in section 4.

## 8. Verification, screening, and documents

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-VER-001 | Verify applicant identity electronically where possible, with documentary verification as the exception rather than the default | Must | Electronic verification attempted first; documentary route used only on failure or where risk tier requires it; rate of each measurable |
| BR-VER-002 | Apply verification intensity proportionate to assessed risk tier | Must | Risk tiering rule applied; enhanced due diligence triggered by defined criteria, not by individual judgement |
| BR-VER-003 | Screen all parties against sanctions, PEP, adverse media and internal watchlists at defined points, and re-screen before disbursement | Must | Screening executed at application and again pre-disbursement; both results retained; a status change between the two is detected |
| BR-VER-004 | Route screening hits to a single adjudication queue with the evidence assembled | Must | Adjudicator sees the match, the underlying data and the prior decisions without leaving the case; decision and rationale captured as structured data |
| BR-VER-005 | Detect duplicate and near-duplicate applicants using configurable matching logic | Must | Matching fields and thresholds configurable by an authorised business role; threshold changes versioned and auditable |
| BR-VER-006 | Generate the document checklist from rules rather than manual selection | Must | Checklist derived from product, segment, applicant type, amount and risk tier; no manual checklist construction required |
| BR-VER-007 | Allow document submission through any channel, with automated validation against acceptance criteria | Must | Format, age, legibility and completeness validated on receipt; applicant told immediately what is wrong rather than days later |
| BR-VER-008 | Extract structured data from submitted documents where the document type supports it | Should | Extracted data populates the application subject to confidence thresholds; low-confidence extraction routed for verification, not silently accepted |
| BR-VER-009 | Track outstanding documents and chase the applicant automatically on a defined schedule | Must | Outstanding items visible to applicant and staff; reminders issued on timers; no manual chasing required |
| BR-VER-010 | Hold all application documents in a single repository accessible from the case | Must | No document held outside the repository; all documents reachable from the application without a separate system |
| BR-VER-011 | Apply retention and deletion rules per document type automatically | Must | Retention rule applied at document level; deletion executed without manual intervention; execution evidenced |
| BR-VER-012 | Record the legal basis and consent for every external data retrieval and data sharing | Must | Each retrieval linked to its consent and basis; retrievable for audit; sharing with intermediaries or group entities separately evidenced |

### Notes on this section

**BR-VER-003's re-screening requirement is frequently missed and is a real exposure.** Where weeks elapse between application and disbursement, a party's sanctions status can change. If current practice does not re-screen, that is a control gap to raise with Compliance now rather than present as a new requirement later.

**BR-VER-008 needs a confidence threshold decision from Operations.** Document extraction that silently accepts low-confidence results creates data quality problems that surface in credit decisions. The threshold and the fallback are a business decision: `[TBC]`.

**BR-VER-006 is where most of the rework in loan operations originates.** If discovery confirms a high document re-request rate, this requirement carries a quantified benefit and should be priced accordingly in the business case.

## 9. Credit assessment and decisioning

This is the section the programme's value rests on. BR-ASM-001 and BR-ASM-002 in particular should be read carefully by Credit before approval, because together they move policy ownership.

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-ASM-001 | Credit policy rules must be changeable by authorised Credit staff without a software release | Must | A defined set of rules is editable through configuration; change takes effect within \[TBC\] of approval; no code change or release required |
| BR-ASM-002 | Every rule change must be versioned, approved under separation of duties, and reconstructable | Must | Author and approver are different people; every version retained with effective dates; the exact rule version that decided any historic application is retrievable for \[TBC\] years |
| BR-ASM-003 | Simulate a proposed rule change against historical applications before it takes effect | Must | Impact on approval rate, decline rate and referral volume shown before activation; simulation retained with the change record |
| BR-ASM-004 | Acquire all required external data concurrently rather than sequentially | Must | Bureau, screening, fraud, income and valuation requests issued in parallel; total acquisition time approximates the slowest single provider, not their sum |
| BR-ASM-005 | Continue to a decision on partial data where the available data is sufficient, and refer with a specific reason where it is not | Must | Sufficiency evaluated by rule; outcome states which data was missing; a single provider outage does not halt lending |
| BR-ASM-006 | Produce a credit decision with reason codes for every outcome, including approvals | Must | Every decision carries machine-readable reason codes; codes drive applicant communication without manual authoring |
| BR-ASM-007 | Assess affordability using a defined, auditable calculation with stated income treatment per employment type | Must | Calculation reproducible from retained inputs; income haircuts and expense basis configurable by Credit; result retained with the decision |
| BR-ASM-008 | Re-run the credit decision automatically when material information changes | Must | Materiality defined as a rule; amount, term, income, valuation and bureau changes trigger re-decision without manual rework |
| BR-ASM-009 | Apply risk-based pricing derived from the assessment outcome | \[TBC\] | Price derived from stated inputs; manual discount requires authority and records a reason |
| BR-ASM-010 | Derive applicable conditions precedent from the decision rather than by manual selection | Must | Conditions attached by rule; manual addition possible but recorded with reason and authority |
| BR-ASM-011 | Explain any automated decision in terms a customer-facing colleague and a regulator can both follow | Must | Explanation available from the case without specialist tooling; traceable to the rule or model driver that caused it |
| BR-ASM-012 | Monitor rule and model performance, including hit rates and outcome tracking | Must | Rules that never fire and rules that always fire are visible; override rates reported by rule; degradation triggers review |
| BR-ASM-013 | Support assessment of multi-party applications including combined and individual affordability | Must | Each party assessed individually and in combination per policy; a failing party does not silently pass through aggregation |

### Notes on this section

**BR-ASM-001 changes who owns credit policy.** This is an operating model change, not a feature. Credit will need people who can author and test decision logic — a capability most credit teams do not have today and cannot acquire in a training session. Section 14 logs this as a dependency. Do not let BR-ASM-001 be approved without someone owning that capability build.

**BR-ASM-003 is what makes BR-ASM-001 safe.** Business-owned rules without simulation is an operational risk, not an improvement. If the platform cannot simulate, BR-ASM-001 should be downgraded or the configurability boundary tightened. Treat these two as a pair.

**BR-ASM-005 is the availability requirement in disguise.** Without it, your origination platform's availability is the product of every external provider's availability. State the acceptable degraded-mode behaviour explicitly: `[TBC]`.

**BR-ASM-011 is not optional anywhere lending is regulated.** If any part of the decisioning stack cannot explain its output, that is a procurement constraint, not a nice-to-have.

## 10. Delegated authority, exceptions, and underwriting

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-AUT-001 | Enforce delegated lending authority by the system rather than by the approver knowing their limit | Must | Approval above authority is prevented, not detected afterwards; limits configurable by role, product, amount, risk grade and security type |
| BR-AUT-002 | Support temporary delegation of authority with a mandatory expiry | Must | Delegation recorded with grantor, grantee, scope and expiry; expiry enforced automatically; all delegated approvals reportable |
| BR-AUT-003 | Enforce dual approval where policy requires it, with genuinely independent approvers | Must | The same user cannot occupy both roles under any circumstance; second approver sees the first decision and its rationale |
| BR-AUT-004 | Route referred cases by referral reason, required authority, skill and workload | Must | Routing derived from case attributes, not from manual assignment; reassignment possible with reason recorded |
| BR-AUT-005 | Present a referred case fully assembled, so the underwriter judges rather than gathers | Must | Decision output, reason codes, driving data, requested exceptions and applicable policy text all visible without leaving the case |
| BR-AUT-006 | Capture underwriting decisions with structured reason codes alongside free-text rationale | Must | Reason codes mandatory; rationale sufficient for another underwriter to follow the reasoning; both retained |
| BR-AUT-007 | Record a request to deviate from policy as a structured exception, not as free text | Must | Exception type from a controlled list, with quantum, reason and rationale as data; free-text-only exceptions impossible |
| BR-AUT-008 | Route exception approval to the correct authority derived from type and quantum | Must | Routing automatic; requester cannot select their own approver; authority enforced as in BR-AUT-001 |
| BR-AUT-009 | Report exception volumes by type, approver and outcome, and track the subsequent performance of exception-approved loans | Must | Exception rate reportable by type and approver; performance of exception-approved lending comparable to non-exception lending |
| BR-AUT-010 | Escalate cases breaching service thresholds automatically to a named role | Must | Escalation on timer without manual monitoring; escalation events reportable |
| BR-AUT-011 | Support counter-offer as a defined outcome distinct from approval and decline | Should | Counter-offer terms derived from the assessment; acceptance rate measurable; applicant response handled without re-application |
| BR-AUT-012 | Allow a declined applicant to request reconsideration through a defined process | \[TBC\] | Reconsideration recorded against the original application; outcome and rationale retained; volumes reportable |
| BR-AUT-013 | Prevent any user from approving an application in which they have a personal or related-party interest | Must | Conflict flagged and approval blocked; override requires a named higher authority and records a reason |

### Notes on this section

**BR-AUT-007 and BR-AUT-009 are a pair, and together they are the most under-appreciated requirement in this document.** Structuring exceptions is only worth doing because it makes BR-AUT-009 possible. If the bank cannot currently answer whether exception-approved loans perform worse, it is granting exceptions without knowing their cost. That is a credit risk finding, and it is worth raising with the CRO independently of this programme.

**BR-AUT-003's independence condition is stricter than it looks.** Many implementations permit the same user to hold both roles when an approver is absent. If that is tolerated, it is not a four-eyes control, and the control register should not claim it is.

**BR-AUT-005 has a measurable test.** Count the external lookups an underwriter makes during a scenario walkthrough. If it is not zero, the requirement is not met, regardless of what the design document says.

**BR-AUT-001 against operational reality:** system-enforced authority will block approvals that currently happen informally. Expect resistance framed as flexibility. The honest counter is that undetected out-of-authority approval is an audit finding waiting to happen — ask whether discovery found any.

## 11. Offer, fulfilment, disbursement, and booking

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-FUL-001 | Generate the offer or sanction document from a version-controlled template with regulated content under change control | Must | Template versions retained; the exact version issued to any applicant is retrievable; regulated content cannot be edited without Legal approval |
| BR-FUL-002 | Deliver the offer digitally with delivery evidenced, and support a non-digital route where required | Must | Delivery timestamp and method retained; evidence sufficient to demonstrate the applicant was given the terms |
| BR-FUL-003 | Accept the offer by e-signature with identity binding, and record acceptance as an auditable event | Must | Signature bound to a verified identity; acceptance event retained with timestamp, method and the document version signed |
| BR-FUL-004 | Apply an offer validity period with automatic lapse and applicant reminders | Must | Expiry enforced without manual intervention; reminders issued on a defined schedule; lapsed offers reportable |
| BR-FUL-005 | Route any applicant-initiated change after offer back through decisioning automatically | Must | Amendment triggers re-decision per BR-ASM-008; no manual rework or re-application required |
| BR-FUL-006 | Track conditions precedent as individually owned, evidenced items rather than a checklist | Must | Each condition has an owner, evidence requirement and status; progress visible to applicant and staff |
| BR-FUL-007 | Prevent disbursement until all conditions are satisfied or formally waived by appropriate authority | Must | Gate enforced by the system; waiver requires authority per BR-AUT-001 and records a reason |
| BR-FUL-008 | Re-execute pre-disbursement checks, including screening, immediately before release | Must | Checks executed as a gate, not as a reminder; failures block release and route for resolution |
| BR-FUL-009 | Segregate disbursement authorisation from credit approval | Must | The user who approved credit cannot authorise the release of funds; enforced, not advised |
| BR-FUL-010 | Book the loan into core banking without manual re-keying | Must | All terms transfer automatically; no field re-entered by a person; field mapping documented and testable |
| BR-FUL-011 | Reconcile the core banking record against the approved terms automatically and queue any break | Must | Reconciliation runs on every booking; breaks routed to an owned queue, not to a report |
| BR-FUL-012 | Handle booking and payment failure with a defined recovery path and compensating action | Must | Failure does not leave the application in an undefined state; partial booking detected and reversed or completed |
| BR-FUL-013 | Support staged and partial disbursement where the product requires it | \[TBC\] | Subsequent tranches subject to their own conditions and authority |
| BR-FUL-014 | Establish the repayment schedule and collection instruction as part of booking | Must | First repayment date, schedule and instruction created and confirmed; failures surfaced before the loan is considered complete |

### Notes on this section

**BR-FUL-010 and BR-FUL-011 travel together.** Automated booking without automated reconciliation replaces a slow manual control with a fast unchecked one. If reconciliation is descoped, BR-FUL-010 should be reconsidered rather than shipped alone.

**BR-FUL-008 is the requirement that catches the case everyone forgets:** an applicant whose sanctions status changed between approval and disbursement. If current practice does not re-screen at release, raise it with Compliance as a control gap now.

**BR-FUL-012 deserves more design attention than it usually gets.** A loan that is booked in core but failed to disburse, or disbursed but failed to book, is a reconciliation and customer problem that requires manual intervention and is poorly handled almost everywhere. Make this an explicit scenario in UAT.

**BR-FUL-006's framing is deliberate.** Conditions as a checklist means someone remembers to check. Conditions as owned items with evidence means the process enforces itself. If discovery showed conditions precedent as the dominant cause of approval-to-disbursement delay, this requirement carries quantified benefit.

## 12. Controls, compliance, and reporting

| ID | Requirement | Priority | Acceptance criteria |
| --- | --- | --- | --- |
| BR-CTL-001 | Maintain an immutable audit trail of every action, decision and data change, including the rule and model version applied | Must | Record shows who or what, when, what changed, under which rule version; no user can alter or delete audit records; retained for \[TBC\] years |
| BR-CTL-002 | Reconstruct any historic application decision exactly as it was made | Must | Inputs, rule version, model version and outcome retrievable for any application within the retention period |
| BR-CTL-003 | Enforce segregation of duties across assessment, approval, disbursement authorisation, and rule authoring | Must | Conflicting roles cannot be held simultaneously by one user; exceptions require named authority and are reportable |
| BR-CTL-004 | Restrict data access by role, masking data a role does not require | Must | Access model defined per role; sensitive fields masked where not required; access reviewed on a defined cycle |
| BR-CTL-005 | Record every manual override of an automated outcome with reason, authority and timestamp | Must | Overrides reportable by user, rule and frequency; override rate visible to Credit and Risk |
| BR-CTL-006 | Issue regulatory notifications within prescribed timeframes, with content and timing evidenced | Must | Timing measured from the prescribed trigger; breaches detected and escalated automatically rather than found in audit |
| BR-CTL-007 | Evidence every consent, disclosure and prescribed communication, with the wording version issued | Must | For any application, the exact wording presented at each point is retrievable |
| BR-CTL-008 | Identify and flag vulnerable customers, applying adjusted handling | \[TBC\] | Identification criteria defined; adjusted handling applied and evidenced |
| BR-CTL-009 | Support fair lending monitoring, including outcome analysis across protected characteristics | Must | Decision outcomes analysable for disparate impact; proxy risk in models assessable by Model Risk |
| BR-CTL-010 | Provide real-time operational reporting on pipeline, turnaround, queue state and SLA performance | Must | Available to operational management without an extract or a manual build |
| BR-CTL-011 | Provide credit MI on decision distribution, override rates, exception volumes and rule performance | Must | Available to Credit and Risk without IT involvement |
| BR-CTL-012 | Supply origination data to regulatory reporting at the prescribed granularity | Must | Required fields captured at source; no manual enrichment needed to meet a submission |
| BR-CTL-013 | Record and report complaints arising at any origination stage, linked to the application | Should | Complaint linked to the case and its cause; reportable by stage and root cause |
| BR-CTL-014 | Retain and dispose of application data per policy, including for declined and abandoned applications | Must | Retention applied by data type and outcome; deletion automatic and evidenced |

### Notes on this section

**BR-CTL-001's rule-version clause is the part that gets dropped.** An audit trail showing that an application was declined is insufficient; a regulator or ombudsman asks which policy was in force and what it said. Systems that version rules but do not stamp the version onto the decision cannot answer that, and the gap is only discovered when someone asks.

**BR-CTL-006 requires automated breach detection, not just timely issuance.** A design that issues notices on time when everything works, and fails silently when it does not, is a control that only works when it is not needed.

**BR-CTL-011 is what makes Credit's rule ownership real.** Rule configurability without rule performance visibility gives Credit the ability to change things and no way to see the effect. Pair it with BR-ASM-003 and BR-ASM-012.

**On BR-CTL-009:** the specific obligations depend on jurisdiction, which is still `[TBC]`. The capability requirement — that outcomes can be analysed for disparate impact — holds in most regimes and is cheap to design in, and very expensive to retrofit once the data model is fixed.

## 13. Regulatory obligations and must-survive controls

This section cannot be completed until the jurisdiction and regulatory regime are confirmed. That decision is outstanding and is listed in section 2.

What follows is the structure and the obligation categories, which are regime-independent. The named instruments are not — fill them from the obligations register produced in discovery, confirmed by Compliance.

### Status of this section

Every requirement here is **Must** by definition. None is subject to prioritisation, cost trade-off, or phasing. Compliance and Risk hold a veto. A requirement in this section that the selected platform cannot meet is a procurement blocker, not a gap to be dispositioned.

### Obligation categories to populate

| Category | Obligation | Instrument | Process stage | Control ID | Requirement ID | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Responsible lending and affordability | \[TBC\] | \[TBC\] | Assessment |  | BR-ASM-007 |  |
| Pre-contract disclosure | \[TBC\] | \[TBC\] | Offer |  | BR-FUL-001, BR-CTL-007 |  |
| Decline and adverse action notification | \[TBC\] | \[TBC\] | Decisioning |  | BR-ASM-006, BR-CTL-006 |  |
| Credit reporting: permissible purpose, consent, accuracy, disputes | \[TBC\] | \[TBC\] | Assessment |  | BR-VER-012 |  |
| Financial crime: CDD, screening, record keeping, reporting | \[TBC\] | \[TBC\] | Verification |  | BR-VER-003, BR-VER-004 |  |
| Fair lending and non-discrimination | \[TBC\] | \[TBC\] | Decisioning |  | BR-CTL-009 |  |
| Data protection: basis, purpose, retention, subject rights | \[TBC\] | \[TBC\] | All |  | BR-CTL-004, BR-CTL-014 |  |
| Model governance and validation | \[TBC\] | \[TBC\] | Assessment |  | BR-ASM-012 |  |
| Vulnerable customers | \[TBC\] | \[TBC\] | All |  | BR-CTL-008 |  |
| Complaints handling | \[TBC\] | \[TBC\] | All |  | BR-CTL-013 |  |
| Regulatory reporting | \[TBC\] | \[TBC\] | All |  | BR-CTL-012 |  |
| Record retention | \[TBC\] | \[TBC\] | All |  | BR-CTL-001, BR-CTL-014 |  |

### Must-survive controls

Every control in the discovery control inventory maps to a row here, stating which requirement carries it into the target state. The rule is simple: a control that cannot be mapped to a requirement is a control being removed. That may be a legitimate decision — some manual controls exist only because the old system was weak — but it must be an explicit decision with a risk acceptance from someone authorised to give one, not an omission.

| Control ID | Control | As-is implementation | Target requirement | Change | Risk acceptance if removed |
| --- | --- | --- | --- | --- | --- |
| \[TBC\] |  |  |  |  |  |

### The question to ask for every automated step

When a manual step is automated, ask what the person was implicitly catching. Manual processes carry controls that appear in no register — an experienced underwriter noticing that something does not add up is a detective control, even though nobody wrote it down. Automation removes those unless they are deliberately replaced.

Work through every as-is manual step being automated and record the answer. This exercise has found material control gaps in a good number of automation programmes, it costs an afternoon, and the alternative is finding out after go-live.

## 14. Assumptions, dependencies, constraints, and risks

### Assumptions

Each must be confirmed or converted to a risk. An assumption with no owner is a risk nobody is managing.

| ID | Assumption | Owner | Confirm by | If wrong |
| --- | --- | --- | --- | --- |
| A-01 | Discovery output will be available and validated before FRD completion | Sponsor | \[TBC\] | Requirements rest on unverified current state |
| A-02 | Credit will accept ownership of rule configuration and build the capability to exercise it | Head of Credit | \[TBC\] | BR-ASM-001 delivers a capability nobody uses |
| A-03 | Core banking exposes an API suitable for real-time booking | Architecture | \[TBC\] | BR-FUL-010 becomes batch, changing the fulfilment design |
| A-04 | Existing bureau and screening contracts permit the required call volumes and patterns | Procurement | \[TBC\] | Parallel acquisition in BR-ASM-004 breaches contract limits |
| A-05 | E-signature is legally sufficient for loan agreements in all in-scope jurisdictions | Legal | \[TBC\] | BR-FUL-003 requires a wet-signature fallback path |
| A-06 | Customer master data is of sufficient quality to pre-fill applications | Data owner | \[TBC\] | BR-INT-004 introduces errors rather than removing effort |
| A-07 | Historical application data is available for rule simulation | Data / MI | \[TBC\] | BR-ASM-003 cannot be delivered, which undermines BR-ASM-001 |

### Dependencies

| ID | Dependency | Owner | Needed by | Status |
| --- | --- | --- | --- | --- |
| D-01 | Jurisdiction and regulatory regime confirmed | Compliance | Section 13 completion | Open |
| D-02 | STP target and risk appetite stated per product | Credit / Risk | FRD start | Open |
| D-03 | Platform decision, or confirmation none exists | Sponsor | FRD start | Open |
| D-04 | Credit rule-authoring capability built | Head of Credit | Go-live | Not started |
| D-05 | Operating model and role changes designed | HR / Operations | Go-live | Not started |
| D-06 | Policy changes approved where the design assumes them | Credit policy | Build complete | Not started |
| D-07 | Scorecard availability and model governance sign-off | Model Risk | UAT | Open |

D-04, D-05 and D-06 sit outside the programme and are the ones that deliver a working platform into an organisation that cannot use it. Report on them at steering level even though they are not yours to deliver.

### Constraints

Core banking batch windows and cut-off times. External provider SLAs and rate limits. Data residency and cross-border transfer rules. The existing identity and access management model. Any in-flight change programme touching the same systems. Budget and timeline as approved: `[TBC]`.

### Risks

| ID | Risk | Impact | Likelihood | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| R-01 | Requirements authored ahead of validated discovery output prove wrong | High | High | Mark source on every requirement; revalidate after discovery | BA lead |
| R-02 | Customisation volume turns a package implementation into a bespoke build | High | Medium | Report customisation count at every steering meeting | Sponsor |
| R-03 | Credit does not build rule-authoring capability, so BR-ASM-001 is unused | High | Medium | D-04 owned and tracked | Head of Credit |
| R-04 | Controls weakened by automation without replacement | High | Medium | Control mapping in section 13; the implicit-control question | CRO delegate |
| R-05 | Stakeholder availability for review and approval | Medium | High | Named section owners; committed hours | Sponsor |
| R-06 | Scope expands through requirements that encode current workarounds | Medium | High | Every requirement traces to a gap; challenge those that do not | Design authority |
| R-07 | Regulatory regime confirmation delays section 13, and section 13 gates approval | High | Medium | Escalate D-01 now | Compliance |

## 15. Benefits, measurement, and glossary

### Benefits

Every benefit needs a baseline, a target, a measurement method, and an owner who will be asked about it a year after go-live. Benefits without a baseline cannot be claimed, which is why the discovery volumetrics matter as much as they do.

| ID | Benefit | Measure | Baseline | Target | Method | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| BEN-01 | Reduced processing cost | Fully loaded cost per booked loan | \[TBC\] | \[TBC\] | Finance cost model | Finance |
| BEN-02 | Reduced turnaround | Median and P90 application-to-decision | \[TBC\] | \[TBC\] | Platform MI | Operations |
| BEN-03 | Higher conversion | Submitted-to-booked rate | \[TBC\] | \[TBC\] | Platform MI | Distribution |
| BEN-04 | Reduced rework | Document re-requests and status regressions per application | \[TBC\] | \[TBC\] | Platform MI | Operations |
| BEN-05 | Faster policy response | Policy change lead time | \[TBC\] | \[TBC\] | Change log | Credit policy |
| BEN-06 | Reduced control cost and audit findings | Manual control count; open findings | \[TBC\] | \[TBC\] | RCSA, audit | Risk |
| BEN-07 | Reduced contact volume | Status enquiry contacts per application | \[TBC\] | \[TBC\] | Contact centre MI | Operations |

### Guardrail measures

These are not benefits. They are the things that must not get worse, and they are what stops the programme optimising turnaround at the expense of credit quality.

| Measure | Tolerance | Owner |
| --- | --- | --- |
| Early-arrears rate on originations post go-live | No material deterioration vs baseline | Credit |
| Override rate on automated decisions | Within \[TBC\] | Credit |
| Exception approval rate | Within \[TBC\] | Credit |
| Complaint volume attributable to origination | No increase | Compliance |
| Fair lending outcome distribution | No adverse shift | Risk |

### Measurement commitment

Baselines must be captured before cutover from the current platform. After cutover the old baseline is unobtainable, and every benefit claim becomes an assertion. This is cheap to do now and impossible to do later — it belongs in the plan as a dated task with an owner, not as an intention.

### Glossary

| Term | Definition |
| --- | --- |
| Application | A request for credit from one or more parties, from creation to final outcome |
| Conditions precedent | Requirements that must be satisfied before funds are released |
| Decision service | The component that evaluates rules and models to produce a credit outcome |
| Delegated lending authority | The limit within which a role may approve credit |
| Deviation / exception | An approved departure from stated credit policy |
| Knockout rule | A rule causing immediate decline regardless of other factors |
| Referral | Routing of an application to a human for a decision |
| Reason code | A structured code explaining a decision outcome |
| Straight-through processing | An application decided and progressed without human intervention |
| Must-survive control | A control or obligation that the target state is required to preserve |

Extend this from the discovery glossary. Where Credit and Operations use the same word differently — "referral" and "exception" are the usual offenders — record both usages and pick one for this document, rather than assuming the ambiguity is harmless. It is not: it reaches test cases.
