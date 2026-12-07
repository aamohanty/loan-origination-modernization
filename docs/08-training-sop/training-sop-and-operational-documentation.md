# Training, SOP & Operational Documentation — Design and Exemplar

Nov 19, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Status

The task names three artifacts as if they were one piece of work. They are not, and they are blocked to very different degrees.

| Asked for | Producible now | What is genuinely producible |
| --- | --- | --- |
| End-user training materials | Almost none | The training **strategy** — curricula, delivery model, competency gates |
| Standard operating procedures | Most of it | Process-level SOPs, with system steps marked as gaps. Section 4 is a complete worked one. |
| System admin guide | None, as asked | And it is normally the vendor's document, not yours. Section 8. |

### The sequencing argument, which matters more than the blockers

Even with a finished system in front of you, writing end-user training materials **now** would be the wrong call.

UAT exists to find things that need to change. Every enhancement accepted out of UAT invalidates a section of click-by-click training written before it — the screenshot, the field name, the step order. Write training in parallel with UAT and you write it twice, and the second pass happens in the compressed weeks before go-live when there is least time for it.

The standard sequence is: UAT → change freeze → training materials → train-the-trainer → go-live. What belongs in the slot the programme is in now is the **training strategy**: who needs to learn what, how it will be delivered, how competence gets evidenced, and who owns it. That is design work, it does not get invalidated by UAT, and it is on the critical path in a way nobody has acknowledged.

### Why this is not optional work

Training is a go-live gate, not a nice-to-have. You cannot put underwriters and loan operations staff onto a lending platform they have not been trained on and signed off as competent to use. In most regulated lending regimes, evidencing staff competence is itself a supervisory expectation rather than good practice.

That makes the absence of a training owner a dated problem, not a backlog item. Nobody has been named, and the curriculum with the longest lead time — rule authoring, section 7 — has been sitting unowned as assumption A-02 since 1 October.

### What this document gives you

The decomposition and sequencing above; an SOP standard and the register of SOPs the programme needs; **one complete SOP written out** as the exemplar to replicate; the training strategy; and the split between what you write and what the vendor supplies.

## 1. Three artifacts, three dependencies

They get bundled because they all look like "documentation." They answer different questions, for different readers, and depend on different things.

|  | End-user training | SOP | Admin guide / runbook |
| --- | --- | --- | --- |
| Answers | How do I use this system? | How does this business perform this process? | How is this system operated and administered? |
| Reader | Underwriter, loan ops, branch | Same people, plus audit and compliance | IT operations, platform admins |
| Lifespan | Until the next UI change | Years — outlives the platform | Until the next version |
| Owner | Training / L&D | The business function that owns the process | IT operations, with the vendor |
| Depends on | A built, frozen UI | Process design + business rules | The platform, and the vendor's own documentation |
| Survives a platform change? | No | **Mostly yes** | No |

### The row that matters: SOPs outlive the system

An SOP that says *"click Adjudicate, select from the dropdown, press Save"* is a training document wearing an SOP's cover. It dies with the next release.

An SOP that says *"the financial crime analyst reviews the match evidence, records one of True match, False positive or Requires escalation with a mandatory rationale, and does not disclose the review to the applicant or to customer-facing colleagues"* is a procedure. It is true regardless of platform, it is what audit asks for, and it is what survives the migration after this one.

Write SOPs at the process and policy level. Reference the system where a step happens in it, but do not make the system's screen layout the content. This is also exactly why most of an SOP is writable now and most of the training is not.

### The admin guide is largely not yours to write

If DEC-03 lands on a package, the vendor supplies the administration guide: installation, configuration reference, user administration, batch scheduling, backup and recovery, API reference, upgrade procedure. You do not write Temenos' or FIS's admin manual, and attempting to produces a worse copy that goes stale at the next release.

What the bank writes is the layer the vendor cannot: who approves a rule change here, what the access recertification cycle is here, what happens at 2am when the core banking batch window is missed, who is called and in what order. That is an **operational runbook**, it is a genuinely different document, and section 8 sets out the split.

If DEC-03 lands on custom build, the admin guide is yours — but it is written by the engineers who built it, with you specifying what it must cover, not drafting it.

### What this means for the task as assigned

One of the three can be substantially drafted now. One should be designed now and written after UAT. One is mostly somebody else's document and nobody has established whose, because DEC-03 is still open.

