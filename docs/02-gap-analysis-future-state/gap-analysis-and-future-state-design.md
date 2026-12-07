# Gap Analysis & Future-State Process Design — Loan Origination

Sep 24, 2026 · Owner: @Addie · Programme: Core Banking Loan Origination & Approval System Modernization (BRD + UAT)

## 0. Read this first

### The dependency problem

This task cannot be completed as written yet. Gap analysis is the difference between two states. You have neither. Discovery has not been executed, so there is no validated as-is, no business rules catalog, and no quantified pain point log. Anyone producing a "gap analysis" at this point is producing a generic industry benchmark comparison with your logo on it.

So this document is the method, the design reference, and the standards — everything you need the moment discovery output lands, plus the target-state reference design for loan origination that you will adapt rather than invent. What it deliberately does not contain is a list of your gaps, because I would be making them up and you would present them.

If the plan has these two tasks running in parallel, that is a scheduling error worth raising now rather than absorbing.

### Three corrections to the task framing

**1. "Gap analysis" is three different analyses, and merging them produces mush.**

Process gaps (as-is versus a better process), capability gaps (required capability versus what any system gives you), and fit gaps (target process versus what the selected platform actually does) have different owners, different resolutions, and different consequences. Section 2 separates them. A single undifferentiated gap list is the most common artifact from this phase and the least useful, because "underwriters re-key data" and "the platform cannot support four-eyes on exception approval" require completely different responses from completely different people.

**2. Future-state design is not free unless you are building custom.**

If a package LOS has been selected, or is about to be, your future-state BPMN is a configuration design constrained by that product's process model. Designing the ideal journey first and discovering the platform cannot express it is the classic sequence failure in core banking programmes — it wastes weeks and it damages your credibility when the vendor says no to twelve things in one workshop. Establish the platform position before you draw (section 4). If no decision exists yet, your future-state design becomes a selection input, which is a legitimate and valuable role — but say so explicitly, because it changes how much detail is worth producing.

**3. Lucidchart with BPMN 2.0 is documentation, not executable specification.**

BPMN is the right notation — it is the only one that expresses events, exception paths, and message flows unambiguously, and it is what workflow engineers and vendors read. But do not assume a clean handoff from Lucidchart into a BPMN engine. Before investing in notation purity for round-tripping purposes, verify with the target platform's technical lead what they can actually import and what fidelity survives. Verify it with a real test export, not a feature list. Model to BPMN standards because it makes the design unambiguous for humans; treat any tooling round-trip as a bonus you have confirmed, not an assumption.

### What good output from this phase looks like

A reviewer should be able to pick any element in your future-state model and answer four questions from the artifacts alone: which gap does this close, which business rule governs it, what happens when it fails, and which control does it carry. If any of the four has no answer, the model is a picture rather than a design.

## 1. Preconditions

Do not open Lucidchart until these exist. Each one, if missing, produces a specific and predictable defect in the design.

| Precondition | Source | What goes wrong without it |
| --- | --- | --- |
| Validated as-is maps, L0 to L2, with evidence-basis marking | Discovery | You design against an imagined current state and the gap list is fiction |
| Business rules catalog with owner, logic, and both branches | Discovery workshop 3 | Rules get embedded in gateways and the design hard-codes policy |
| Regulatory obligations and control register, marked must-survive | Discovery workshop 6 | Controls are designed out silently and reappear as a compliance blocker at UAT |
| Quantified gap and pain point log | Discovery | Design priorities default to whoever is loudest |
| Volumetrics and turnaround baseline | Discovery workshop 7 | No way to prove the design is better, and no performance test target |
| Integration inventory | Discovery workshop 7 | The design assumes data is available when it is not |
| Platform decision, or an explicit statement that none exists | Programme | Section 4 — this determines how much design freedom you have |
| Agreed STP target and risk appetite for automation | Credit, Risk, Sponsor | Section 5 — without it, automation levels are your opinion, not a requirement |
| Design authority: who approves the target design | Sponsor | Endless revision with no decision point |

### The two that people skip and should not

**The STP target.** Someone with credit authority must state what proportion of applications should be decided without human touch, at what risk tolerance, per product. This is a risk appetite decision, not a design decision, and a business analyst cannot make it. Without it you will design an automation level, credit will push back late, and you will redraw. Get it in writing, with a named owner, before week one of design.

**The design authority.** Future-state design generates disagreement between credit, operations, compliance, and technology, all of whom have legitimate and conflicting interests. One named person must be able to settle it. If your governance says "the steering committee decides," your design timeline is now bound to the committee calendar and you should reflect that in the plan honestly rather than discovering it in week three.

### If preconditions are missing and you are told to proceed anyway

Proceed, but mark every affected design element as provisional and maintain an explicit assumption register with the owner who will confirm each. Then put the count in your status report: "future-state design currently rests on 23 unconfirmed assumptions." That number is more persuasive than an objection and it stops the design being treated as settled.

## 2. Gap analysis method

Run three separate analyses producing three separate registers. They answer different questions, they go to different people, and merging them destroys the ability to act on any of them.

|  | Process gap | Capability gap | Fit gap |
| --- | --- | --- | --- |
| Question | Where does the current process waste effort, time, or create risk? | What must the target platform be able to do? | What can the selected platform actually not do? |
| Compares | As-is versus a better process | Target process versus capability requirements | Target process versus the product as delivered |
| Owner | Process owners, you | Architecture, you | Vendor, architecture, you |
| Timing | Immediately after discovery | During target design | After platform selection or during it |
| Resolution | Redesign the process | Requirement in the BRD | Configure, customise, change the process, or accept |
| Output | Process gap register | Capability requirements | Fit-gap log with disposition |

### 2.1 Process gap analysis

Work from the as-is maps and the quantified pain point log, not from a best-practice checklist. For every step in the as-is, ask:

- Does this step add value for the customer, satisfy a regulatory or control obligation, or exist only because of a system limitation? The third category is the target.
- Could this run in parallel with something it currently follows? Sequential execution of independent checks is the single largest turnaround waste in loan origination.
- Is this decision made by a human on rules a machine could apply? If yes, what is the actual reason it is manual — genuine judgement, risk appetite, or nobody ever automated it?
- Is data entered here that already exists somewhere in the organisation?
- Does this step wait for something? What, and why?
- What percentage of cases take this path, and what does the tail look like?

Categorise every gap found: elimination, automation, parallelisation, simplification, self-service, data reuse, or control strengthening. The category determines the design response, which is why it is worth assigning at capture rather than later.

### 2.2 Capability gap analysis

Derive the required capability set from the target process, then assess what exists. Capabilities to assess for loan origination, at minimum:

- Channel-agnostic application capture and orchestration
- Configurable, business-owned decision rules with versioning and audit
- Decision model execution with explainability and reason codes
- Parallel external data acquisition with timeout and fallback handling
- Document capture, classification, and data extraction
- Case and work allocation with skills-based routing
- Structured exception and deviation management with authority enforcement
- Delegated authority enforcement, including temporary delegation
- Audit trail with immutability and reconstruction
- Customer communication and disclosure generation with version control
- E-signature and consent evidencing
- Configurable product and pricing definition
- Straight-through booking into core banking with reconciliation
- Real-time operational MI and SLA monitoring
- Model governance and monitoring integration
- Test environment with production-like data handling

Rate each: exists and adequate, exists but inadequate, absent. "Exists but inadequate" is the category that gets waved through in selection and causes the most pain later, so force a specific statement of what is inadequate about it.

### 2.3 Fit-gap analysis

Only possible once a platform is selected. Section 4 covers it. Do not skip it on the basis that the vendor said the product handles origination — every package handles origination, and the question is whether it handles yours.

### The discipline that makes gap analysis credible

Every gap carries evidence. "Underwriters find the interface slow" is an opinion. "Median 14 screen transitions per assessment, observed across six sessions; underwriters report \[X\]" is a finding. Where you have no evidence, mark the gap as attested and rate its confidence low. A gap register where every entry claims high confidence tells the reader you did not assess confidence.

## 3. Gap register and disposition

One register, three types, one disposition decision per row. The disposition is the point — a gap without a decision is a complaint that has been formatted.

### Register fields

| Field | Note |
| --- | --- |
| Gap ID, title | GAP-### continuing the discovery sequence |
| Type | Process, capability, or fit |
| Category | Elimination, automation, parallelisation, simplification, self-service, data reuse, control |
| As-is behaviour | What happens now, referencing the as-is map step ID |
| Desired behaviour | What should happen, referencing the future-state element ID |
| Root cause | System limitation, process design, policy, capability, data quality, org structure |
| Frequency and impact | Per month, and impact per occurrence |
| Annualised impact | In money, with the assumption stated |
| Evidence basis | Verified, attested, estimated |
| Confidence | High, medium, low |
| Disposition | See below |
| Design response | Which future-state element closes it |
| Owner, target date | Named |
| Linked finding, rule, requirement, test case | The traceability spine |

### Disposition options

Every gap resolves to exactly one of these, decided by the design authority, recorded with a date and a name:

1. **Close by design** — the future-state process resolves it. Links to a design element.
2. **Close by configuration** — platform capability exists, needs setting up.
3. **Close by customisation** — requires build. Flag cost and upgrade-path implications explicitly; this is the disposition that quietly accumulates and turns a package implementation into a bespoke one.
4. **Close by process change outside the system** — policy, org, or training change. Needs an owner outside the programme, or it will not happen.
5. **Defer to a later phase** — with the phase named. "Phase 2" with no defined phase 2 means rejected.
6. **Accept** — the gap remains. Requires a stated rationale and, where risk is involved, a risk acceptance from someone with authority to accept it.
7. **Out of scope** — not this programme's problem. Route to a named owner elsewhere.

The count by disposition is a useful early warning. If customisations exceed roughly 15 to 20% of gaps on a package implementation, either the package is wrong for you or the organisation is unwilling to change its process. Both are real findings and both need surfacing to the sponsor before build starts, not after.

### Prioritisation

Score impact and effort 1 to 5, rank by ratio, then apply two overrides:

- Anything closing a regulatory or control gap goes to the top regardless of score. It is not a trade-off.
- Anything with a dependency on another gap's resolution inherits that gap's sequence position.

Resist the seven-dimension weighted scoring model. It produces an appearance of rigour around numbers that remain judgements, and it is harder to defend in a steering committee than a ratio you can explain in a sentence.

### Presenting it

The steering committee will not read 180 rows. Produce the top 15 by annualised impact, grouped by process stage, each with its disposition and the design response. Keep the full register in Excel, referenced. If someone asks for the full list in the deck, that is a signal they do not trust the prioritisation — address the trust problem rather than the deck.

## 4. Fit-gap and the platform question

How much design freedom you have depends entirely on where the platform decision sits. Establish this before drawing anything, because the three situations produce three different deliverables.

| Situation | What your future-state design is | Depth to produce |
| --- | --- | --- |
| No platform selected, selection upcoming | A selection input and requirements source | L0 to L2, platform-neutral, capability-focused |
| Platform selected, package LOS | A configuration design within product constraints | L0 to L3, expressed in the product's process concepts |
| Custom build or composable architecture | A genuine design, and the primary build input | L0 to L3, full BPMN rigour, service boundaries explicit |

The common failure is producing the third when you are in the second. An idealised journey designed without reference to product constraints gets rejected item by item in vendor workshops, costs weeks, and teaches stakeholders that your designs are aspirational.

### Running the fit-gap (package situation)

Work through the target process element by element against the product's standard behaviour. For each element record: product supports as standard, supports with configuration, supports with customisation, does not support. Then disposition each non-standard item.

Rules for running this well:

- **Demand the demo, not the answer.** Vendor sales answers are consistently optimistic about configuration versus customisation. Ask to see it working in a sandbox with your scenario. "Configurable" from a salesperson and "configurable" from an implementation consultant mean different things.
- **Test the exception paths, not the happy path.** Every LOS demos a clean approval beautifully. Ask them to demonstrate: a policy exception requiring dual approval above a threshold, a bureau timeout mid-assessment, a valuation coming in below assumption after conditional approval, and a case where the applicant changes the requested amount after offer. What you learn in that hour determines a large share of your fit gaps.
- **Get the configurability boundary in writing.** Specifically: which rules can business users change without a release, what the release cycle is for the rest, and whether rule changes are versioned and auditable. In lending this single answer shapes your operating model for a decade.
- **Separate upgrade-safe from upgrade-breaking customisation.** Vendors will quote both as "customisation." The second creates permanent cost. Force the distinction on every customisation line.

### The conversation nobody wants to have

When fit gaps accumulate, there are only four responses: change the product (customise), change the process, change the policy, or accept the gap. Business stakeholders will default to "change the product" because it is the only option that costs them nothing personally. Your job is to make the cost visible — build time, upgrade burden, testing scope, ongoing support — and to force the alternative question: is this process step actually required, or is it just what we do now?

A useful framing in the room: for each fit gap, "what would we have to change about how we work for the standard product to be acceptable, and why is that unacceptable?" If the answer to the second half is "it just is," you have found a legacy artefact, not a requirement.