## 2. Sequencing

### When each piece can honestly be written

| Artifact | Earliest honest start | Gated by |
| --- | --- | --- |
| Training strategy and curricula | **Now** | Nothing |
| SOP standard and register | **Now** | Nothing |
| Process-level SOPs | **Now**, with marked gaps | Business rules catalog for threshold detail |
| Runbook structure and bank-side procedures | **Now** | Nothing |
| SOP system steps filled in | After UAT change freeze | A frozen build |
| End-user training materials | After UAT change freeze | A frozen build |
| Train-the-trainer | After materials, before go-live | Materials, trainers identified |
| Vendor admin documentation | On platform selection | DEC-03 |
| Runbook operational detail | After environment build | Platform, environments, monitoring |

### The change freeze is the pivot

Everything screen-level waits for it. That single dependency is what makes "draft training materials" the wrong task for this week and "design the training programme" the right one.

Worth being precise about what a change freeze means here: no further UI or workflow change except defect fixes. Enhancements accepted from UAT either land before the freeze or go to a post-go-live release. If the programme cannot hold that line, training materials will be wrong on day one and the trainers will know it before the learners do.

### Backward from go-live

This is the planning arithmetic nobody has done, and it is the reason this matters now rather than in February.

| Working back from go-live | Duration | Notes |
| --- | --- | --- |
| Go-live | — |  |
| Competency sign-off complete | 1 week before | Evidence retained; this is the gate |
| End-user training delivered | 2–3 weeks before | Across shifts and locations |
| Train-the-trainer | 1–2 weeks before that | Trainers need to use the system first |
| Materials written and reviewed | 3–4 weeks before that | The screen-level work |
| Change freeze | Start of that window |  |
| **Rule-authoring training** | **8–12 weeks before go-live** | Section 7 — the long pole, and unowned |

That totals roughly **eight to eleven weeks of training runway after the change freeze**, and the rule-authoring curriculum starts earlier than all of it.

Whoever is holding the go-live date should see that arithmetic now. If the date is fixed and the freeze has not been scheduled, the two are already in conflict and nobody has noticed.

### The compression that will be proposed

When the dates collide, the proposal will be to run training in parallel with UAT, or to shorten it to a half-day overview.

The honest response: parallel training means writing it twice and training people on behaviour that UAT is actively changing. A half-day overview is defensible for a reporting tool. It is not defensible for a platform where underwriters exercise delegated lending authority and the bank must evidence their competence to do so.

What genuinely compresses: fewer cohorts running concurrently with more trainers, and role-targeted curricula rather than one generic course everybody sits through. Both cost money rather than quality. Offer those before offering a shorter course.

## 3. SOP architecture

### The standard structure

Every SOP in the set uses these sections, in this order. Consistency matters more than elegance: an auditor who learns the shape once can find the control evidence in any of them.

| Section | Content |
| --- | --- |
| 1. Purpose | What this procedure achieves, in two sentences |
| 2. Scope | Products, channels, segments it applies to — and what it excludes |
| 3. Roles | Who performs, who approves, who is informed. Named roles, never individuals. |
| 4. Definitions | Terms with a specific meaning here |
| 5. Trigger | The event that starts this procedure |
| 6. Procedure | Numbered steps with decision points |
| 7. Controls | What must be recorded, by whom, and what the control is |
| 8. Escalation | When to escalate, to whom, within what time |
| 9. Exceptions | Departures from the procedure, and who authorises them |
| 10. Records | What is retained, where, for how long |
| 11. Related documents | Policy, other SOPs, requirement and control IDs |
| 12. Version control | Version, author, approver, effective date, review date |

### Rules for writing them

**Name roles, not people and not systems.** "The financial crime analyst" survives a reorganisation and a platform change. "Priya in FinCrime" and "the user with the FCA\_ADJ profile" do not.

**Procedure steps are what is done, not what is clicked.** Where a step happens in the system, say so and reference the screen generically. Screen names and field labels belong in training materials, which are allowed to go stale.

**Every control in the must-survive register appears in an SOP.** This is the mapping that makes the register operational. A control that exists in the system but in no procedure is a control nobody has been told to exercise.

**Write the exception path.** Most SOPs document the happy path and stop. The question an auditor asks is what happens when the system is down, when the approver is absent, when the evidence is ambiguous. Section 9 of each SOP answers it or the SOP is incomplete.

**Mark the gaps visibly.** Where a step depends on the business rules catalog or on a screen that does not exist, mark it `[GAP: ...]` rather than inventing a threshold. The gaps are useful — they are the specification of what you still need.

### Ownership

The business function that performs the process owns its SOP. Not the programme, and not you.

| Domain | SOP owner |
| --- | --- |
| Intake and application capture | Head of Distribution |
| Verification, screening, documents | AML / Financial Crime lead |
| Credit assessment and decisioning | Head of Credit |
| Underwriting, authority, exceptions | Chief Underwriter |
| Offer, conditions, disbursement | Head of Operations |
| Controls and reporting | Risk and Compliance |

You draft; they own, approve and maintain. An SOP owned by the programme becomes orphaned at go-live, and the first time it is wrong nobody has the standing to fix it.

### Numbering

`SOP-[domain]-[nnn]`, domains matching the requirement prefixes already in use: `INT`, `VER`, `ASM`, `UW`, `FUL`, `CTL`. IDs are permanent; a retired SOP's number is not reused.

## 4. Worked exemplar — SOP-VER-004

A complete SOP, written to the standard in section 3. Screening adjudication is the right one to write first: it is control-critical, it carries a legal constraint most people get wrong, and roughly 80% of it is process rather than screens — so it is largely writable today.

The `[GAP]` markers are deliberate. They are the specification of what you still need from the build and from Compliance.

---

### SOP-VER-004 — Screening Hit Adjudication

**Owner** AML / Financial Crime lead · **Version** 0.1 Draft · **Status** Pending review

#### 1. Purpose

To adjudicate matches raised by sanctions, PEP and watchlist screening against applicants and related parties, so that true matches are escalated and acted on, and false positives are cleared without delaying the application unnecessarily.

#### 2. Scope

Applies to every screening match raised against any party on a loan application — applicant, joint applicant, guarantor or co-borrower — at either screening point: application submission, and pre-disbursement re-screening.

Excludes transaction monitoring alerts and screening of existing customers outside an origination event, which are covered by the financial crime operations procedures.

#### 3. Roles

| Role | Responsibility |
| --- | --- |
| Financial crime analyst | Adjudicates matches; records decision and rationale |
| Senior financial crime analyst | Adjudicates escalated matches; approves persistent false-positive discounts |
| Money Laundering Reporting Officer (or delegate) | Receives true-match escalations; decides reporting obligations |
| Underwriter / loan operations | **No role in adjudication.** Must not be informed of adjudication status. See 7.3. |

#### 4. Definitions

| Term | Meaning here |
| --- | --- |
| Match | A screening result above the configured matching threshold |
| True match | The party is the listed entity |
| False positive | The party is not the listed entity, despite data similarity |
| Requires escalation | Insufficient evidence to determine, or the match carries a reporting trigger |
| Persistent discount | A recorded false-positive determination suppressing the same party-entry match for a defined review period |
| Tipping off | Disclosing, to the subject or to a third party, that a financial crime review is or may be taking place |

#### 5. Trigger

A screening match is raised against any party and routed to the financial crime adjudication queue. Raised automatically; analysts do not self-select cases.

#### 6. Procedure

**6.1 Receive and open**

1. The match arrives in the adjudication queue with the matched list entry, the matching party data, the match score, the full party record and any prior adjudication for that party.
2. The analyst opens the match. The case is not self-assigned from a general pool. `[GAP: confirm allocation model — push or pull — once FR-CSE-001 routing is built]`

**6.2 Assess**

3. Compare the party's identity data against the list entry: name, date of birth, nationality, known addresses, identifiers.
4. Where the available data is insufficient to determine a match either way, request further information through the originating channel **without stating the reason**. See 7.3.
5. Consider any prior adjudication for the same party and entry. A prior false positive does not automatically carry forward if the list entry has since been amended.

**6.3 Decide**

6. Record exactly one outcome: `True match`, `False positive` or `Requires escalation`.
7. Record a rationale. Mandatory in all three cases. The rationale states what evidence was compared and what distinguished or confirmed the match.
8. Where the outcome is `False positive` and the analyst judges that the same match will recur, raise a persistent discount request for senior approval (see 6.5).

**6.4 On a true match**