## 5. Design constraints and prior decisions

### Decisions that must be settled before drawing

Each of these changes the shape of the model, not just its detail. Getting them after the first draft means redrawing, and redrawing a validated L2 set is a week.

| Decision | Owner | Why it changes the model |
| --- | --- | --- |
| STP target by product, with risk tolerance | Credit / Risk | Determines where human tasks exist at all |
| Which rules are business-configurable versus fixed | Credit policy + Architecture | Determines business rule tasks versus embedded logic |
| Decisioning: single engine or distributed | Architecture | Determines whether decisioning is one call activity or many |
| Exception model: structured object or free text | Credit + Ops | Determines whether exception handling is modelled at all |
| Work allocation: push or pull, skills-based or not | Operations | Determines the routing design and the user task model |
| Channel strategy: one journey or per-channel | Distribution | Determines whether you have one L1 or several |
| Document strategy: capture-and-store or extract-to-data | Ops + Architecture | Determines whether downstream steps are manual |
| Customer self-service scope | Product | Determines which tasks move to the customer pool |
| Real-time versus batch core banking booking | Architecture | Determines the end-of-process shape and the failure design |
| Conditions precedent: blocking or tracked | Credit + Ops | Determines whether fulfilment is a gateway or a parallel track |

Record each in a design decision log with the date, the decision-maker, the alternatives considered, and the rationale. You will be asked "why is it like this" repeatedly over the following year, and the log is the difference between a defensible answer and an argument.

### Design principles

Agree these with the design authority and put them on the wall. They settle the majority of small disputes without escalation.

1. **Decide once, as early as possible.** Every check that can eliminate an application should run before effort is invested in it. Do not run a full assessment on an application that fails a knockout rule.
2. **Parallel by default, sequential only where there is a real dependency.** Most sequential steps in lending are sequential by habit.
3. **Rules outside the process.** Policy changes without a process change and without a release.
4. **Capture data once, at source, in structured form.** Every re-key is a defect source.
5. **Human effort only where judgement is genuinely required.** Not where rules are complex — complex rules are still rules.
6. **Every automated decision is explainable and reason-coded.** Non-negotiable in lending.
7. **Every failure path is designed, not discovered.** Interface timeouts, provider outages, missing data.
8. **Controls are designed in, not added after.** See section 11.
9. **Status is derived from state, not manually set.** Manual status changes are where audit trails go to die.
10. **The customer can see where they are.** Status chasing is a large share of contact centre volume and it is a design failure, not a servicing problem.

### Constraints to state explicitly in the design pack

Regulatory obligations that force sequence or human involvement, core banking batch windows, external provider SLAs and rate limits, data residency requirements, the existing identity and access model, and any in-flight change programme with a dependency. A design that ignores a batch window is a design that will be redrawn during build.

## 6. Future-state process architecture (L0)

The target shape differs from the as-is in three structural ways: early elimination, parallel data acquisition, and a decisioning service rather than a decisioning stage.

```mermaid
flowchart TD
  A[Capture and<br/>pre-qualify] --> B{Eligible?}
  B -->|No| X[Decline with<br/>reason codes]
  B -->|Yes| C[Parallel data<br/>acquisition]
  C --> D[Decision service<br/>rules + model]
  D --> E{Outcome}
  E -->|Auto-approve| G[Offer and<br/>acceptance]
  E -->|Auto-decline| X
  E -->|Refer| F[Human<br/>underwriting]
  F --> G
  G --> H[Conditions and<br/>documentation]
  H --> I[Disburse and<br/>book]
```

### What each structural change buys, and what it costs

**Early elimination.** Knockout rules run on minimum data before full capture. Applicants who cannot be approved find out in minutes rather than days, and you stop spending assessment effort on them. The cost is a harder conversation with distribution, who often prefer a soft decline late over a hard decline early because it protects the relationship. That is a business decision, not yours to make — surface it rather than designing around it.

**Parallel data acquisition.** Bureau, screening, fraud, identity, internal exposure, and income data retrieved concurrently rather than in sequence. This is usually the single largest turnaround improvement available and it is almost entirely a technical change with no policy implication. The cost is handling partial results, which section 10 covers.

**Decisioning as a service, not a stage.** The decision logic is called; it is not a place the application sits. This means it can be re-invoked when material data changes — a revised valuation, a new bureau result, an amended amount — without re-running the whole process. The as-is almost certainly cannot do this, which is why amendments currently trigger manual rework.

### The L0 discipline

One page. Seven to nine boxes. No swimlanes at L0 — role detail belongs at L1. The L0 exists so that a sponsor can understand the target shape in ninety seconds and so that every lower-level diagram has a parent. If your L0 needs explaining, it is an L1.

Produce two L0s side by side, as-is and future, on one page for the steering pack. The structural difference should be visible without reading the labels. If it is not, either the design is not ambitious enough or you have drawn the as-is too charitably.

## 7. Future-state stage designs

A reference target for each stage. Adapt it against your gap register and your platform constraints — do not adopt it unexamined, and do not present it as your design until every element traces to a gap you actually found.

### 7.1 Capture and pre-qualification

One application service behind every channel. Branch, digital, broker, and contact centre invoke the same API with the same validation and the same state model; the difference between channels is presentation and who is typing.

Design elements: progressive capture, taking minimum data for eligibility first and the rest after a positive indication. Save and resume with a defined expiry. Pre-fill from the customer master for existing relationships, with explicit confirmation rather than silent acceptance. Soft-pull eligibility check with an indicative outcome. Real-time validation at field level rather than on submission. One canonical application state model shared across channels.

The gap this closes in most banks: per-channel process divergence, re-keying between channel and LOS, and applicants completing a full application before learning they are ineligible.

### 7.2 Identity, screening, and dedupe

An orchestrated verification service invoked once, running its checks in parallel: identity verification, sanctions and PEP screening, internal watchlist, dedupe, and device or fraud signals. Risk-tiered so low-risk profiles complete without human involvement. Hits route to a single adjudication queue with the evidence assembled, rather than an analyst gathering it.

Model this as a call activity — it is reused across products and channels, and drawing it once is the point. Screening re-runs before disbursement as a separate invocation of the same subprocess.

### 7.3 Data acquisition

A parallel gateway fanning out to bureau, income or bank data, internal exposure, collateral valuation where relevant, and any alternative data source. Each branch carries its own timer boundary event and error boundary event. The join is not a plain parallel join: it is a decision on sufficiency, because a design that blocks until every provider responds inherits the availability of the worst one.

This is the highest-value single change in most origination redesigns and it is worth modelling carefully. Section 10 covers the partial-result design.

### 7.4 Decisioning