9. Escalate to the MLRO or delegate immediately. Do not wait for a batch or a scheduled review.
10. The application is **held**, not declined. The decision on the application follows the MLRO's determination and any resulting reporting obligation.
11. Do not communicate the reason for the hold to the applicant, the relationship manager, the broker, or any customer-facing colleague.

**6.5 Persistent discounts**

12. A persistent discount requires approval by a senior financial crime analyst other than the one who adjudicated.
13. The discount applies to a specific party and a specific list entry. It is not a blanket exclusion of the party from screening.
14. The discount lapses at the end of the configured review period, or immediately if the list entry is amended, whichever is sooner.

**6.6 Pre-disbursement re-screening**

15. Matches raised at pre-disbursement follow the same procedure, with one difference: disbursement is blocked until adjudication completes. There is no override at any authority level.
16. A new match at pre-disbursement that was not present at application is treated as a material change and escalated regardless of the earlier outcome.

#### 7. Controls

| Ref | Control | Evidence |
| --- | --- | --- |
| CTL-AML-01 | Every match is adjudicated by a qualified analyst before the application proceeds | Adjudication record with analyst ID, outcome, rationale, timestamp |
| CTL-AML-03 | Persistent discounts are approved by a second person and expire | Approval record with both identities; expiry date |
| CTL-AML-04 | Screening is re-executed before disbursement and blocks release on a new match | Pre-disbursement screening record; blocked-release log |
| 7.3 | **Tipping off** — adjudication status is not disclosed to the applicant or to customer-facing colleagues, and is not inferable from application status, timing, or any notification | Status mapping showing screening holds are indistinguishable from ordinary assessment. Tested by UAT-CTL-007. |

#### 8. Escalation

| Situation | Escalate to | Within |
| --- | --- | --- |
| True match | MLRO or delegate | Immediately |
| Evidence insufficient after information request | Senior analyst | `[GAP: confirm SLA with Financial Crime]` |
| Match on a politically exposed person requiring enhanced review | Senior analyst | `[GAP: confirm]` |
| Analyst has a personal connection to the party | Senior analyst, immediately; analyst does not adjudicate | Immediately |

#### 9. Exceptions

| Situation | Procedure |
| --- | --- |
| Screening provider unavailable | Applications hold at the screening gate. **No bypass exists at any authority level.** Hold is not communicated as a screening issue. |
| Adjudication queue exceeds capacity | Escalate to Financial Crime lead for resource; do not relax the threshold to reduce volume |
| System unavailable during adjudication | Manual adjudication against the BCP procedure; record retrospectively on recovery `[GAP: BCP procedure not yet written]` |

#### 10. Records

| Record | Retained | Period |
| --- | --- | --- |
| Adjudication decision, rationale, analyst, timestamp | Origination platform audit store | `[GAP: confirm with Compliance — pending DEC-01]` |
| Match evidence as presented | Origination platform | `[GAP: as above]` |
| Persistent discount and its approval | Origination platform | Life of the discount plus retention period |
| MLRO escalation and determination | Financial crime case system | Per financial crime records policy |

#### 11. Related documents

Requirements BR-VER-003, BR-VER-004; functional FR-VER-002, FR-VER-003; stories US-VER-004, US-VER-005; controls CTL-AML-01, CTL-AML-03; tests UAT-CTL-006, UAT-CTL-007; AML policy `[GAP: reference once DEC-01 confirms the regime]`.

#### 12. Version control

| Version | Date | Author | Approver | Change |
| --- | --- | --- | --- | --- |
| 0.1 | 19 Nov 2026 | BSA | Pending | Initial draft from FRD; nine gaps marked |

Review cycle: annually, or on any change to the screening rule set, the list provider, or the applicable regime.

---

### What the gaps tell you

Nine `[GAP]` markers in one SOP. Five are Compliance questions that trace back to DEC-01; three need a built system; one needs a BCP procedure nobody has written.

That is the useful output of drafting SOPs early. Each gap is a specific, answerable question with a named owner — considerably more actionable than "the regulatory position is unresolved."

## 5. The SOP register

Twenty-four SOPs for phase 1 as scoped. The status column is the honest one: **W** writable now, **P** partial with marked gaps, **B** blocked on a built system.

| ID | Procedure | Owner | Status |
| --- | --- | --- | --- |
| SOP-INT-001 | Receiving and creating an application | Distribution | P |
| SOP-INT-002 | Handling an incomplete or abandoned application | Distribution | P |
| SOP-INT-003 | Multi-party application handling | Distribution | W |
| SOP-INT-004 | Concurrent application detection and handling | Distribution | W |
| SOP-VER-001 | Identity verification and the documentary fallback | FinCrime | P |
| SOP-VER-002 | Risk tiering and enhanced due diligence | FinCrime | W |
| SOP-VER-003 | Document collection, validation and chasing | Operations | P |
| **SOP-VER-004** | **Screening hit adjudication** | **FinCrime** | **Drafted — section 4** |
| SOP-VER-005 | Duplicate and near-duplicate resolution | FinCrime | W |
| SOP-ASM-001 | Handling a referred application | Credit | P |
| SOP-ASM-002 | Income and affordability assessment | Credit | B — rules catalog |
| SOP-ASM-003 | Decisioning on partial or unavailable data | Credit | W |
| SOP-ASM-004 | Credit policy rule change | Credit Policy | W |
| SOP-ASM-005 | Rule change simulation and approval | Credit Policy | W |
| SOP-UW-001 | Underwriting a referred case | Chief Underwriter | P |
| SOP-UW-002 | Exercising delegated lending authority | Chief Underwriter | W |
| SOP-UW-003 | Temporary delegation of authority | Chief Underwriter | W |
| SOP-UW-004 | Raising and approving a policy exception | Credit | W |
| SOP-UW-005 | Declining and communicating a decline | Credit | B — DEC-01 |
| SOP-FUL-001 | Offer issuance and acceptance | Operations | P |
| SOP-FUL-002 | Conditions precedent management and waiver | Operations | W |
| SOP-FUL-003 | Pre-disbursement checks and release | Operations | W |
| SOP-FUL-004 | Booking failure and reconciliation break handling | Operations | B — SPIKE-01 |
| SOP-CTL-001 | Access review and role recertification | Risk | W |

### What the counts say

| Status | Count |
| --- | --- |
| Writable now (W) | 13 |
| Partial, gaps marked (P) | 7 |
| Blocked (B) | 3 |
| Drafted | 1 |

**Thirteen SOPs can be written today**, and seven more can be drafted to perhaps 70% with gaps marked. That is the great majority of the set, and it is real deliverable work available this week.

### Why so many are writable

Because they are procedures about how the business works, not about how a system works. Who holds authority, what evidence satisfies a condition, who approves a waiver, what happens when an approver is absent — none of that waits for a platform.

The three genuine blocks are instructive: SOP-ASM-002 needs the rules catalog, SOP-UW-005 needs the jurisdiction for the decline notification obligation, and SOP-FUL-004 needs SPIKE-01's finding on core banking failure behaviour. Those are the same three blockers as everywhere else in this programme.

### Suggested drafting order

Controls first, for the same reason UAT sequences them first: they are non-negotiable, and drafting them surfaces the Compliance questions earliest.

1. SOP-VER-004 (done), SOP-UW-002, SOP-UW-003, SOP-FUL-003, SOP-CTL-001 — the authority and control set
2. SOP-ASM-004, SOP-ASM-005 — rule change governance, which the section 7 curriculum depends on
3. SOP-UW-004, SOP-FUL-002, SOP-VER-002, SOP-VER-005 — the remaining writable set
4. The seven partials, to 70%, with gaps marked
5. The three blocked ones, when their blockers clear

At roughly a day each for a first draft plus owner review, the writable thirteen are about three weeks of work.

## 6. Training strategy

Designable now. The materials are not, but the programme they belong to is, and it has the longer lead time.

### Role-based curricula, not one course

The default is a single two-day course everybody sits through, which bores half the room and underserves the other half. Build by role instead.

| Curriculum | Audience | Duration | Content focus |
| --- | --- | --- | --- |
| **Application capture** | Branch, contact centre, digital support | 0.5 day | Intake, pre-fill, consents, status, resumption |
| **Loan operations** | Processors | 2 days | Documents, conditions, fulfilment, disbursement, break handling |
| **Underwriting** | Underwriters | 2 days | Case assembly, decisioning output, referral reasons, authority, exceptions |
| **Authority and exceptions** | Senior underwriters | +0.5 day | Dual approval, delegation, exception approval, conflict blocking |
| **Financial crime** | Analysts | 1 day | Adjudication, suppression, escalation, tipping-off discipline |
| **Rule authoring** | Credit policy | **5 days + supervised practice** | Section 7 |
| **Operational management** | Ops managers, team leaders | 1 day | Queues, allocation, SLA monitoring, reporting |
| **System administration** | IT ops, platform admins | Vendor-led | Section 8 |