A business rule task invoking a decision service, not a chain of gateways. Inputs: application data, acquired data, product parameters. Outputs: decision outcome, reason codes, score, band, applicable conditions, indicative pricing, and the referral reason where applicable.

Three outcomes, each explicitly modelled: approve within parameters, decline with reason codes, refer with a structured referral reason. The referral reason is a data field with a controlled vocabulary, not a note — it is what makes referral volume analysable and what lets you automate the next tranche of referrals later.

Re-invocable on material change. Define what counts as material and make it a rule, not a judgement.

### 7.5 Human underwriting

A user task with an explicit role, reached only via a referral reason. The case arrives assembled: the decision output, reason codes, the data that drove them, the exceptions requested, and the policy text that applies. The underwriter should not be gathering — they should be judging.

Design elements: skills and authority-based routing, workload-aware allocation, authority enforced by the system rather than by the user knowing their limit, structured decision capture with reason codes plus free-text rationale, and a boundary timer event for SLA escalation.

The test of this design: can an underwriter reach a decision without leaving the case? Every external lookup is a gap you have not closed.

### 7.6 Exception and deviation handling

Modelled as a first-class subprocess, not a detour. An exception request is a structured object: type from a controlled list, reason, quantum, requester, and supporting rationale. Routing to the correct authority is derived from type and quantum, not from the requester's judgement about who to ask. Dual approval where required is enforced. Outcome and rationale are captured as data.

This is the stage most legacy platforms handle worst and it is where the target design has the most to offer. It is also what makes exception performance analysable — you cannot ask whether exception-approved loans perform worse if exceptions are free text.

### 7.7 Offer, acceptance, and conditions

Offer generated from a versioned template with regulated content controlled and auditable. Delivered digitally with delivery evidenced. E-signature with identity binding. A timer boundary event on the offer validity period driving automatic lapse and customer reminders.

Conditions precedent modelled as a parallel tracked set rather than a sequential checklist: each condition is a task with an owner, an evidence requirement, and a status. Disbursement is gated on the set being satisfied, not on someone remembering to check.

Customer-initiated amendment after offer routes back to the decision service rather than to a person.

### 7.8 Disbursement and booking

Straight-through booking into core banking via API where available, with the field mapping explicit and no re-keying. Pre-disbursement checks — re-screening, condition satisfaction, authority — as an automated gate. Release authority segregated from credit approval, enforced by the system.

Design the failure paths properly: booking rejection, payment failure, and partial booking each need a defined path with a compensating action. Automated reconciliation confirming the core record matches approved terms, with breaks routed to a queue rather than a report nobody reads.

If booking is batch rather than real-time, model the batch window explicitly as a timer event and design what happens to a case that misses it. That case exists today and is currently handled by someone noticing.

## 8. BPMN 2.0 element discipline

Use a constrained element set. BPMN has around a hundred elements; disciplined process models use roughly twenty. A model using obscure elements is a model only you can read, which defeats the purpose.

### The working set

| Element | Use in origination |
| --- | --- |
| Pool | One per participant: the bank, the customer, the broker, each external provider |
| Lane | Role within the bank: applicant-facing, credit ops, underwriting, credit risk, loan ops |
| User task | A human does something in the system |
| Service task | A system does something automatically |
| Business rule task | A decision service or DMN decision is invoked |
| Send / receive task | Explicit message exchange with a participant |
| Call activity | A reusable subprocess: identity verification, exception approval, document request |
| Subprocess, collapsed | Detail deferred to a child diagram |
| Exclusive gateway | One path taken, based on a condition |
| Parallel gateway | All paths taken, all must complete |
| Inclusive gateway | Some paths taken based on conditions; use sparingly, it is the hardest to reason about |
| Event-based gateway | Wait for whichever of several events arrives first |
| Start event, plain and message | How the process begins, and by what trigger |
| Timer boundary event | SLA breach, offer expiry, document deadline, provider timeout |
| Error boundary event | Interface failure, service unavailable |
| Message boundary event | Customer amendment, withdrawal, external update |
| End event and terminate end event | Normal completion versus killing all parallel branches |

That is enough for any origination model. If you find yourself reaching for compensation events or complex gateways, the process is probably being modelled at the wrong level.

### The modelling errors that cause real damage

**Policy rules drawn as gateway chains.** A sequence of exclusive gateways testing age, then income, then credit history, then exposure is hard-coding credit policy into the process model. When policy changes, the diagram changes, the requirement changes, and the build changes. One business rule task calling a decision service replaces the entire chain. This is the most consequential modelling decision in the whole design.

**Undrawn exception paths.** "Handle exception" as an annotation is not a design. Every deviation from the main path either terminates, returns to a defined point, or enters a defined subprocess. If you cannot say which, the design is incomplete and the build team will invent an answer.

**Lanes by system.** Lanes are roles — who is accountable. Systems are participants in separate pools, communicating by message flow. Mixing them produces a model that cannot answer "who is responsible for this step," which is the main question an operating model design needs answered.

**Unlabelled gateways.** Every outbound sequence flow from an exclusive gateway carries its condition in the label. "Yes" and "No" are not conditions. "Score below auto-approve threshold" is.

**Implicit waiting.** If the process pauses, an event says so. A service task with an arrow out of it means the process continues immediately; if it is actually waiting for an asynchronous response, that is a receive task or an event-based gateway. This distinction is what makes turnaround analysis possible.

**Missing timers on anything with an SLA.** If a step has a service-level commitment, it carries a timer boundary event and an escalation path. Every SLA in your obligations register should be visible in the model. Where it is not, the SLA exists in a document and nowhere else, which is the current situation you are supposed to be fixing.

**One diagram for everything.** If it does not fit legibly on one page, decompose it. A twelve-page L2 is not thorough, it is unreviewed.

### Naming

Tasks: verb plus object, specific. "Verify identity documents," not "Verification." Events: what happened. "Offer expired," not "Timer." Gateways: a question. "Within delegated authority?" Subprocesses: the same convention as tasks. Every element carries an ID in the convention from section 15, and the ID is in the shape data, not in the visible label.

## 9. Decision logic and rule externalization

The principle from section 8 restated because it determines the value of the whole programme: **credit policy does not belong in the process model.** It belongs in decision logic invoked by the process.

If policy lives in the process, every policy change is a process change, a requirement change, a build, a test cycle, and a release. Banks in that position change credit policy quarterly at best, which means the policy is always behind the risk environment. If policy lives in externalised decision logic owned by credit with proper governance, the change is a configuration with an approval workflow and a test. That difference is worth more over ten years than any other single element of the design.

### Use DMN alongside BPMN

Decision Model and Notation is the companion standard to BPMN and is designed for exactly this. A BPMN business rule task points at a DMN decision; the DMN expresses the logic as decision tables. Lucidchart's support for DMN shape libraries should be confirmed before you plan around it — if it is not available, decision tables in Excel with a strict template work fine, provided every business rule task in the BPMN references its table by ID.

What matters is not the notation but the separation. A decision table that a credit policy manager can read and correct is worth more than a technically perfect diagram they cannot.

### Structuring the decision model

Decompose into a decision requirements graph rather than one enormous table:

- Eligibility decision — knockouts, taken first on minimum data
- Identity and fraud decision — proceed, refer, stop
- Affordability decision — a calculation with its inputs and haircuts made explicit
- Risk grade decision — score, bureau data, internal behaviour
- Credit decision — combining risk grade, affordability, exposure, and policy rules
- Pricing decision — risk grade, product, term, security, relationship
- Conditions decision — which conditions attach, derived rather than selected

Each decision has stated inputs, stated outputs, and an owner. Each is independently testable, which is what makes UAT tractable — you can test the affordability decision exhaustively against its table without running whole applications through the system.

### Governance to design in now

- **Versioning.** Every rule change versioned, with effective dates. You must be able to reconstruct which version decided a specific application, for years, because that is what a regulator or an ombudsman will ask.
- **Approval workflow.** Who proposes, who reviews, who approves, and what testing is mandatory before a rule reaches production.
- **Simulation.** The ability to run a proposed change against historical applications and see the impact before it goes live. This is what makes business ownership of rules safe rather than reckless, and it is worth insisting on during platform selection.
- **Monitoring.** Rule hit rates and outcome tracking. A rule that never fires and a rule that fires on everything are both wrong.
- **Separation of duties.** The person who writes a rule cannot approve it.

### Where the boundary sits

Not everything should be externalised. Rules that are structural — the definition of an application, the states it can occupy, the legal sequence of transitions — belong in the process. Rules that are policy — thresholds, cut-offs, eligibility criteria, haircuts, authority limits — belong in decision logic. When you are unsure, ask: if credit wanted to change this next month, should that require a release? If no, externalise it.

## 10. Exception, SLA, and failure-path design

Happy-path design is easy and everyone does it. The difference between a model that survives build and one that gets rewritten is whether the failure paths are designed. In lending, non-happy paths are 30 to 50% of volume.

### Failure taxonomy — design a response for each

| Failure class | Example | Design response |
| --- | --- | --- |
| External service timeout | Bureau does not respond in 5s | Timer boundary event, retry policy, then proceed on partial data or refer |
| External service error | Screening provider returns an error | Error boundary event, fallback provider or manual path |
| Data insufficient | Thin bureau file, no income evidence | Alternative evidence path, or refer with a specific reason code |
| Customer non-response | Documents not supplied | Escalating reminders on timers, then defined lapse |
| Internal SLA breach | Case in referral queue beyond target | Timer boundary event, escalation to a named role |
| Authority unavailable | Approver absent | Delegation rules, enforced, with expiry |
| Downstream rejection | Core banking rejects booking | Error path with compensating action and a resolution queue |
| Customer change mid-process | Amount amended after offer | Message boundary event, re-invoke decision service |
| Customer withdrawal | Applicant withdraws | Message boundary event, terminate, retain per policy |
| Duplicate detected late | Same applicant, second application | Link, and route for a decision on which proceeds |

Every one of these happens today and is handled by someone noticing. That is precisely the gap.

### The partial-results design

The parallel data acquisition in section 7.3 needs an explicit sufficiency decision at the join, not a plain parallel join. Design it as: each branch has a timeout; at the join, a rule evaluates which results arrived and whether the set is sufficient to decide. Three outcomes — sufficient, proceed; insufficient but recoverable, retry or use an alternative source; insufficient, refer with a reason code naming the missing data.

This single design decision determines whether your origination platform's availability is the product of every provider's availability, or independent of it. Get it wrong and a bureau outage stops lending.

### SLA modelling

Every SLA in the obligations and service register appears in the model as a timer boundary event with a defined escalation path. Not as an annotation, and not as a line in a separate SLA document — as a modelled element, because that is what makes it enforceable and testable.

For each: what is the SLA, measured from and to what event, what happens at breach, who is notified, and does the clock pause when waiting on the customer. That last question is where most SLA disputes originate and it is almost never defined.

### Regulatory timing obligations

These are a distinct class and must be modelled explicitly, not treated as ordinary SLAs. Decline notification deadlines, disclosure timing, cooling-off periods, and any prescribed response window carry legal consequence. Each becomes a timer event in the model, a control in the register, and a mandatory UAT test case. Mark them visually — a distinct colour or a tag in shape data — so that no future change to the process quietly removes one.

## 11. Controls by design

Take the must-survive register from discovery workshop 6 and map every entry onto a specific element of the future-state model. Any obligation or control without a home in the new design is either being removed deliberately — which requires a documented risk acceptance from someone authorised to give one — or it is being removed by accident, which is how programmes fail compliance review after go-live.

### The mapping table

One row per control. This table is a required deliverable, not an optional artifact.

| Column | Content |
| --- | --- |
| Control ID | From the discovery register |
| Obligation it satisfies | Regulatory reference or internal policy |
| As-is implementation | How it works today, including manual controls |
| Future-state element | The specific BPMN element ID that carries it |
| Control type | Preventive or detective, automated or manual |
| Change | Unchanged, strengthened, automated, relocated, removed |
| Evidence produced | What the control leaves behind for audit |
| Test requirement | The UAT case ID that proves it |
| Sign-off | Compliance or risk, named, dated |

### Controls to design in rather than bolt on

- **Segregation of duties**, enforced by the system: assessment separate from approval, approval separate from disbursement authorisation, rule authoring separate from rule approval.
- **Delegated authority**, enforced rather than advisory, including temporary delegation with mandatory expiry.
- **Four-eyes** where required, with the second pair genuinely independent — a design where the same person can hold both roles under any circumstance is not a four-eyes control.
- **Immutable audit trail**: who did what, when, on what data, under which rule version. The rule version is the part usually missed and the part a regulator will ask for.
- **Decision explainability**: reason codes on every automated decision, retained and retrievable.
- **Data access control** by role, with sensitive data masked where the role does not require it.
- **Override logging**: every manual override of an automated outcome captured as structured data with reason and authority.
- **Reconciliation** between the origination record and the core banking record, automated, with breaks queued.

### The point worth making to the steering committee