Stacking matters: an underwriter with exception authority takes underwriting plus the half-day extension, not a separate course.

### Delivery

| Method | Use for | Not for |
| --- | --- | --- |
| Instructor-led, hands-on in a training environment | Everything judgement-based: underwriting, adjudication, rule authoring | Simple procedural tasks |
| Self-paced walkthroughs | Navigation, single procedural tasks | Anything requiring judgement |
| Quick reference cards | At-desk support for sequences people run weekly rather than daily | Initial learning |
| Floorwalking, first two weeks post-go-live | The real learning period | A substitute for training |

Floorwalking is consistently under-resourced and it is where most of the actual competence forms. Budget it as part of training, not as support overhead.

### The training environment is a dependency nobody has raised

Hands-on training needs its own environment: stable, separate from UAT, with resettable data so each cohort starts clean, and enough user accounts for a full cohort with correct roles and authority levels.

This is a distinct environment from UAT and from pre-production. It has not been requested, it has a lead time, and training cannot run without it. Add it to the environment list alongside the two that have been outstanding since October.

### Competency sign-off

Attendance is not competence, and attendance registers are not evidence.

| Role | Evidence required before go-live access |
| --- | --- |
| Underwriter | Completes three scenario cases unaided, including one exception; assessed by Chief Underwriter or delegate |
| Senior underwriter | As above plus a dual-approval and a delegation scenario |
| Financial crime analyst | Adjudicates three seeded matches including one true match; assessed by FinCrime lead |
| Credit policy author | Section 7 |
| Loan operations | Completes a conditions-to-disbursement case unaided |
| Branch / contact centre | Completes an application capture and a status enquiry |

Record the assessment, the assessor and the date. In a regulated lending environment this is the artifact that evidences staff are competent to exercise the authority granted to them, and it will be asked for.

**System access follows sign-off, not the other way round.** Granting production access on scheduled training completion rather than demonstrated competence is the shortcut that makes the whole exercise decorative.

### Who owns this

Nobody, currently. It needs a named training lead with the same standing as the test lead — a role that is also unfilled. The curricula above are a design; somebody has to build and deliver them, and that person does not exist on the programme today.

## 7. The rule-authoring curriculum

The longest-lead, highest-stakes curriculum in the programme, and the one nobody owns.

### Why it is different from the others

Every other curriculum teaches people to use a system. This one qualifies people to **change credit policy without a software release** — which is the central capability the whole business case rests on (BR-ASM-001, OBJ-03, BEN-05).

A credit policy author who misconfigures a threshold does not produce a usability complaint. They change who the bank lends to, at volume, until somebody notices. That is a different order of risk from a mis-clicked document upload, and it needs a different order of training.

### The dependency that has been open since 1 October

> **A-02:** Credit Risk will staff and train a team to manage rule configurations in the new engine. **Owner:** Head of Credit · **Target:** 1 Nov 2026 · **Impact if invalid:** BR-ASM-001 capability remains unused; IT release dependency persists.

That target date passed eighteen days ago. No team has been named and no training has been designed.

If this does not resolve, the programme delivers a configurable rules engine that nobody is qualified to configure, and credit policy changes continue to go through IT — which is the problem the programme exists to fix. EP-04 would be built, tested, shipped and unused.

### What the curriculum has to cover

| Module | Content | Days |
| --- | --- | --- |
| Decision model structure | The decision requirements graph; how eligibility, affordability, risk grade, credit and pricing decisions compose | 1 |
| Reading and writing decision tables | Conditions, outcomes, hit policy, completeness, overlap detection | 1 |
| Boundary and precedence | Inclusive versus exclusive thresholds; evaluation order; what happens when two rules both match | 0.5 |
| Versioning and effective dating | Creating versions, effective date ranges, which version governs a decision | 0.5 |
| Simulation | Running a proposed change against historical applications; reading the impact report; what a dangerous result looks like | 1 |
| Governance | Author versus approver, separation of duties, what requires Credit Policy Forum, what requires Risk | 0.5 |
| Monitoring | Rule firing frequency, override rates, zero-trigger and always-trigger rules, degradation | 0.5 |
| **Supervised practice** | Real changes in a non-production environment, reviewed by an experienced author | **4–6 weeks** |