Automation changes the control model rather than removing the need for one. Manual processes carry implicit controls — a person noticing something odd is a detective control, even if it appears in no register. When those steps are automated, those implicit controls disappear unless they are explicitly replaced. Work through the as-is manual steps being automated and ask what each person was implicitly catching. That question has found serious control gaps in a good number of automation programmes, and it is cheap to ask now and expensive to discover later.

## 12. Lucidchart mechanics and conventions

### Setup before drawing

Enable the BPMN 2.0 shape library rather than using generic flowchart shapes. Build a template document containing the standard set, the colour scheme, the shape data fields, and the title block, and have everyone work from it. Retrofitting shape data across 300 elements is a day you will not enjoy.

### Shape data — the thing that turns a diagram into a design artifact

Lucidchart shape data fields carry metadata that does not clutter the diagram. Define these on every element:

| Field | Purpose |
| --- | --- |
| Element ID | FS-L2-CA-030 style, per section 15 |
| Type | Manual, automated, hybrid |
| Closes gap | GAP-### references |
| Business rule | BR-### references, for rule tasks |
| Control | CTL-### references |
| SLA | Target and measurement basis |
| System | Which system performs it |
| Role | Who is accountable, for user tasks |
| Volume | Expected cases per month through this element |
| Status | Draft, reviewed, approved |

With shape data populated, you can produce conditional formatting views — highlight every manual step, every element carrying a control, every element with no gap reference — and export the metadata to feed the traceability matrix rather than transcribing it. This is the difference between Lucidchart as a drawing tool and Lucidchart as a design repository.

### Layers

Use layers for as-is and future-state overlay on the same canvas when presenting change. Toggling between them in a workshop is considerably more effective than two diagrams side by side, because people see what moved. Also useful: a layer for control annotations, toggled on for compliance review and off for the operations walkthrough.

### Structure and linking

One Lucidchart document per level per product family, with tabs for each L2. Hyperlink collapsed subprocesses to their child diagram so a reviewer can navigate the hierarchy without hunting. Link back from child to parent too — reviewers get lost otherwise.

Naming convention for documents and tabs: `FS-L2-[Stage]-[Product]-v[n]`. Consistent naming is what makes the set navigable by someone who is not you, which is the actual test of a design repository.

### Versioning and review

Use version history with named versions at each review milestone rather than relying on the automatic history. Lock approved diagrams. Track review status in shape data so a reviewer can see at a glance which elements have been signed off and which are still draft.

Comments in Lucidchart for review feedback, resolved with a note on what changed. Do not collect review feedback by email — it fragments and you will lose items.

### The export caveat

Before planning any handoff of BPMN XML from Lucidchart into a workflow engine or vendor tooling, run a real export and have the receiving team import it. Test with a diagram containing boundary events, call activities, and message flows, because those are where fidelity is most likely to be lost. If it works, good. If it does not, nothing is lost — the model is still the authoritative human-readable design, and the build team works from it plus the FRD, which is the normal arrangement anyway. What you must not do is promise a round-trip you have not tested.

## 13. Validating the future state

A future-state design that has only been reviewed is a design that has been read. Validation means testing it against things that can prove it wrong.

### Scenario walkthrough — the primary method

Take real cases from the discovery file sample and walk each through the future-state model, step by step, recording what happens. Not hypothetical cases — real ones, with their actual messiness. Minimum set:

- A clean auto-approval
- A thin-file applicant with no bureau history
- A self-employed applicant with variable income
- A joint application where one party fails a check
- A case where the bureau times out
- A case requiring a policy exception above the first authority level
- A valuation coming in below assumption after conditional approval
- An applicant amending the amount after offer
- A case where a condition precedent is never satisfied
- A duplicate application detected mid-process
- A customer withdrawal after documentation
- A booking rejected by core banking

If the model cannot handle a case, the model is incomplete. Record each as a design gap, not as an edge case to note. The last six on that list are where designs typically fall apart, and they are all routine occurrences.

### Volumetric validation

Apply the discovery volumetrics to the future-state design. For each path, estimate the volume flowing through it and the resulting work at each human task. Then check: does the implied headcount at each user task match the operating model assumption? A design that routes 40% of applications to manual underwriting while the business case assumes a 30% reduction in underwriting headcount is internally inconsistent, and finding that now is considerably cheaper than finding it in the first month of operation.

This analysis also produces your performance test targets and your capacity model, both of which someone will ask for later.

### Turnaround projection

Estimate future-state turnaround per path, using realistic service times rather than optimistic ones, and compare to the discovery baseline. State the assumptions explicitly. This projection becomes the benefit claim in the business case, so it will be quoted back to you after go-live. Be conservative now rather than explaining later.

### Review sequence

| Review | Audience | Question being asked |
| --- | --- | --- |
| Technical feasibility | Architecture, platform lead | Can this be built or configured as drawn? |
| Process owner walkthrough | Credit, operations, distribution | Does this work operationally? |
| Control review | Compliance, risk, audit | Is every obligation carried? |
| Scenario walkthrough | Underwriters, credit ops | Does it handle the real cases? |
| Design authority approval | Named authority | Approved for requirements development |

Run technical feasibility before the business reviews. There is no benefit in socialising a design the platform cannot deliver, and doing so trains stakeholders to expect things you will later withdraw.

### Validate against the gap register

Every gap dispositioned as "close by design" must point at a specific future-state element, and every future-state element that differs materially from the as-is must point at a gap. Run this check both directions. Elements with no gap reference are either unnecessary additions or gaps you failed to record — both worth knowing about before sign-off.

## 14. Change impact and operating model

A future-state process design implies an operating model change. If you deliver the diagrams without stating the implications, someone discovers them during implementation planning and the programme absorbs an unplanned workstream.

This is not scope creep on your part. It is stating what your design entails, which is part of designing it honestly.

### What to produce

**Role impact summary.** For each affected role: what the work becomes, what disappears, what skills are newly required, and the directional headcount implication. Be straight about this. A design that automates 40% of underwriting decisions has a headcount consequence, and a design pack that avoids saying so is not neutral — it is deferring a conversation that gets harder with time.

**Capability requirements.** Underwriters in an automated environment do different work: fewer routine cases, a higher proportion of complex and exception cases, and a new requirement to understand and challenge model output rather than apply rules manually. That is a different skill profile and often a different grade. Rules moving to business ownership means credit policy needs people who can author and test decision logic — a capability most credit teams do not currently have and cannot acquire in a training session.

**Organisational implications.** Skills-based routing may require team restructuring. Straight-through processing may make branch-based credit teams redundant as a structure. New control requirements may need a role that does not currently exist, such as rule change approval.