Five taught days, then supervised practice. The practice period is the part that gets cut and is the part that matters.

### Competency sign-off

Stricter than any other role.

| Requirement | Assessed by |
| --- | --- |
| Author a rule change, run simulation, interpret the impact report correctly | Head of Credit Policy |
| Correctly identify the boundary behaviour of a threshold change | Head of Credit Policy |
| Correctly refuse a change that should not be made, and state why | Head of Credit Policy |
| Demonstrate the approval path and why self-approval is blocked | Risk |

The third row is the one worth insisting on. A credit policy author who can execute any change requested is not competent; one who can recognise a change that needs challenging is.

### Capacity, not just competence

Two people minimum, and they cannot be the same two who approve — separation of duties (US-RUL-002, CTL-GOV-02) requires author and approver to be different people, and the role conflict is blocked at assignment.

So the real staffing need is **at least two authors and two approvers**, four people, trained and signed off. With holidays and attrition, three and three is the realistic figure. Nobody has been asked for four to six people.

### The escalation

This is the single most consequential unowned item in the programme, more so than the environments, because it is the one that makes the main benefit unreachable rather than merely delayed.

It needs to go to the Head of Credit as a dated request for named people, not as a reminder that A-02 is outstanding. Working back from any plausible go-live, recruitment or redeployment plus five taught days plus four to six weeks of supervised practice means **starting roughly twelve weeks before go-live**. That is the number to put in front of them.

## 8. Operational runbook

### What the vendor supplies versus what you write

Under a package decision, this split is the whole answer to "write the system admin guide."

| Vendor supplies | Bank writes |
| --- | --- |
| Installation and upgrade procedure | Who approves an upgrade here, and the test gate before it |
| Configuration reference | Which configuration this bank uses, and why |
| User administration mechanics | Who approves access, the recertification cycle, the conflict matrix |
| Batch scheduling reference | This bank's batch windows, dependencies, and what breaks if one is missed |
| Backup and recovery procedure | RTO/RPO commitments, who declares an incident, who is called |
| API reference | Which interfaces this bank uses and their provider contacts |
| Monitoring hooks | What is alerted on, to whom, at what threshold, out of hours |
| Troubleshooting guide | The escalation path and the vendor support contract terms |

The right-hand column is the runbook. It is real, it is yours, and no vendor will write it.

### Runbook contents

| Section | Why it matters here |
| --- | --- |
| Service description and criticality | Origination down means no lending; establishes the tier |
| Operating hours and maintenance windows | Must not collide with core banking batch |
| Environment inventory | Production, pre-prod, UAT, **training** (section 6), test |
| Access administration | Role model, approval path, recertification, the conflict pairs that must stay blocked |
| Rule change operations | The IT-side procedure supporting SOP-ASM-004 |
| Batch and interface monitoring | Core banking window, bureau availability, screening provider |
| Alert catalogue | Each alert, what it means, who acts, out-of-hours path |
| Incident classification | Severity, who declares, who is notified |
| Common failure runbooks | One page per failure mode — see below |
| Business continuity | The manual fallback, and who invokes it |
| Disaster recovery | RTO, RPO, failover procedure, last test date |
| Vendor support | Contract terms, severity definitions, contacts, escalation |

### The failure runbooks worth writing first

One page each, and they map directly onto the failure taxonomy already designed in the integration map:

| Failure | Operational question it answers |
| --- | --- |
| Bureau unavailable | How long before this is an incident? Who decides to keep lending on partial data? |
| Screening provider unavailable | Applications are holding and the queue is growing. Who is told, and when does it escalate? |
| Core banking booking failures | How are queued bookings monitored? Who works the resolution queue? |
| Reconciliation breaks accumulating | Who owns the break queue, and what is the threshold for escalation? |
| Decision service unavailable | Applications holding. Who is called at 2am? |
| Audit store unwritable | Transactions are failing by design (UAT-CTL-002). Who knows that is correct behaviour? |

The last one is worth singling out. When the audit store fails, business transactions stop — that is the control working as specified. Without a runbook entry saying so, the first-line response at 3am will be to find a way to let transactions through, and someone will succeed.

### Dependency

All of this needs DEC-03. Under a package, most of the left-hand column arrives with the vendor and your job is the right. Under custom build, both columns are yours and the engineering team writes the first.

Seven weeks open. The runbook structure above is writable now; its content is not.

## 9. Documentation governance

Documentation that nobody owns goes stale, and stale procedure documents are worse than none: people follow them, and they are wrong.

### Ownership and review

| Artifact | Owner | Approver | Review cycle |
| --- | --- | --- | --- |
| SOP | The business function performing the process | Function head; Compliance where it carries an obligation | Annually, or on process, system or regulatory change |
| Training materials | Training lead | Function head | Each release affecting the UI |
| Training curriculum | Training lead | Function head | Annually |
| Competency records | HR or the function | — | Retained per policy |
| Operational runbook | IT operations | Service owner | Quarterly, and after every incident |
| Failure runbooks | IT operations | Service owner | After each invocation |

**The programme owns none of these after go-live.** Hand them over explicitly, with named recipients, as part of transition. An artifact still sitting with the programme six months after go-live is an orphan.

### Change control

SOPs change under their owner's change process, not the programme's. But two triggers come from the programme side and need a standing link:

| Trigger | Consequence |
| --- | --- |
| A credit policy rule change (SOP-ASM-004) | Check whether any SOP states the threshold. If so, it changes too. |
| A system release altering a procedure step | The affected SOPs and training materials are identified before release, not after |

The second needs someone on the release process whose job is to ask which documents this release invalidates. Without it, release notes go out and the SOPs quietly drift.

### The trap with thresholds in SOPs

The whole point of EP-04 is that credit policy changes without a release. If SOPs restate thresholds in their text, every policy change now also requires an SOP revision and re-approval — which reintroduces exactly the friction the programme exists to remove, in a different document.

**Reference the rule, do not restate the value.** *"The applicable debt-service ratio limit for the product, as configured in the decision service"* — not *"45%"*. Where a reader genuinely needs the current value, point them at the live configuration, which is authoritative anyway.

This single convention is worth stating to every SOP owner before drafting starts. Retrofitting it across twenty-four SOPs after they are written and approved is a painful exercise.

### Where these live

SOPs and runbooks belong in the bank's document management system under its existing controls — version, approval, retention, retrieval. Not in Confluence, not in a programme folder, not in SharePoint unless that is already the system of record.

An auditor asking for the screening adjudication procedure in force on a given date needs a system that can answer that. The programme's wiki cannot.

## 10. What to do now

### This week

| Action | Why |
| --- | --- |
| Take the rule-authoring staffing to the Head of Credit as a dated request for four to six named people | A-02's target passed on 1 November. Twelve-week lead time. This is the one that makes the main benefit unreachable. |
| Put the training runway arithmetic in front of whoever holds the go-live date | Eight to eleven weeks after change freeze. If the date is fixed and the freeze is unscheduled, they are already in conflict. |
| Request the training environment | Not on anyone's list. Separate from UAT. Has a lead time. |
| Ask for a named training lead | The curricula are designed; nobody is assigned to build or deliver them. |
| Circulate SOP-VER-004 to the Financial Crime lead | It is a real draft. Their review produces the first owner sign-off and tests the standard. |

### Next three weeks

Draft the thirteen writable SOPs, controls first, in the order in section 5. Roughly a day each plus owner review. Collect the `[GAP]` markers as you go — they accumulate into a specific list of questions for Compliance, most of which trace to DEC-01, and a specific list of what you need from the build.

That gap list is worth more than another escalation email. "Nine questions, named owners, here they are" moves faster than "the regulatory position is unresolved."

### After the change freeze

Training materials, train-the-trainer, the SOP system steps, the runbook content. None of it before.

### What not to do

**Do not draft click-by-click training materials now.** There is no UI, and if there were, UAT would invalidate them. The strategy is the deliverable for this phase.

**Do not write the vendor's admin guide.** Establish the split in section 8 once DEC-03 lands, and write the runbook column.

**Do not put threshold values in SOP text.** Section 9. It is cheap to get right now and expensive to retrofit across twenty-four approved documents.

### The honest status of this task

One of the three artifacts is substantially deliverable and section 4 is a real draft of it. One is correctly designed and incorrectly sequenced — doing it now means doing it twice. One is largely somebody else's document and nobody has established whose, because DEC-03 has been open for seven weeks.

The item worth acting on today is not in the task as assigned. It is A-02: four to six people who need twelve weeks of lead time, requested eighteen days late, for the capability the business case rests on.