**Policy changes required.** Where the design assumes a policy change — a higher auto-approval threshold, a revised authority matrix, a changed document requirement — list each with the owner who must approve it. These have their own governance and lead times, frequently longer than the build, and they are a common cause of a technically complete platform launching in a degraded configuration.

**Transition considerations.** In-flight applications at cutover, parallel running, whether a phased rollout by product or channel is feasible given the design, and what the fallback is. Worth flagging early because the design can either enable or prevent a phased approach, and that is cheaper to influence now than later.

### Frame it as a dependency, not a recommendation

You are not the owner of the operating model change. But your design depends on it, and unowned dependencies are how programmes deliver working software into an organisation that cannot use it. Log each as a dependency with a named owner outside the programme, and report on them. If a dependency has no owner after two attempts to find one, escalate it rather than continuing to list it.

## 15. Traceability and handoff

The chain from the discovery pack extends through this phase. Every future-state element sits in the middle of it.

```mermaid
flowchart LR
  A[As-is element<br/>AS-###] --> B[Gap<br/>GAP-###]
  B --> C[Future element<br/>FS-###]
  D[Business rule<br/>BR-###] --> C
  E[Control<br/>CTL-###] --> C
  C --> F[Requirement<br/>BRD-###]
  F --> G[Spec<br/>FRD-###]
  G --> H[Test case<br/>UAT-###]
  E --> H
```

Note that controls trace directly to test cases as well as through the requirement path. A control must be proven whether or not anyone wrote a requirement for it, and that second edge is what stops a control being lost when a requirement is descoped.

### Element ID convention

`FS-L[level]-[stage]-[sequence]`, for example `FS-L2-CA-030` for the thirtieth element in the L2 credit assessment diagram. Stage codes: IN intake, KY identity and screening, DA data acquisition, CA credit assessment, UW underwriting, EX exception, OF offer, FU fulfilment, DB disbursement and booking.

The ID lives in shape data, not in the visible label, and it stays stable across versions. Never renumber — if an element is removed, its ID is retired, not reused. Reused IDs break the traceability matrix silently and the failure is very hard to find.

### What the FRD phase needs from you

Hand over a design pack that answers, for every element: what it does, who or what performs it, what data it consumes and produces, what rules govern it, what happens when it fails, what SLA applies, what control it carries, and which gap it closes. If an element cannot answer all nine, it will generate a clarification request during specification, and clarification requests at that stage cost days each.

### What the UAT phase needs from you

UAT scope derives from this design plus the rules catalog. From the future-state model specifically: every path through every diagram is a scenario; every gateway is a branch to test; every boundary event is a negative test; every control is a mandatory test. That arithmetic gives a defensible test case count now, which is what you should quote when someone asks how long UAT will take — rather than estimating it later under pressure.

Build the scenario inventory as you complete each L2, not at the end. The design is fresh in your head, and the act of enumerating test paths reliably exposes design gaps. Several of the scenario walkthrough failures in section 13 will be found this way.

### Keep the matrix generated, not maintained

With IDs in Lucidchart shape data, IDs in the Excel catalogs, and link types in Jira, the traceability matrix should be assembled by export rather than typed. A hand-maintained matrix is accurate on the day it is written and wrong within a fortnight, and everyone stops trusting it at about the same time they stop updating it.

## 16. Deliverables, quality gates, exit criteria

### Deliverables

| Deliverable | Tool | Approver |
| --- | --- | --- |
| Gap register, all three types, dispositioned | Excel | Design authority |
| Fit-gap log with dispositions, where a platform exists | Excel | Architecture + vendor |
| Future-state L0, as-is and future side by side | Lucidchart | Sponsor |
| Future-state L1 per product family | Lucidchart | Process owners |
| Future-state L2 per stage | Lucidchart | Process owners + architecture |
| Future-state L3 for decisioning, exception handling, disbursement | Lucidchart | Architecture |
| Decision model: decision requirements and tables | DMN or Excel | Credit policy |
| Control mapping table | Excel | Compliance + risk |
| Design decision log | Confluence | Design authority |
| Scenario walkthrough results | Confluence | Process owners |
| Volumetric and turnaround projection | Excel | Sponsor + operations |
| Change impact and dependency summary | Confluence | Sponsor |
| Traceability matrix | Generated | You |

### Quality gate per diagram

Run this before any diagram goes to review. It takes ten minutes and it prevents the review being spent on things you could have caught.

- [ ] Every element has an ID, a type, and a system or role in shape data
- [ ] Every gateway is labelled with an actual condition
- [ ] Every exception path terminates or returns to a defined point
- [ ] Every element with an SLA has a timer boundary event and an escalation path
- [ ] Every external interaction is a message flow to a separate pool
- [ ] No policy rule is expressed as a gateway chain
- [ ] Every lane is a role, not a system
- [ ] Every element traces to a gap, or is justified as a control or obligation
- [ ] Every control from the must-survive register has a home
- [ ] Fits legibly on one page
- [ ] Child diagrams linked from collapsed subprocesses, and back

### Exit criteria

Binary. Partial completion means the phase has not finished.

- [ ] Gap register complete, every row dispositioned by the design authority with a date
- [ ] Fit-gap complete where a platform exists, with customisation count reported to the sponsor
- [ ] Future-state L0 to L2 complete for all in-scope products and channels
- [ ] L3 complete for decisioning, exception handling, and disbursement
- [ ] Decision model complete and approved by credit policy
- [ ] Every must-survive control mapped to a future-state element and signed by compliance
- [ ] All twelve scenario walkthroughs passed, or failures logged as design gaps with owners
- [ ] Volumetric validation shows the design is consistent with the operating model assumption
- [ ] Technical feasibility confirmed by architecture, in writing
- [ ] Design decision log complete with rationale for every structural decision
- [ ] Change impact dependencies logged with named owners outside the programme
- [ ] Traceability matrix generates cleanly with no orphan elements
- [ ] Design authority approval recorded

### The two exit criteria that get skipped

Technical feasibility in writing, and the volumetric consistency check. Both are unglamorous and both are the ones that, when missing, produce the failure that gets discovered in build. Insist on them even when the schedule is tight — particularly then.

## 17. How this phase fails

| Failure mode | Why it happens | Countermeasure |
| --- | --- | --- |
| Gap list is generic best-practice, not your gaps | Discovery output was weak or unavailable | Evidence and confidence rating on every gap; refuse unsourced entries |
| Design ignores platform constraints | Nobody established the platform position | Section 4 before drawing; technical feasibility review first |
| Policy hard-coded into the process model | Modelled as gateway chains out of habit | Section 9; audit every diagram for gateway chains testing policy |
| Happy path only | Time ran out, exceptions felt like detail | Section 10 taxonomy; the twelve scenario walkthroughs |
| Customisations accumulate unnoticed | Each one approved individually | Report the running count and percentage at every steering meeting |
| Controls silently dropped | Nobody mapped the must-survive register | Section 11 mapping table as a mandatory deliverable |
| Design is operationally unworkable | Reviewed by managers, not operators | Scenario walkthroughs with actual underwriters |
| Headcount implication unstated | Uncomfortable conversation | Section 14; volumetric validation makes it unavoidable |
| Diagrams beautiful, metadata absent | Shape data felt like admin | Populate at creation; the quality gate checks it |
| Endless revision, no approval | No design authority named | Precondition in section 1 |
| Design done, requirements start from scratch | No traceability built during design | Section 15; IDs from the first diagram |
| Future state is the as-is with better screens | Legacy artefacts were never identified as such | The three-category split from the discovery pack |

### Anti-patterns to refuse

- **Designing the future state before the as-is is validated.** You will design against an imagined current process and the gap analysis will be unfalsifiable.
- **Accepting "the vendor will handle the process design."** The vendor designs for their product. You design for your business and your obligations. Both are needed and they are not the same activity.
- **Modelling to L4.** Beyond L3 you are writing a specification in diagram form, which is a worse specification and a worse diagram. Detail below L3 belongs in the FRD.
- **Treating STP rate as a design goal rather than a risk decision.** Maximising automation is not automatically correct. The correct rate is the one credit and risk will accept, and it is their call.
- **Producing one future-state design for all products.** Mortgage and unsecured personal lending do not share a process shape below L1. Forcing them to produces a model that fits neither.
- **Presenting the design before technical feasibility is confirmed.** You will spend the following weeks withdrawing elements, and each withdrawal costs credibility you need for the harder conversations later.

## 18. Timeline and effort

Six to eight weeks, starting after discovery exits. It runs longer than it looks because design generates disagreement, and resolving disagreement is calendar-bound rather than effort-bound.

| Week | Focus | Output |
| --- | --- | --- |
| 1 | Gap analysis: process and capability | Gap register populated, first dispositions |
| 2 | Design constraints, principles, L0, platform position | Design decision log, L0 approved, feasibility position |
| 3 | L1 per product family; decision model structure | L1 drafts, decision requirements graph |
| 4 | L2 intake through assessment; decision tables | L2 drafts, decision tables with credit policy |
| 5 | L2 decisioning through booking; L3 for the three complex areas | L2 and L3 drafts |
| 6 | Control mapping, scenario walkthroughs, volumetric validation | Control table, walkthrough results, design gaps found |
| 7 | Fit-gap where applicable, rework from walkthroughs, reviews | Fit-gap log, revised diagrams |
| 8 | Change impact, traceability, sign-off | Complete pack, design authority approval |

### Effort

45 to 60 BA days across two people, of which roughly 40% is drawing and 60% is analysis, walkthroughs, and resolving disagreement. If your plan treats this as a drawing exercise, it is wrong by more than a factor of two.

Stakeholder time is 50 to 70 person-hours, concentrated in weeks 4 to 7. Credit policy time for the decision model is the scarcest input and the most frequently underestimated — budget at least 15 hours from someone who can speak authoritatively about policy intent.

### If the schedule compresses

Cut in this order:

1. Reduce L3 to decisioning only, deferring exception and disbursement detail to the FRD
2. Design one product family fully, then delta-design the others
3. Reduce the scenario walkthrough set from twelve to the six that most stress the design — thin file, bureau timeout, exception above authority, valuation shortfall, post-offer amendment, booking rejection
4. Merge the process owner and scenario walkthrough reviews

— below this line, quality is materially affected —

5. Drop volumetric validation (you lose the operating model consistency check)
6. Drop the change impact analysis (the dependency becomes someone's surprise)
7. Reduce control mapping to a sample (do not do this — it is the one that fails a regulatory review)

Never cut: technical feasibility confirmation, the control mapping table, or the design decision log. The first two prevent expensive failures; the third is what lets you defend the design for the next two years without relitigating every choice from memory.

## 19. Appendix — templates

### Gap register (Excel column headers)

```csv
Gap ID,Title,Type,Category,Process Stage,As-Is Behaviour,As-Is Element ID,Desired Behaviour,Future Element ID,Root Cause,Frequency per Month,Impact per Occurrence,Annualised Impact,Evidence Basis,Confidence,Disposition,Disposition Rationale,Design Response,Owner,Target Date,Linked Finding,Linked Rule,Linked Requirement,Linked Test Case
```

### Fit-gap log (Excel column headers)

```csv
Fit Gap ID,Future Element ID,Requirement,Product Standard Behaviour,Fit Level,Gap Description,Options Considered,Disposition,Customisation Type,Upgrade Safe,Effort Estimate,Cost Estimate,Decision Owner,Decision Date,Rationale
```

### Control mapping (Excel column headers)

```csv
Control ID,Obligation Reference,As-Is Implementation,Future Element ID,Control Type,Preventive or Detective,Automated or Manual,Change,Evidence Produced,Residual Risk,Test Case ID,Compliance Sign-off,Date
```

### Design decision log (Confluence table)

```markdown
| ID | Decision | Alternatives considered | Rationale | Decided by | Date | Affects |
```

One row per structural decision. Alternatives considered is the column that matters — it is what stops the same debate reopening in three months, and it is the first thing you will be asked for when someone challenges the design.

### Element shape data (Lucidchart custom fields)

```csv
Element ID,Type,System,Role,Closes Gap,Business Rule,Control,SLA Target,SLA Measured From,Expected Volume,Review Status
```

### Scenario walkthrough record (Confluence template)

```markdown
# Scenario: [name]

**Source case** Discovery file sample reference
**Participants**

## Walkthrough
| Step | Future element ID | What happens | Issue found |

## Outcome
Handled cleanly / Handled with gaps / Not handled

## Design gaps raised
| ID | Description | Severity | Owner |
```

### BPMN diagram review checklist

The eleven-item quality gate from section 16, run before any diagram leaves your hands. Worth turning into a Confluence checklist that a second BA runs on your diagrams and you run on theirs — self-review on notation discipline is unreliable, because the errors are precisely the things you did not think to question while drawing.

### Decision table template

```csv
Rule ID,Condition 1,Condition 2,Condition 3,Outcome,Reason Code,Applicable Products,Effective From,Effective To,Version,Owner,Approved By
```

One table per decision from the decision requirements graph. Hit policy: first match, or collect, stated explicitly at the top of each table — an ambiguous hit policy is a defect that surfaces only when two rows both match, which will be in production.
