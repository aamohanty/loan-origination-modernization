# User Stories, Acceptance Criteria & Sizing — Loan Origination

Oct 6, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Read this first

### 1. Story points cannot be assigned by a business analyst. They are not a property of the story.

A story point is a measure of effort *relative to other stories, for one specific team, calibrated against that team's own history*. The same story is a 3 for a team that has built this kind of thing before and an 8 for a team that has not. The number carries no meaning until a team has agreed a reference scale and estimated together.

If a BA hands a delivery team pre-assigned points, three things happen. The team anchors on the numbers instead of discussing the work, which destroys the only real benefit of estimation — the conversation that surfaces hidden complexity. Velocity becomes meaningless, because it is measured against a scale nobody calibrated. And when delivery runs over, the estimates are blamed on the BA rather than examined as a planning signal.

So this document carries **provisional relative sizes**, not story points. They are a starting position for the team's first estimation session: a ranking of stories by complexity, with the reasoning stated so the team can argue with it. Section 3 sets out the reference ladder and how to run the recalibration. Expect the team's numbers to differ, and treat large differences as the most useful output of the session — a story where your size and theirs diverge by a factor of three is a story one of you has misunderstood.

If the programme genuinely needs an effort figure before a team exists — for budgeting — that is a different question, and it is answered with a T-shirt-sized estimate plus a stated range, not with points. Section 3 covers that too.

### 2. Stories and the FRD will duplicate each other unless you decide which one governs.

You now have a comprehensive FRD with acceptance criteria, and you are being asked for user stories with acceptance criteria. Those are the same information in two tools, with two change paths, maintained by two processes. They will diverge, usually within a month, and from then on nobody knows which is right.

Pick one. In a regulated lending programme with a signed BRD and FRD, the usual correct answer is: **the FRD is the specification, and stories are delivery slices that reference it.** A story carries the slice, the user value, the scenarios being delivered in that slice, and a link to its FR. It does not restate the FR. Where a story's acceptance criteria and the FR disagree, the FR governs and the story is corrected.

The alternative — stories as the specification, FRD reduced to an architectural overview — is viable but means the FRD stops being the approved artifact, which has governance consequences you would need Compliance to accept.

The stories in sections 5 to 12 are written on the first model. They are slices with scenarios, each tracing to its FR. Where a scenario here is more specific than the FR, that is a gap in the FR worth fixing there rather than only here.

### 3. Given-When-Then does not fit every requirement, and forcing it produces worse criteria.

GWT expresses behaviour: a precondition, a single action, an observable outcome. It works well for most of this platform. It works badly for constraints, data rules, and non-functional requirements — "Given the system, when it runs, then audit records are immutable" is a sentence shaped like a test that tests nothing.

Section 2 sets out where to use GWT and what to use instead. Being disciplined about this is worth more than format consistency.

### Standing caveat

The upstream chain — discovery, gap analysis, future-state design — has still not been executed. These stories inherit that. They are well-formed and specific, and they are derived from the authored BRD and FRD rather than from your organisation's evidence. Size them, sequence them, use them to plan. Do not treat the scenarios as validated behaviour until the FRs they reference are.

## 1. Story architecture and traceability

```mermaid
flowchart LR
  B[BRD<br/>BR-###] --> F[FRD<br/>FR-###]
  F --> E[Epic<br/>EP-##]
  E --> S[Story<br/>US-###]
  S --> C[Scenario<br/>GWT]
  C --> T[Test case<br/>UAT-###]
  G[Gap<br/>GAP-###] --> B
```

Eight epics, aligned to the FRD modules rather than invented separately. Aligning them keeps traceability generated rather than maintained, and means an FR change points at exactly the stories affected.

| Epic | Scope | FRD module | Stories |
| --- | --- | --- | --- |
| EP-01 | Application capture and orchestration | FR-CAP | 9 |
| EP-02 | Verification, screening, documents | FR-VER | 10 |
| EP-03 | Data acquisition and decision execution | FR-ACQ, FR-DEC-001/004 | 7 |
| EP-04 | Rule configuration, versioning, simulation | FR-DEC-002/003 | 6 |
| EP-05 | Underwriting, authority, exceptions | FR-CSE, FR-EXC | 11 |
| EP-06 | Offer, documents, conditions | FR-OFR | 9 |
| EP-07 | Disbursement and core banking | FR-DSB | 8 |
| EP-08 | Controls, audit, reporting | FR-SEC, BR-CTL | 8 |

Roughly 68 stories for phase 1 as scoped. That number is useful now: at a conventional sprint capacity it gives you a provisional release length to quote when someone asks, and section 14 does that arithmetic.

### What belongs at each level

| Level | Holds | Does not hold |
| --- | --- | --- |
| Epic | A coherent capability, a business outcome, its FR range | Acceptance criteria |
| Story | One slice of user-visible value, deliverable in a sprint | Technical tasks |
| Scenario | One behaviour, in GWT | Multiple actions |
| Task | Implementation work, created by the team | Business intent |

Tasks are the team's, not yours. A BA writing tasks is doing the team's planning for them and will get it wrong.

### Traceability fields on every story

Traces to (FR IDs, BR IDs), epic, provisional size, dependencies, and the control IDs it carries if any. The last field matters more than it looks: a story carrying a regulatory control cannot be descoped in a sprint planning trade-off without Compliance, and the field is what makes that visible at the moment the trade-off is being made rather than afterwards.

### Stories that are not user stories

Three kinds appear in this backlog and should not be forced into the "As a... I want... so that..." template:

- **Enabler stories** — infrastructure, environment setup, interface stubs. Written as a statement of what is enabled and what it unblocks.
- **Spikes** — timeboxed investigation where the unknown is large enough that estimation is meaningless. Sized by the timebox, not by complexity. Section 3 says when to use one.
- **Compliance stories** — where the beneficiary is the regulator or the auditor, not a user. Write them as a control statement with evidence criteria. Pretending the auditor is a persona produces contorted stories and obscures that the work is non-negotiable.

## 2. Conventions

### Story format

```
US-[EPIC]-[NNN] — [Short title]

As a [role], I want [capability], so that [outcome].

Traces to: FR-###, BR-###   Size: [provisional]   Carries control: [CTL-### or none]
Depends on: US-###

Scenarios:
  Given [context]
  When [single action]
  Then [observable outcome]
```

The "so that" is not decoration. If you cannot write one that is more than a restatement of the capability, the story may not be worth doing — that is the cheapest scope check available.

### Roles used in this backlog

Applicant, relationship manager, broker, loan operations processor, underwriter, senior underwriter, financial crime analyst, credit policy author, credit policy approver, disbursement authoriser, operations manager, compliance officer.

Use the specific role, never "user". "As a user I want to log in" tells you nothing about what the system must do differently for an underwriter and an applicant — and in this platform it must.

### Where Given-When-Then applies

| Requirement type | Format | Why |
| --- | --- | --- |
| Behaviour with a trigger and outcome | GWT | Natural fit; executable by a tester |
| Validation and error handling | GWT, one scenario per failure | Each failure is a separate behaviour |
| State transitions | GWT, including the invalid ones | The rejections matter as much as the transitions |
| Business rules | Decision table, referenced | A rule with six conditions is 30 GWT scenarios nobody will read |
| Constraints and invariants | Statement plus a verification method | There is no "when" — it is always true |
| Data and retention rules | Statement plus a check | Same |
| NFRs | Measurable threshold plus measurement method | GWT adds nothing to "P95 under 2 seconds" |
| Role and permission matrices | Matrix plus negative GWT scenarios for the conflicts | The matrix is the spec; the scenarios test the enforcement |

### Writing GWT that works

**One action in the When.** "When the applicant submits and the system validates and the record is created" is three scenarios. The When is the single thing that happens; everything before it is Given.

**Observable Then.** "Then the application is processed correctly" is not observable. "Then the application state is `Submitted` and a creation event is written to the audit log" is.

**Specific Given.** "Given a valid application" hides the thing under test. "Given an application with two parties, one of whom has failed identity verification" states it.

**No implementation.** "When the user clicks the Submit button" couples the criterion to a UI that will change. "When the applicant submits the application" survives a redesign.

**Negative scenarios are mandatory, not optional.** Most defects in a lending platform live in the paths nobody wrote a scenario for. Every story below carries at least one negative scenario; stories touching money, authority, or a control carry several.

### A worked contrast

Weak: *Given a user, when they submit an application, then it should work properly.*

Sound: *Given an applicant whose declared income is below the product minimum, when they submit the application, then the application is declined, a reason code of `INCOME_BELOW_MINIMUM` is returned, no credit bureau enquiry is made, and the decline is recorded against the applicant record.*

The second is longer because it says something. Four assertions, each independently checkable, including one about what must **not** happen. The negative assertion is often the most valuable part — in that example it is the difference between a compliant soft-search policy and a regulatory problem.

## 3. Estimation

### What a story point measures

Relative effort, combining volume of work, technical complexity, and uncertainty — for one team, against that team's own reference stories. It is not hours, and converting points to hours destroys the reason for using them. Points are deliberately coarse so that estimation stays fast and the discussion stays on the work rather than on the number.

The Fibonacci-style ladder (1, 2, 3, 5, 8, 13, 21) exists because relative judgement gets less reliable as size grows. The gaps widen deliberately: arguing whether something is a 5 or an 8 is useful, arguing whether it is a 13 or a 14 is not.

### The reference ladder used in this document

The sizes in sections 5 to 12 are anchored to these reference points. When the team recalibrates, they replace the anchors with their own stories and re-rank everything against them. Keep the anchors visible during estimation — a ladder nobody can see is a ladder nobody uses consistently.

| Size | Anchor | Characteristics |
| --- | --- | --- |
| 1 | Add a field to an existing form with simple validation | Known pattern, one component, no integration |
| 2 | A new reason code with its message and routing | One component, trivial logic, no new interface |
| 3 | A list view with filtering over existing data | One component, modest logic, no new integration |
| 5 | A new external interface against a stable, documented API | Two components, one integration, known pattern |
| 8 | A workflow step with routing, authority check and audit | Several components, business rules, state change |
| 13 | A capability spanning orchestration, rules and an external system | Many components, real uncertainty, integration risk |
| 21 | Too big | Split it. A 21 is a signal, not an estimate. |

### Complexity factors specific to this platform

Teams consistently under-estimate these. Call them out during the session.

| Factor | Why it inflates |
| --- | --- |
| Anything touching the decision service | Rule versioning, reason codes, audit stamping, and re-decisioning all travel with it |
| Anything touching authority | Enforcement, delegation, expiry, and the negative cases are most of the work |
| External provider integration | The interface is the easy part; timeout, retry, circuit breaking, partial results and fallback are the rest |
| Core banking | Error paths, compensating actions and reconciliation typically exceed the happy path |
| Multi-party | Doubles the scenario count on almost every story it touches |
| Anything carrying a control | Evidence, audit, and the testing burden are part of the story, not a follow-up |
| Anything configurable | Configuration UI, validation, versioning and governance are often larger than the rule engine work |

### When to spike instead of estimate

Use a timeboxed spike when the uncertainty is about *what is possible*, not about *how long it takes*. Characteristic signals: nobody can describe how it would work, estimates in the room differ by more than a factor of four, or the story depends on undocumented behaviour of an external system. Four spikes are flagged in the sections below. A spike is sized by its timebox and produces a decision or a prototype, never production code.

### If a budget number is needed before a team exists

Do not convert these sizes to hours. Instead: group the stories into T-shirt bands, apply an industry-typical range per band from a comparable delivery, and present the output as a range with the assumptions stated. Then say plainly that the figure will be replaced after the first three sprints establish real velocity, which is the only estimate anyone should plan against.

A single-point effort number produced before a team exists will be treated as a commitment regardless of how it is labelled. Present a range, or present nothing.

### Running the recalibration

Section 15 has the facilitation detail. The short version: the team picks its own anchors, estimates a sample of 15 to 20 stories across all eight epics, compares against the provisional sizes here, and investigates every divergence of more than one ladder step. The divergences are the point — each one is a misunderstanding located cheaply, before it becomes a sprint overrun.

## 4. Definition of Ready and Definition of Done

### Definition of Ready

A story is not brought into a sprint until all of these hold. The discipline is the point: a team that pulls in unready stories absorbs the analysis cost mid-sprint and misses the commitment, then concludes that estimation is unreliable.

- [ ] Traces to at least one FR, and the FR is approved
- [ ] Business rules referenced by ID, not restated
- [ ] All scenarios written, including negative ones
- [ ] Dependencies identified and either resolved or sequenced
- [ ] Any external interface it needs is available in the test environment
- [ ] Test data requirements stated
- [ ] Control IDs identified where it carries one
- [ ] Sized by the team
- [ ] No open question that would change what gets built
- [ ] Small enough to finish within one sprint

### Definition of Done

What "done" means for every story, without exception. In a lending platform the last four items are not optional extras — a story that works but cannot be audited is not done, it is a future finding.

- [ ] Code complete and peer reviewed
- [ ] Unit and integration tests written and passing
- [ ] All acceptance scenarios pass, including the negative ones
- [ ] Business rules executed through the rule engine, not hard-coded
- [ ] Error and failure paths implemented as specified, not deferred
- [ ] Audit events written as specified, and verified
- [ ] Access control enforced per the role model
- [ ] Where the story carries a control: evidence produced and verified with Compliance or Risk
- [ ] Deployed to the test environment and demonstrated
- [ ] Documentation updated, including any FR amendment the build revealed
- [ ] No new defects above the agreed severity threshold

### Why controls belong in the Definition of Done

The alternative is a backlog with separate "add audit logging" stories, which get deprioritised under schedule pressure because they have no visible user value. Six months later the platform works and cannot evidence anything.

Putting audit, access control and control evidence in the DoD makes them part of every story's cost. That makes the stories larger — correctly, because that is what the work actually is. A team whose velocity drops when this DoD is introduced has not slowed down; it has stopped under-reporting.

### Definition of Done for an epic

Story-level done is not enough for a capability that spans several stories. At epic level, additionally: the end-to-end journey demonstrated with real scenarios, performance measured against the relevant NFR, every FR in the epic's range covered by at least one passing test, traceability matrix clean with no orphans, and sign-off from the business owner named in the BRD section for that domain.

## 5. EP-01 — Application capture and orchestration

**Outcome.** One application record and one state model behind every channel. **Traces to** FR-CAP-001 to 005, BR-INT-001 to 012.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-CAP-001 | Create an application through the canonical service | 8 | — |
| US-CAP-002 | Enforce the application state model | 8 | CTL-AUD-01 |
| US-CAP-003 | Indicative eligibility check without a hard enquiry | 8 | CTL-CRA-01 |
| US-CAP-004 | Early knockout decline with reason codes | 5 | — |
| US-CAP-005 | Save and resume a part-completed application | 5 | — |
| US-CAP-006 | Pre-fill from the customer master with confirmation | 5 | — |
| US-CAP-007 | Add parties to a multi-party application | 13 | — |
| US-CAP-008 | Capture and evidence applicant consents | 8 | CTL-PRIV-01 |
| US-CAP-009 | Detect concurrent applications | 5 | CTL-FC-02 |

### US-CAP-001 — Create an application through the canonical service

*As a* relationship manager, broker or applicant, *I want* to start an application from my channel, *so that* the application is handled identically regardless of where it originated.

**Traces to** FR-CAP-001, BR-INT-001 · **Size** 8 · **Depends on** nothing

> **Given** a caller authenticated for a supported channel\
**When** they submit a payload containing the minimum required application data\
**Then** an application record is created with a system-generated identifier, state `Draft`, and the channel, intermediary and originating user stamped on it\
**And** the identifier is returned to the caller

> **Given** a payload failing schema validation on two fields\
**When** it is submitted\
**Then** both failing fields and their reasons are returned\
**And** no application record is created

> **Given** a payload already submitted successfully with idempotency key K\
**When** the identical payload is submitted again with key K\
**Then** the existing application identifier is returned\
**And** no second application is created

> **Given** the customer master is unavailable\
**When** an application is submitted\
**Then** the application is created without customer linkage and flagged for resolution\
**And** the submission is not rejected

**Note.** The last scenario is the one that gets missed. Rejecting applications when an internal dependency is down converts a degraded system into a lost sale.

### US-CAP-002 — Enforce the application state model

*As a* compliance officer, *I want* application state to change only through defined system events, *so that* the application history is a reliable record of what happened.

**Traces to** FR-CAP-002, BR-CTL-001 · **Size** 8 · **Carries** CTL-AUD-01

> **Given** an application in state `Submitted`\
**When** the assessment process starts\
**Then** the state becomes `InAssessment`\
**And** an audit record is written containing previous state, new state, trigger and actor

> **Given** an application in state `Draft`\
**When** any actor attempts to set the state directly to `Approved`\
**Then** the attempt is rejected\
**And** the state is unchanged\
**And** the rejected attempt is logged as a defect signal

> **Given** an application in any state before `Booked`\
**When** the applicant withdraws\
**Then** the application terminates from its current state\
**And** the terminating transition records the originating state

**Note.** Silent rejection of invalid transitions hides integration defects for months. The third assertion in the second scenario is what surfaces them.

### US-CAP-003 — Indicative eligibility without a hard enquiry

*As an* applicant, *I want* to know whether I am likely to be approved before completing a full application, *so that* I do not waste effort or incur a credit footprint unnecessarily.

**Traces to** FR-CAP-001, BR-INT-002 · **Size** 8 · **Carries** CTL-CRA-01 · **Depends on** US-ACQ-001

> **Given** an applicant providing name, date of birth, address, income and requested amount\
**When** they request an eligibility check\
**Then** an indicative outcome is returned\
**And** any bureau enquiry made is recorded as a soft search\
**And** the outcome and the data it was based on are retained

> **Given** an eligibility check has been performed\
**When** the applicant's credit file is subsequently inspected\
**Then** no hard enquiry from this check appears on it

**Note.** The second scenario cannot be tested against a mock. It requires a real bureau test account and a verification of the footprint — book that environment dependency early, because it is a common cause of a story sitting almost-done for weeks.

### US-CAP-007 — Add parties to a multi-party application

*As a* relationship manager, *I want* to add joint applicants, guarantors and co-borrowers, *so that* applications reflect the actual borrowing structure.

**Traces to** FR-CAP-004, BR-INT-006 · **Size** 13 · **Depends on** US-CAP-001

> **Given** an application with one primary applicant\
**When** a second party is added with role `Joint`\
**Then** the party is held as a distinct record linked to the application with its role\
**And** the party carries its own verification, consent and assessment status

> **Given** a three-party application where the guarantor fails identity verification\
**When** the application attempts to progress to assessment\
**Then** progression is blocked\
**And** the specific party and the specific failure are identified\
**And** the application is not declined

> **Given** a multi-party application\
**When** consent is captured for one party only\
**Then** external data retrieval is permitted for that party only

**Note.** Sized 13 and a candidate for splitting — the party model, the role-specific status handling, and the progression gating are three slices. It is left whole here so the team sees the full shape before deciding where to cut it. Section 13 covers the split.

### US-CAP-004 — Early knockout decline with reason codes

*As an* applicant, *I want* to be told immediately if I cannot be approved, *so that* I do not spend twenty minutes on an application that was never going to succeed.

**Traces to** FR-CAP-001, BR-INT-003 · **Size** 5 · **Depends on** US-CAP-003

> **Given** an applicant whose declared age is below the product minimum\
**When** they submit the minimum application data\
**Then** the application is declined\
**And** a reason code of `AGE_BELOW_MINIMUM` is returned\
**And** no credit bureau enquiry is made\
**And** no further assessment is performed

> **Given** an applicant failing two knockout rules\
**When** knockout evaluation runs\
**Then** all failing reason codes are returned, not only the first\
**And** the decline reason presented to the applicant is derived from the configured disclosure rule

> **Given** a declined applicant\
**When** the decline is recorded\
**Then** it is retained against the applicant for the configured period\
**And** it is available to the duplicate and velocity rules on any future application

**Note.** The second scenario carries a judgement call that belongs to Compliance, not the team: whether the applicant sees all failure reasons or one. Both are defensible and the regimes differ. Confirm before this story is Ready.

### US-CAP-005 — Save and resume a part-completed application

*As an* applicant, *I want* to pause and come back, *so that* I can gather documents or finish on another device without starting again.

**Traces to** FR-CAP-003, BR-INT-005 · **Size** 5 · **Depends on** US-CAP-001

> **Given** a `Draft` application with partial data\
**When** the applicant leaves without submitting\
**Then** all entered data is retained\
**And** the application remains resumable for the configured period

> **Given** a `Draft` application started in the mobile app\
**When** the authenticated applicant resumes from the web channel\
**Then** the same application is presented with all entered data intact

> **Given** a `Draft` application created under product rules that have since changed\
**When** the applicant resumes\
**Then** the application is revalidated against current rules\
**And** any change affecting the applicant is stated to them\
**And** the application does not silently continue under superseded terms

> **Given** a `Draft` application reaching the end of its retention period\
**When** the period expires\
**Then** the application transitions to `Abandoned`\
**And** retention and disposal rules apply from that point

**Note.** The third scenario is the one that is usually missed, and it has a direct conduct dimension: resuming an application under a rate or fee that no longer exists, and honouring it, is a pricing error; not honouring it without saying so is worse.

### US-CAP-006 — Pre-fill from the customer master with confirmation

*As an* existing customer, *I want* my known details filled in, *so that* I am not re-entering data the bank already holds.

**Traces to** FR-CAP-001, BR-INT-004 · **Size** 5 · **Depends on** US-CAP-001

> **Given** an authenticated existing customer starting an application\
**When** the application form is presented\
**Then** known attributes are populated from the customer master\
**And** each pre-filled field is visibly marked as such

> **Given** a pre-filled field the applicant amends\
**When** the application is submitted\
**Then** the amendment is recorded against the customer record for review\
**And** the customer master is not updated directly from the application

> **Given** pre-filled data the applicant neither confirms nor amends\
**When** submission is attempted\
**Then** explicit confirmation is required before the application can proceed

**Note.** The second scenario is a deliberate constraint. Letting an application write straight back to the customer master makes origination a vector for master-data corruption, and it is a common source of downstream reconciliation problems.

### US-CAP-008 — Capture and evidence applicant consents

*As a* data privacy officer, *I want* every consent captured with the exact wording presented, *so that* we can demonstrate what the applicant actually agreed to.

**Traces to** FR-CAP-001, BR-INT-007, BR-CTL-007 · **Size** 8 · **Carries** CTL-PRIV-01

> **Given** an applicant presented with a consent at a defined point in the journey\
**When** they give consent\
**Then** the consent type, wording version, timestamp, channel and evidence are retained

> **Given** a consent captured under wording version 3\
**When** the wording is later revised to version 4\
**Then** the original consent remains retrievable showing version 3's exact text

> **Given** an applicant who withholds consent for a credit bureau enquiry\
**When** data acquisition is attempted\
**Then** no bureau enquiry is made\
**And** the application is handled under the defined no-consent path rather than failing with an error

> **Given** a multi-party application\
**When** consent is captured for one party\
**Then** that consent authorises retrieval for that party only

**Note.** The third scenario needs a product decision before the story is Ready: withholding bureau consent usually makes the application undecidable, but "undecidable" and "declined" are different outcomes with different notification obligations.

### US-CAP-009 — Detect concurrent applications

*As a* fraud lead, *I want* simultaneous applications by the same party surfaced, *so that* we do not inadvertently extend duplicate exposure.

**Traces to** FR-CAP-005, BR-INT-012 · **Size** 5 · **Carries** CTL-FC-02 · **Depends on** US-VER-006

> **Given** a party with an existing non-terminal application\
**When** a second application is created for that party\
**Then** the match is surfaced with the other application's identifier, state and product\
**And** it is surfaced before any assessment effort is expended

> **Given** a surfaced concurrent application\
**When** the handling colleague proceeds\
**Then** the handling applied is determined by the configured rule\
**And** it is not left to the colleague's discretion

> **Given** two applications created simultaneously through different channels\
**When** both reach submission\
**Then** the concurrency is detected on at least one of them\
**And** neither proceeds to disbursement without the other being resolved

**Note.** The third scenario is a genuine race condition and will need a design decision about where the check is enforced. Worth raising at refinement rather than discovering in test.

## 6. EP-02 — Verification, screening, and documents

**Outcome.** Identity, screening and documents handled with minimum manual effort and no loss of control. **Traces to** FR-VER-001 to 005, BR-VER-001 to 012.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-VER-001 | Orchestrate verification checks in parallel | 13 | CTL-AML-01 |
| US-VER-002 | Electronic identity verification with documentary fallback | 8 | CTL-KYC-01 |
| US-VER-003 | Risk-tiered verification intensity | 5 | CTL-AML-02 |
| US-VER-004 | Screening hit adjudication queue | 8 | CTL-AML-01 |
| US-VER-005 | Persistent false-positive discounting | 5 | CTL-AML-03 |
| US-VER-006 | Configurable deduplication matching | 13 | CTL-FC-01 |
| US-VER-007 | Rule-derived document checklist | 8 | — |
| US-VER-008 | Automated document validation on upload | 8 | — |
| US-VER-009 | Automated document chasing | 5 | — |
| US-VER-010 | Consent and legal basis logging for external calls | 5 | CTL-PRIV-02 |

### US-VER-001 — Orchestrate verification checks in parallel

*As an* operations manager, *I want* verification checks to run concurrently, *so that* verification completes in the time of the slowest check rather than the sum of all of them.

**Traces to** FR-VER-001, BR-VER-001 · **Size** 13 · **Carries** CTL-AML-01

> **Given** a party requiring identity verification, sanctions screening, watchlist check and fraud signals\
**When** verification is triggered\
**Then** all four checks are issued concurrently\
**And** total elapsed time does not exceed the slowest check's timeout plus the configured overhead

> **Given** the fraud signal provider does not respond within its timeout\
**When** the other three checks return\
**Then** the fraud check is marked `Unavailable`\
**And** the sufficiency rule determines whether verification completes\
**And** the party is not failed because of the unavailable check

> **Given** any check returns a result\
**When** the result is recorded\
**Then** the provider reference, request, raw response and timestamp are retained\
**And** the rule version that selected the check set is stamped on the record

**Note.** Sized 13 because the orchestration, the per-provider timeout and retry policy, and the sufficiency logic are each substantial. Split candidate — see section 13.

### US-VER-004 — Screening hit adjudication queue

*As a* financial crime analyst, *I want* screening hits presented with the evidence assembled, *so that* I adjudicate rather than gather.

**Traces to** FR-VER-002, BR-VER-004 · **Size** 8 · **Carries** CTL-AML-01

> **Given** a party matching a sanctions list entry\
**When** the hit is raised\
**Then** an adjudication task is created in the financial crime queue\
**And** the task presents the matched entry, the matching data, the match score, the full party record and any prior adjudication for that party

> **Given** an adjudicator reviewing a hit\
**When** they record a decision\
**Then** the decision must be one of `True match`, `False positive` or `Requires escalation`\
**And** a rationale is mandatory\
**And** the decision, rationale, adjudicator and timestamp are retained

> **Given** a hit adjudicated as `Requires escalation`\
**When** the escalation is raised\
**Then** the application is held, not declined\
**And** the escalation is not visible to customer-facing staff

**Note.** The last assertion is a tipping-off control and is easy to lose in a UI that shows "all case activity" to everyone. Flag it to the team explicitly at refinement; it is the kind of requirement that gets built correctly and then broken by a later convenience feature.

### US-VER-006 — Configurable deduplication matching

*As a* fraud lead, *I want* to adjust the matching fields and thresholds without a release, *so that* matching keeps pace with observed fraud patterns.

**Traces to** FR-VER-004, BR-VER-005 · **Size** 13 · **Carries** CTL-FC-01 · **Depends on** US-RUL-001

> **Given** an authorised fraud administrator\
**When** they change the auto-link threshold from 0.95 to 0.92\
**Then** the change is saved as a new version with author, timestamp and rationale\
**And** it takes effect without a software release\
**And** prior matching decisions retain the threshold version under which they were made

> **Given** a party scoring above the auto-link threshold against an existing customer\
**When** deduplication runs\
**Then** the party is linked to that customer

> **Given** a party scoring between the review and auto-link thresholds\
**When** deduplication runs\
**Then** a review task is raised\
**And** no automatic link is made

> **Given** a candidate link that would merge two parties holding conflicting verified identity data\
**When** the link is attempted\
**Then** the merge is blocked\
**And** a review task is raised naming the conflicting fields

**Note.** The fourth scenario prevents a class of data corruption that is extremely expensive to unwind once it has propagated to core banking. Worth stating in refinement that this is not an edge case — it occurs whenever two real customers share a name and date of birth.

### US-VER-002 — Electronic identity verification with documentary fallback

*As an* applicant, *I want* my identity confirmed electronically, *so that* I do not have to supply documents unless something cannot be confirmed.

**Traces to** FR-VER-001, BR-VER-001 · **Size** 8 · **Carries** CTL-KYC-01

> **Given** a party whose details match the electronic verification provider's records\
**When** verification runs\
**Then** the party is verified without any document being requested

> **Given** a party whom electronic verification cannot confirm\
**When** the result returns\
**Then** the documentary verification route is initiated\
**And** the specific documents required are derived by rule, not selected manually

> **Given** the electronic verification provider is unavailable\
**When** verification is attempted\
**Then** the party is routed to the documentary path\
**And** the application is not failed

> **Given** any verification outcome\
**When** it is recorded\
**Then** the method, provider reference, result and timestamp are retained for audit

**Note.** The proportion of applicants reaching the documentary path is the measure that tells you whether this story delivered. Instrument it from day one — it is also the number that justifies any future spend on a better provider.

### US-VER-003 — Risk-tiered verification intensity

*As a* financial crime lead, *I want* verification intensity to follow assessed risk, *so that* effort is concentrated where the risk is.

**Traces to** FR-VER-001, BR-VER-002 · **Size** 5 · **Carries** CTL-AML-02 · **Depends on** US-VER-001

> **Given** a party assessed as standard risk\
**When** the verification set is determined\
**Then** the standard check set applies

> **Given** a party meeting a defined enhanced due diligence trigger\
**When** the verification set is determined\
**Then** the enhanced check set applies\
**And** the specific trigger that caused it is recorded

> **Given** the risk tiering rule\
**When** an authorised financial crime administrator changes a trigger threshold\
**Then** the change is versioned\
**And** parties already verified retain the tier and rule version applied to them

**Note.** Enhanced due diligence must be triggered by rule, never by individual judgement. A design where an analyst decides whether to escalate is a design where the control depends on workload.

### US-VER-005 — Persistent false-positive discounting

*As a* financial crime analyst, *I want* a confirmed false positive to stop recurring, *so that* I am not re-adjudicating the same match every time the customer applies.

**Traces to** FR-VER-002, BR-VER-004 · **Size** 5 · **Carries** CTL-AML-03 · **Depends on** US-VER-004

> **Given** a hit adjudicated as `False positive` for a party and list entry\
**When** the same party is screened again against the same entry\
**Then** the hit is suppressed\
**And** the suppression references the original adjudication

> **Given** a suppression reaching the end of its review period\
**When** the period expires\
**Then** the suppression lapses\
**And** the next screening raises the hit for fresh adjudication

> **Given** a list entry that has been amended since the adjudication\
**When** the party is screened\
**Then** the suppression does not apply\
**And** the hit is raised for fresh adjudication

**Note.** The third scenario is the control that stops this becoming a permanent blind spot. A discount keyed only to the party and entry identifier, with no sensitivity to the entry changing, will suppress a genuine match sooner or later.

### US-VER-007 — Rule-derived document checklist

*As a* loan operations processor, *I want* the required documents determined by rule, *so that* we stop requesting the wrong things and chasing documents we do not need.

**Traces to** FR-VER-005, BR-VER-006 · **Size** 8 · **Depends on** US-RUL-001

> **Given** an application with product, segment, party role, employment type, amount band, security type and risk tier known\
**When** the checklist is derived\
**Then** the required document set is produced by rule\
**And** no manual checklist construction is required

> **Given** an application whose requested amount increases across a threshold requiring an additional document\
**When** the amount is amended\
**Then** the checklist recalculates\
**And** already-satisfied items are retained\
**And** only the newly required item is requested

> **Given** a processor adding a document requirement manually\
**When** they add it\
**Then** a reason is recorded

> **Given** a processor removing a rule-derived requirement\
**When** they attempt removal\
**Then** authority is required\
**And** a reason is recorded

**Note.** The second scenario is where most of the operational benefit sits. Re-requesting documents the customer has already supplied is among the most common complaints in origination, and it is almost always caused by recalculation that does not preserve state.

### US-VER-008 — Automated document validation on upload

*As an* applicant, *I want* to be told immediately if a document will not be accepted, *so that* I can fix it now rather than in three days.

**Traces to** FR-VER-005, BR-VER-007 · **Size** 8 · **Depends on** US-VER-007

> **Given** a document uploaded against a checklist item\
**When** validation runs\
**Then** format, age, legibility and completeness are checked against that document type's acceptance criteria\
**And** the result is returned while the applicant is still in session

> **Given** a document failing validation\
**When** the result returns\
**Then** the specific defect is stated\
**And** the applicant is told what would be acceptable

> **Given** a document passing automated validation\
**When** the checklist item is updated\
**Then** the item is marked received, not verified\
**And** any required human verification remains outstanding

**Note.** The third scenario draws a distinction that matters: automated validation checks that a document is usable, not that its content satisfies the requirement. Collapsing the two is how conditions precedent get marked satisfied by an unreadable payslip.

### US-VER-009 — Automated document chasing

*As an* operations manager, *I want* outstanding documents chased automatically, *so that* no colleague spends their day making reminder calls.

**Traces to** FR-VER-005, BR-VER-009 · **Size** 5 · **Depends on** US-VER-007

> **Given** a checklist item outstanding past its reminder interval\
**When** the interval elapses\
**Then** a reminder is issued through the applicant's elected channel\
**And** the reminder names the specific outstanding item

> **Given** an item still outstanding after the configured reminder sequence\
**When** the sequence completes\
**Then** the case escalates to its owning colleague\
**And** automated chasing stops

> **Given** an item satisfied between reminders\
**When** the next reminder falls due\
**Then** no reminder is sent

**Note.** The third scenario sounds trivial and is the one that generates complaints when it is missed. Chasing a customer for something they have already sent is worse than not chasing at all.

### US-VER-010 — Consent and legal basis logging for external calls

*As a* data privacy officer, *I want* every external data retrieval linked to its legal basis, *so that* we can demonstrate lawful processing for any applicant.

**Traces to** FR-VER-001, BR-VER-012 · **Size** 5 · **Carries** CTL-PRIV-02 · **Depends on** US-CAP-008

> **Given** any outbound request for external data about a party\
**When** the request is issued\
**Then** an audit record links it to the specific consent and legal basis relied on

> **Given** a party for whom the required consent has not been captured\
**When** an external retrieval is attempted for that party\
**Then** the retrieval is blocked

> **Given** data shared with an intermediary or group entity\
**When** the sharing occurs\
**Then** it is recorded separately from retrieval, with its own stated basis

**Note.** The second scenario makes consent an enforced gate rather than a recorded fact. Logging a retrieval that should not have happened is evidence of a breach, not a control against one.

## 7. EP-03 — Data acquisition and decision execution

**Outcome.** External data acquired in parallel with defined degraded behaviour, and decisions produced with full explainability. **Traces to** FR-ACQ-001/002, FR-DEC-001/004.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-ACQ-001 | Parallel external data acquisition | 13 | — |
| US-ACQ-002 | Provider timeout, retry and circuit breaking | 8 | — |
| US-ACQ-003 | Sufficiency evaluation and degraded-mode decisioning | 13 | CTL-RES-01 |
| US-DEC-001 | Execute a credit decision and record it immutably | 13 | CTL-AUD-02 |
| US-DEC-002 | Reason codes on every outcome | 8 | CTL-DEC-01 |
| US-DEC-003 | Decision explainability view | 8 | CTL-DEC-02 |
| US-DEC-004 | Automatic re-decisioning on material change | 8 | — |
| SPIKE-01 | Establish core banking API behaviour under failure | 3 days | — |

### US-ACQ-003 — Sufficiency evaluation and degraded-mode decisioning

*As a* head of credit, *I want* lending to continue when a single data provider is unavailable, *so that* an external outage does not halt origination.

**Traces to** FR-ACQ-002, BR-ASM-005 · **Size** 13 · **Carries** CTL-RES-01 · **Depends on** US-ACQ-001, US-ACQ-002

> **Given** all required data has been acquired\
**When** sufficiency is evaluated\
**Then** the result is `Sufficient`\
**And** the application proceeds to decisioning

> **Given** the bureau is unavailable and an alternative data source has returned\
**When** sufficiency is evaluated against a rule permitting that substitution\
**Then** the result is `Sufficient`\
**And** the decision record states which data was substituted

> **Given** the bureau is unavailable with no permitted substitute\
**When** sufficiency is evaluated\
**Then** the result is `Insufficient`\
**And** the application is referred with a reason code naming the missing data\
**And** the application is neither approved nor declined

> **Given** a provider outage lasting four hours\
**When** applications are submitted throughout\
**Then** applications decidable on available data are decided\
**And** no application is held in an undefined state

**Note.** The fourth scenario must be tested against a genuinely unavailable provider, not a mocked timeout. Mocks do not reproduce partial responses, slow degradation, or connection-pool exhaustion, which is where this fails in production. Flag the environment requirement at refinement.

### US-DEC-001 — Execute a credit decision and record it immutably

*As a* compliance officer, *I want* every decision recorded with the exact logic and data that produced it, *so that* any decision can be reconstructed years later.

**Traces to** FR-DEC-001, BR-ASM-002, BR-CTL-002 · **Size** 13 · **Carries** CTL-AUD-02

> **Given** an application with acquired data and an active rule set version\
**When** the decision service is invoked\
**Then** a decision record is created containing outcome, reason codes, score, band, conditions and pricing\
**And** the record is stamped with rule set version, model version and a snapshot reference to the input data

> **Given** an application decided under rule set version 7\
**When** the rule set is later promoted to version 8\
**Then** the original decision remains retrievable\
**And** re-running the retained inputs against version 7 reproduces the identical outcome

> **Given** an existing decision record\
**When** any actor attempts to amend it\
**Then** the amendment is rejected\
**And** the attempt is logged

> **Given** the decision service is unavailable\
**When** an application reaches decisioning\
**Then** the application holds and retries per policy\
**And** no outcome is assumed or defaulted

**Note.** The last scenario is a negative requirement that has caused real harm in real systems: a decision service failing open to "approve" under load. State it explicitly and test it.

### US-DEC-004 — Automatic re-decisioning on material change

*As an* underwriter, *I want* decisions to re-run automatically when something material changes, *so that* I am not re-keying applications after an amendment.

**Traces to** FR-DEC-004, BR-ASM-008 · **Size** 8 · **Depends on** US-DEC-001

> **Given** an approved application\
**When** the valuation is recorded below the figure assumed at decision\
**Then** re-decisioning executes automatically\
**And** a new decision record is created superseding the previous one\
**And** both remain in history

> **Given** an approved application whose re-decisioned outcome is a decline\
**When** the new decision is produced\
**Then** the case is routed for human review\
**And** the applicant is not automatically declined

> **Given** an application where the applicant's phone number is updated\
**When** the change is saved\
**Then** no re-decisioning occurs

**Note.** The third scenario defines the boundary. Materiality is a configured rule, so the team needs the materiality rule set available before this story is Ready — list it as a dependency on US-RUL-001, not as an assumption.

### SPIKE-01 — Core banking API behaviour under failure

**Timebox** 3 days. **Question** How does the core banking API behave on partial failure, duplicate submission and timeout, and what idempotency guarantees does it actually provide?

**Output** A written finding with captured request and response payloads for each failure mode, committed to the repository, plus a recommendation on the compensating-action design for EP-07.

**Why a spike.** Vendor documentation on failure behaviour is routinely incomplete, and the EP-07 stories cannot be sized honestly without this. Running the spike before sizing EP-07 will change those numbers, probably upward.

### US-ACQ-001 — Parallel external data acquisition

*As an* applicant, *I want* my application assessed in minutes rather than days, *so that* I know where I stand quickly.

**Traces to** FR-ACQ-001, BR-ASM-004 · **Size** 13 · **Depends on** US-CAP-008

> **Given** an application requiring bureau, income, internal exposure and fraud data\
**When** acquisition is triggered\
**Then** all four requests are issued concurrently\
**And** total elapsed time approximates the slowest provider rather than their sum

> **Given** any provider response\
**When** it is received\
**Then** it is normalised to the canonical structure\
**And** the raw response is retained alongside the normalised form

> **Given** a provider whose response schema changes\
**When** a response arrives in the new shape\
**Then** downstream decision logic is unaffected\
**And** the adapter absorbs the change

**Note.** The third scenario is the reason for normalising at all. If the decision service reads provider-shaped data, every provider change becomes a decisioning change — which is precisely the coupling this architecture exists to avoid.

### US-ACQ-002 — Provider timeout, retry and circuit breaking

*As an* operations manager, *I want* slow or failing providers handled predictably, *so that* one provider's problems do not become ours.

**Traces to** FR-ACQ-001, BR-ASM-005 · **Size** 8 · **Depends on** US-ACQ-001

> **Given** a provider with a configured timeout\
**When** it does not respond within that timeout\
**Then** the request is abandoned\
**And** the item is marked `Unavailable`\
**And** the configured retry policy is applied

> **Given** a provider returning errors above the circuit-breaker threshold\
**When** the threshold is crossed\
**Then** the circuit opens\
**And** subsequent requests are skipped without being attempted\
**And** each skip is recorded

> **Given** an open circuit reaching the end of its cool-down\
**When** the cool-down elapses\
**Then** a trial request is issued\
**And** the circuit closes on success or re-opens on failure

> **Given** a provider with a configured fallback\
**When** the primary errors\
**Then** the fallback is invoked\
**And** the decision record states which provider supplied the data

**Note.** Timeout values are a business decision, not a technical default — they trade applicant wait against decision quality. Get them from Credit and Operations before this story is Ready.

### US-DEC-002 — Reason codes on every outcome

*As a* contact centre colleague, *I want* every decision to carry structured reasons, *so that* I can tell an applicant why without interpreting a score.

**Traces to** FR-DEC-001, BR-ASM-006 · **Size** 8 · **Carries** CTL-DEC-01 · **Depends on** US-DEC-001

> **Given** any decision outcome, including an approval\
**When** the decision is produced\
**Then** machine-readable reason codes are attached

> **Given** a declined application\
**When** the decline notification is generated\
**Then** its content is derived from the reason codes\
**And** no manual authoring of the reason is required

> **Given** a referred application\
**When** it reaches the underwriting queue\
**Then** a structured referral reason from the controlled vocabulary is present

> **Given** a reason code\
**When** it is displayed to a customer-facing colleague\
**Then** the plain-language form is shown, not the code

**Note.** Attaching reason codes to approvals is the part people question. It is what makes approval analysis possible later, and it costs nothing to do now.

### US-DEC-003 — Decision explainability view

*As an* underwriter, *I want* to see why the system decided what it did, *so that* I can challenge it rather than take it on trust.

**Traces to** FR-DEC-001, BR-ASM-011 · **Size** 8 · **Carries** CTL-DEC-02 · **Depends on** US-DEC-001

> **Given** an automated decision\
**When** an underwriter or compliance officer opens the explanation\
**Then** the rules that fired, the data values that caused them to fire, and the score drivers are shown\
**And** no specialist tooling is required

> **Given** a decision made under an earlier rule version\
**When** it is explained months later\
**Then** the explanation reflects the rules in force at the time, not the current rules

> **Given** a model-derived score contributing to the decision\
**When** the explanation is shown\
**Then** the principal drivers are stated in plain language

**Note.** The second scenario is where naive implementations fail: an explanation screen that reads current rule definitions will misdescribe every historic decision after the first policy change.

## 8. EP-04 — Rule configuration, versioning, and simulation

**Outcome.** Credit policy owned and changed by Credit, safely. **Traces to** FR-DEC-002/003, BR-ASM-001/002/003.

This epic is where the programme's long-term value sits. It is also the one most likely to be descoped under schedule pressure, because its beneficiary is Credit rather than the applicant and its value is invisible on day one. Sequence it early (section 14) so that descoping it becomes a visible decision rather than a quiet deferral.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-RUL-001 | Author and version a rule change | 13 | CTL-GOV-01 |
| US-RUL-002 | Separation of duties on rule approval | 5 | CTL-GOV-02 |
| US-RUL-003 | Effective dating and activation | 8 | CTL-GOV-01 |
| US-RUL-004 | Simulate a rule change against historical applications | 13 | — |
| US-RUL-005 | Rule performance monitoring | 8 | — |
| SPIKE-02 | Rule engine configurability boundary | 5 days | — |

### US-RUL-001 — Author and version a rule change

*As a* credit policy author, *I want* to change a policy rule without a software release, *so that* policy keeps pace with the risk environment.

**Traces to** FR-DEC-002, BR-ASM-001 · **Size** 13 · **Carries** CTL-GOV-01

> **Given** an authorised credit policy author\
**When** they amend the maximum debt-to-income threshold for a product\
**Then** a new rule version is created with author, timestamp, rationale and the prior value retained\
**And** the change is not yet active

> **Given** a rule change submitted for approval\
**When** it is approved and activated\
**Then** it takes effect within the configured activation window\
**And** no software release is required

> **Given** a user without the authoring permission\
**When** they attempt to amend a rule\
**Then** the attempt is rejected and logged

> **Given** an active rule version\
**When** any actor attempts to edit it in place\
**Then** the edit is rejected\
**And** the actor is directed to create a new version

**Note.** The fourth scenario is what makes BR-CTL-002 achievable. A rule engine permitting in-place edits of active versions cannot reconstruct historic decisions, and that is a regulatory problem rather than a technical preference. Verify it is enforceable in the chosen platform before this story is Ready — SPIKE-02 exists for that.

### US-RUL-002 — Separation of duties on rule approval

*As a* chief risk officer, *I want* rule authors and rule approvers to be different people, *so that* no individual can change credit policy unilaterally.

**Traces to** FR-DEC-002, BR-ASM-002, BR-CTL-003 · **Size** 5 · **Carries** CTL-GOV-02 · **Depends on** US-RUL-001

> **Given** a rule change authored by user A\
**When** user A attempts to approve it\
**Then** approval is rejected\
**And** the attempt is logged

> **Given** a rule change authored by user A\
**When** user B holding the approver permission approves it\
**Then** the change is approved\
**And** both identities are retained on the change record

> **Given** a user holding both the author and approver permissions\
**When** role assignment is attempted\
**Then** the assignment is blocked as a role conflict

**Note.** The third scenario is the one that matters. Enforcing separation at the transaction level while permitting the conflicting roles to be assigned together leaves the control dependent on nobody noticing. Sized only 5 because the mechanism is simple — but it is a Must, and it should not be traded against a larger story in planning.

### US-RUL-004 — Simulate a rule change against historical applications

*As a* credit policy approver, *I want* to see the effect of a proposed change before activating it, *so that* I am not discovering the impact in production.

**Traces to** FR-DEC-003, BR-ASM-003 · **Size** 13 · **Depends on** US-RUL-001, US-DEC-001

> **Given** a proposed rule version and a defined historical application population\
**When** simulation is run\
**Then** the outcome distribution before and after is reported\
**And** the count of applications whose outcome changes is stated\
**And** the affected applications are listable

> **Given** a completed simulation\
**When** the change is submitted for approval\
**Then** the simulation results are attached to the change record\
**And** visible to the approver before they approve

> **Given** a rule change with no simulation run\
**When** activation is attempted\
**Then** activation is rejected

**Note.** The third scenario turns simulation from an available feature into an enforced gate. Without it, simulation becomes something people skip under time pressure, which is exactly when a policy change is most likely to be wrong. This is also the story that makes business-owned rules defensible to Risk — if it is cut, US-RUL-001 should be reconsidered with it.

### SPIKE-02 — Rule engine configurability boundary

**Timebox** 5 days. **Question** Which of the rules in the business rules catalog can genuinely be configured by a business user in the target platform, which require a developer, and which require a release? Demonstrate each category with a real change in a sandbox.

**Output** A categorised list across the full rules catalog, plus the actual activation time measured for a configurable change.

**Why a spike.** "Configurable" from a vendor and "configurable" from an implementation consultant mean different things, and BR-ASM-001's acceptance criteria depend on which is true. This spike should run before EP-04 is sized by the team, and its finding may materially change the epic.

### US-RUL-003 — Effective dating and activation

*As a* credit policy approver, *I want* changes to take effect at a date I choose, *so that* policy changes can be coordinated with product and communication changes.

**Traces to** FR-DEC-002, BR-ASM-002 · **Size** 8 · **Carries** CTL-GOV-01 · **Depends on** US-RUL-001

> **Given** an approved rule version with a future effective date\
**When** the effective date is reached\
**Then** the version becomes active automatically\
**And** the previous version is superseded, not deleted

> **Given** two versions of the same rule with overlapping effective date ranges\
**When** the second is submitted\
**Then** it is rejected at authoring\
**And** the overlap is stated

> **Given** an application decided at a point in time\
**When** the governing rule version is determined\
**Then** it is the version effective at the decision timestamp, not at the application creation timestamp

**Note.** The third scenario needs an explicit decision from Credit: which timestamp governs. Both are defensible, they produce different outcomes for applications in flight across a change, and the question is almost never asked until an applicant complains about it.

### US-RUL-005 — Rule performance monitoring

*As a* credit policy manager, *I want* to see how each rule is behaving, *so that* I can find rules that are mis-specified or obsolete.

**Traces to** FR-DEC-003, BR-ASM-012 · **Size** 8 · **Depends on** US-DEC-001, US-RUL-001

> **Given** an active rule set over a reporting period\
**When** rule performance is reviewed\
**Then** firing frequency, outcome distribution and override rate are available per rule

> **Given** a rule that has not fired in the period\
**When** the review runs\
**Then** it is identified as a zero-trigger rule

> **Given** a rule firing on substantially every application\
**When** the review runs\
**Then** it is flagged for examination

> **Given** an override rate for a rule exceeding its configured threshold\
**When** the threshold is crossed\
**Then** a review is raised to the rule's owner

**Note.** A rule that fires on everything and a rule that never fires are both wrong, for opposite reasons, and both are invisible without this story. The override trigger in the fourth scenario is the most useful signal in the set: it means policy and underwriters disagree, and one of them should change.

## 9. EP-05 — Underwriting, authority, and exceptions

**Outcome.** Referred cases decided efficiently, within enforced authority, with exceptions as structured data. **Traces to** FR-CSE-001 to 003, FR-EXC-001 to 003.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-UWR-001 | Create and route a referred case | 8 | — |
| US-UWR-002 | Skills, authority and workload-based allocation | 13 | — |
| US-UWR-003 | Assembled case view | 13 | — |
| US-UWR-004 | Capture an underwriting decision with reason codes | 5 | CTL-CRD-01 |
| US-UWR-005 | Enforce delegated lending authority | 13 | CTL-AUT-01 |
| US-UWR-006 | Temporary delegation with expiry | 8 | CTL-AUT-02 |
| US-UWR-007 | Dual approval with enforced independence | 8 | CTL-AUT-03 |
| US-UWR-008 | Block related-party and self-approval | 5 | CTL-AUT-04 |
| US-UWR-009 | SLA timers and escalation | 5 | — |
| US-EXC-001 | Raise a structured exception request | 8 | CTL-CRD-02 |
| US-EXC-002 | Route exception approval by type and quantum | 8 | CTL-AUT-05 |

### US-UWR-003 — Assembled case view

*As an* underwriter, *I want* everything I need in one place, *so that* I spend my time judging rather than gathering.

**Traces to** FR-CSE-002, BR-AUT-005 · **Size** 13 · **Depends on** US-UWR-001, US-DEC-003

> **Given** a referred case\
**When** the underwriter opens it\
**Then** the decision outcome, all reason codes, the data driving each code, the applicant and party records, acquired external data with retrieval timestamps, documents, requested exceptions, case history and prior applications by the same parties are all present

> **Given** a case where a rule fired\
**When** the underwriter inspects that reason code\
**Then** the applicable policy text for that rule is displayed

> **Given** an underwriter working any of the twelve walkthrough scenarios\
**When** they reach a decision\
**Then** they have not navigated outside the case

**Note.** The third scenario is measurable — count the external lookups during the walkthrough. If the count is not zero, the story is not done. This is the acceptance criterion that stops "assembled case view" degrading into "a page with some links on it."

### US-UWR-005 — Enforce delegated lending authority

*As a* chief risk officer, *I want* the system to prevent approvals beyond a user's authority, *so that* out-of-authority lending cannot occur rather than being detected afterwards.

**Traces to** FR-CSE-003, BR-AUT-001 · **Size** 13 · **Carries** CTL-AUT-01

> **Given** an underwriter with authority to £150,000 on unsecured lending\
**When** they attempt to approve a £200,000 unsecured application\
**Then** the approval is prevented\
**And** the case is routed to the next qualifying authority level\
**And** the attempt is recorded in the audit trail

> **Given** an underwriter whose authority covers the amount but not the risk grade\
**When** they attempt approval\
**Then** the approval is prevented\
**And** the specific limiting dimension is stated

> **Given** a case carrying two exceptions requiring different authority levels\
**When** authority is evaluated\
**Then** the higher of the two required levels governs the whole approval

> **Given** an underwriter whose delegation expired after the case was assigned to them\
**When** they attempt approval\
**Then** authority is evaluated against their current effective authority\
**And** the approval is prevented

**Note.** The fourth scenario is the one implementations get wrong: evaluating authority at assignment rather than at the moment of approval. Sized 13 because the dimensions (amount, product, risk grade, security type, exception types) multiply, and the negative cases are most of the work.

### US-UWR-008 — Block related-party and self-approval

*As an* internal auditor, *I want* users prevented from approving applications they have an interest in, *so that* conflicts of interest cannot be acted on.

**Traces to** FR-CSE-003, BR-AUT-013 · **Size** 5 · **Carries** CTL-AUT-04

> **Given** an application where the applicant's employee identifier matches the acting user\
**When** approval is attempted\
**Then** the approval is blocked\
**And** the case is routed away from that user

> **Given** an application flagged as related-party by the conflict rule\
**When** approval is attempted\
**Then** approval requires a named higher authority\
**And** the override records a reason

> **Given** a staff application\
**When** it enters the referral queue\
**Then** it is routed to the designated staff-lending queue rather than general allocation

### US-EXC-001 — Raise a structured exception request

*As a* senior underwriter, *I want* policy deviations recorded as structured data, *so that* exception volumes and their consequences can be analysed.

**Traces to** FR-EXC-001, BR-AUT-007 · **Size** 8 · **Carries** CTL-CRD-02

> **Given** an application failing a policy rule the underwriter judges should be deviated from\
**When** they raise an exception\
**Then** they must select an exception type from the controlled list\
**And** state the rule being deviated from, the quantum, and a rationale\
**And** the request is stored as structured fields, not free text

> **Given** an underwriter attempting to record an exception reason not on the controlled list\
**When** they submit\
**Then** the submission is rejected\
**And** no free-text-only exception is created

> **Given** an application with an undecided exception attached\
**When** the credit decision is submitted\
**Then** the decision is blocked until the exception is decided

> **Given** an exception-approved application that subsequently books\
**When** portfolio performance is analysed twelve months later\
**Then** the application is identifiable as exception-approved, by exception type

**Note.** The fourth scenario is a data-model requirement wearing a reporting criterion's clothes: the exception flag must survive into core banking or a linked store. If it is missed, nobody notices until someone tries the analysis and finds it impossible — by which point a year of lending has been booked without it.

### US-UWR-001 — Create and route a referred case

*As an* underwriting manager, *I want* referred applications to become cases automatically, *so that* nothing waits for someone to notice it.

**Traces to** FR-CSE-001, BR-AUT-004 · **Size** 8 · **Depends on** US-DEC-001

> **Given** a decision outcome of `Refer`\
**When** the decision is recorded\
**Then** a case is created carrying the referral reason, required authority level, required skill and derived priority

> **Given** a case requiring human action for a reason other than a referral, such as a screening hit\
**When** the triggering event occurs\
**Then** a case of the appropriate type is created

> **Given** a created case\
**When** it enters a queue\
**Then** its SLA clock starts\
**And** the clock's start event is recorded

**Note.** Decide at refinement whether the SLA clock pauses while waiting on the applicant. It is the single most common source of SLA disputes and it is almost never defined up front.

### US-UWR-002 — Skills, authority and workload-based allocation

*As an* underwriter, *I want* to receive cases I am qualified and authorised to decide, *so that* I am not passing work on that I should never have been given.

**Traces to** FR-CSE-001, BR-AUT-004 · **Size** 13 · **Depends on** US-UWR-001, US-UWR-005

> **Given** a case requiring an authority level held by two of five available underwriters\
**When** allocation runs\
**Then** the case is offered only to those two

> **Given** several eligible underwriters with differing current workloads\
**When** allocation runs\
**Then** the case is offered consistently with the configured workload policy

> **Given** a case assigned to an underwriter who then becomes inactive\
**When** the configured idle period elapses\
**Then** the case returns to the queue\
**And** it does not remain locked

> **Given** an underwriter reassigning a case\
**When** they reassign it\
**Then** a reason is recorded\
**And** the reassignment is reportable

**Note.** The fourth scenario produces the data that shows whether routing is working. A high reassignment rate for a particular referral reason means the routing rule for it is wrong.

### US-UWR-004 — Capture an underwriting decision with reason codes

*As a* credit analyst, *I want* underwriting decisions coded consistently, *so that* referral and decline patterns can be analysed.

**Traces to** FR-CSE-002, BR-AUT-006 · **Size** 5 · **Carries** CTL-CRD-01 · **Depends on** US-UWR-003

> **Given** an underwriter completing a case\
**When** they submit a decision\
**Then** at least one structured reason code is mandatory\
**And** free-text rationale is captured alongside it

> **Given** an underwriter whose decision differs from the system recommendation\
**When** they submit\
**Then** the decision is recorded as an override\
**And** an override reason from the controlled list is mandatory

> **Given** a completed underwriting decision\
**When** another underwriter reads the case\
**Then** the rationale is sufficient to follow the reasoning without contacting the original decider

**Note.** The third criterion is qualitative and will be challenged as untestable. It is testable by sampling — have a second underwriter review ten completed cases and report whether they could follow the reasoning. Build that into the epic Definition of Done rather than dropping the criterion.

### US-UWR-006 — Temporary delegation with expiry

*As an* underwriting manager, *I want* to delegate authority for a fixed period, *so that* absence does not stall approvals and the delegation does not outlive its purpose.

**Traces to** FR-CSE-003, BR-AUT-002 · **Size** 8 · **Carries** CTL-AUT-02 · **Depends on** US-UWR-005

> **Given** a manager delegating authority to a colleague for a defined period\
**When** the delegation is created\
**Then** grantor, grantee, scope, start and end are recorded\
**And** an end date is mandatory

> **Given** an active delegation reaching its end\
**When** the end is reached\
**Then** the delegation lapses automatically\
**And** no action is required by anyone

> **Given** an approval made under a delegation\
**When** it is reported\
**Then** it is identifiable as delegated, with the delegation that authorised it

> **Given** a delegation that would grant authority exceeding the grantor's own\
**When** it is created\
**Then** it is rejected

**Note.** The fourth scenario closes an escalation path that is easy to miss: delegation cannot be a mechanism for manufacturing authority nobody holds.

### US-UWR-007 — Dual approval with enforced independence

*As a* chief risk officer, *I want* two genuinely independent approvers where policy requires it, *so that* the control is real rather than nominal.

**Traces to** FR-CSE-003, BR-AUT-003 · **Size** 8 · **Carries** CTL-AUT-03 · **Depends on** US-UWR-005

> **Given** a case meeting the dual approval criteria\
**When** the first approver decides\
**Then** the case routes for second approval\
**And** it is not yet approved

> **Given** a case awaiting second approval\
**When** the first approver attempts to provide it\
**Then** the attempt is rejected\
**And** it is logged

> **Given** a second approver opening the case\
**When** they review it\
**Then** the first decision and its rationale are visible to them

> **Given** any configuration of the system\
**When** dual approval is required\
**Then** there is no setting under which one user can satisfy both roles

**Note.** The fourth scenario is deliberately phrased as a universal. It is there to stop an "emergency override" setting being added later for availability reasons, which is how this control is usually lost.

### US-UWR-009 — SLA timers and escalation

*As an* operations manager, *I want* cases breaching their service threshold escalated automatically, *so that* nothing sits unnoticed in a queue.

**Traces to** FR-CSE-001, BR-AUT-010 · **Size** 5 · **Depends on** US-UWR-001

> **Given** a case whose SLA threshold is reached\
**When** the threshold is crossed\
**Then** the case escalates to the configured role\
**And** the escalation event is recorded

> **Given** an escalated case that remains unactioned\
**When** the next threshold is reached\
**Then** it escalates to the next level in the configured path

> **Given** a case awaiting information from the applicant\
**When** the SLA is calculated\
**Then** the configured pause rule is applied consistently

### US-EXC-002 — Route exception approval by type and quantum

*As a* credit policy manager, *I want* exceptions routed to the right authority automatically, *so that* approvals cannot be sought from whoever is most likely to agree.

**Traces to** FR-EXC-002, BR-AUT-008 · **Size** 8 · **Carries** CTL-AUT-05 · **Depends on** US-EXC-001, US-UWR-005

> **Given** an exception of a defined type and quantum\
**When** it is submitted\
**Then** the required approval authority is derived by rule\
**And** the requester cannot select or influence the approver

> **Given** an application carrying two exceptions requiring different authority levels\
**When** routing is determined\
**Then** the higher required level governs both

> **Given** an exception approver deciding\
**When** they record the outcome\
**Then** approval, rejection or approval-with-amendment is captured\
**And** rationale is mandatory

> **Given** an underwriter raising an exception on their own case\
**When** routing is determined\
**Then** the case does not route back to them

**Note.** The fourth scenario is the obvious one that implementations still miss when the routing rule keys only on type and quantum and ignores who raised it.

## 10. EP-06 — Offer, documents, and conditions

**Outcome.** Offers issued, evidenced, accepted digitally, and conditions tracked to satisfaction. **Traces to** FR-OFR-001 to 006.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-OFR-001 | Generate an offer from a versioned template | 8 | CTL-DISC-01 |
| US-OFR-002 | Digital delivery with evidence | 8 | CTL-DISC-02 |
| US-OFR-003 | Offer validity, reminders and automatic lapse | 5 | — |
| US-OFR-004 | E-signature with identity binding | 13 | CTL-LEG-01 |
| US-OFR-005 | Multi-party signature collection | 8 | — |
| US-OFR-006 | Post-offer amendment with re-decisioning | 8 | — |
| US-OFR-007 | Conditions precedent as tracked items | 13 | CTL-CRD-03 |
| US-OFR-008 | Condition waiver with authority | 5 | CTL-AUT-06 |
| US-OFR-009 | Applicant visibility of outstanding conditions | 5 | — |

### US-OFR-001 — Generate an offer from a versioned template

*As a* compliance officer, *I want* offers produced from controlled templates with the version recorded, *so that* we can evidence exactly what any applicant was told.

**Traces to** FR-OFR-001, BR-FUL-001, BR-CTL-007 · **Size** 8 · **Carries** CTL-DISC-01

> **Given** an approved application and an active template for its product\
**When** the offer is generated\
**Then** the document is populated with approved terms, pricing, fees, conditions and prescribed disclosures\
**And** the template version is recorded against the application\
**And** the rendered output is retained

> **Given** an offer issued under template version 4\
**When** the template is subsequently revised to version 5\
**Then** the document the applicant received remains retrievable exactly as issued

> **Given** a template population where a required data element is missing\
**When** generation is attempted\
**Then** generation is blocked\
**And** a defect alert is raised\
**And** no partial document is produced

> **Given** a product with no approved active template\
**When** offer generation is attempted\
**Then** generation is blocked and escalated

**Note.** The third scenario prevents the failure mode where a document is issued with a blank where a disclosure should be. That is a regulatory breach produced by a null value, and it is entirely preventable at this point.

### US-OFR-004 — E-signature with identity binding

*As a* legal counsel, *I want* signatures cryptographically bound to a verified identity, *so that* the agreement is enforceable.

**Traces to** FR-OFR-004, BR-FUL-003 · **Size** 13 · **Carries** CTL-LEG-01 · **Depends on** US-VER-002

> **Given** an applicant whose identity has been verified\
**When** they sign the offer electronically\
**Then** the signature is bound to the verified identity record\
**And** the signed document version, timestamp, method and signature evidence package are retained

> **Given** a signature evidence package\
**When** it is retrieved for dispute or audit\
**Then** it demonstrates who signed, what they signed, and when, without reference to any external system

> **Given** a product or jurisdiction where electronic signature is not legally sufficient\
**When** the offer is issued\
**Then** a wet-signature path is offered with equivalent evidencing

**Note.** The third scenario depends on assumption A-05 in the BRD, which is unconfirmed. If Legal confirms e-signature is sufficient everywhere in scope, that scenario is removed and the size drops to 8. Do not size this story before A-05 is answered — flag it in refinement.

### US-OFR-007 — Conditions precedent as tracked items

*As a* loan operations processor, *I want* each condition tracked as an owned item with an evidence requirement, *so that* disbursement is gated by the system rather than by someone remembering to check.

**Traces to** FR-OFR-006, BR-FUL-006 · **Size** 13 · **Carries** CTL-CRD-03

> **Given** an approval carrying five conditions\
**When** the conditions are created\
**Then** each is an individual item with type, description, owner, evidence requirement, due date and status

> **Given** a condition requiring proof of buildings insurance\
**When** a document is submitted against it\
**Then** the condition is satisfied only when the designated verifying role confirms the evidence meets the requirement

> **Given** an application with any condition outstanding\
**When** disbursement is attempted\
**Then** disbursement is blocked\
**And** the specific outstanding condition is named

> **Given** a condition outstanding beyond its due date\
**When** the due date passes\
**Then** the condition escalates to its owner's manager\
**And** the applicant is chased if the condition is applicant-owned

**Note.** Sized 13: the condition model, role-based verification, the disbursement gate and the escalation timers are four distinct pieces. Strong split candidate — the gate and the escalation can ship separately from the model, and the model has no value until the gate exists, so sequence them adjacently.

### US-OFR-002 — Digital delivery with evidence

*As a* compliance officer, *I want* proof of what was sent and when, *so that* we can demonstrate the applicant received their terms.

**Traces to** FR-OFR-002, BR-FUL-002 · **Size** 8 · **Carries** CTL-DISC-02 · **Depends on** US-OFR-001

> **Given** a generated offer and an applicant's elected channel\
**When** the offer is delivered\
**Then** method, destination, timestamp and any delivery confirmation are retained

> **Given** a delivery that fails\
**When** the configured retries are exhausted\
**Then** the case routes to a colleague for alternative delivery\
**And** the failure is recorded

> **Given** an applicant disputing that they received their terms\
**When** the evidence is retrieved\
**Then** it shows what was sent, when, to what destination, and in what document version

**Note.** Confirm with Legal whether the validity clock runs from despatch or from confirmed delivery. The two differ by days when delivery fails, and the answer changes US-OFR-003.

### US-OFR-003 — Offer validity, reminders and automatic lapse

*As an* operations manager, *I want* offers to expire on their own, *so that* stale offers are not accepted on terms that no longer reflect the applicant's position.

**Traces to** FR-OFR-003, BR-FUL-004 · **Size** 5 · **Depends on** US-OFR-002

> **Given** a delivered offer with a validity period\
**When** the period elapses without acceptance\
**Then** the application transitions to `Lapsed` automatically

> **Given** an offer approaching expiry\
**When** each configured reminder point is reached\
**Then** a reminder is issued to the applicant

> **Given** a lapsed offer\
**When** the applicant attempts to accept it\
**Then** acceptance is rejected\
**And** reinstatement requires re-decisioning

**Note.** The third scenario exists because the data behind the offer has aged. An offer accepted three months late is a decision made on three-month-old bureau data — a credit risk, not an administrative inconvenience.

### US-OFR-005 — Multi-party signature collection

*As a* loan operations processor, *I want* each party's signature tracked separately, *so that* I can see exactly who is outstanding.

**Traces to** FR-OFR-004, BR-FUL-003 · **Size** 8 · **Depends on** US-OFR-004, US-CAP-007

> **Given** an offer requiring signatures from three parties\
**When** one party signs\
**Then** that party's signature and evidence are retained\
**And** the application holds with the outstanding parties identified by name

> **Given** outstanding signatories\
**When** the configured reminder interval elapses\
**Then** only the outstanding parties are chased

> **Given** one party declining to sign\
**When** the decline is recorded\
**Then** the application follows the defined termination path\
**And** it is not left to lapse by inactivity

### US-OFR-006 — Post-offer amendment with re-decisioning

*As an* applicant, *I want* to change my requested amount after seeing the offer, *so that* I can borrow what suits me without starting again.

**Traces to** FR-OFR-005, BR-FUL-005 · **Size** 8 · **Depends on** US-DEC-004, US-OFR-001

> **Given** an applicant with an outstanding offer\
**When** they request a change to amount, term or structure\
**Then** an amendment is created\
**And** the outstanding offer is invalidated\
**And** re-decisioning is triggered

> **Given** a favourable re-decision\
**When** it completes\
**Then** a new offer is generated with a new validity period

> **Given** a superseded offer\
**When** the new offer is issued\
**Then** the superseded offer is retained and marked superseded, not deleted

> **Given** an amendment whose re-decision is unfavourable\
**When** the outcome is produced\
**Then** the case routes for human review rather than auto-declining a previously approved applicant

### US-OFR-008 — Condition waiver with authority

*As a* senior underwriter, *I want* to waive a condition where it is justified, *so that* fulfilment is not blocked by a requirement that no longer applies.

**Traces to** FR-OFR-006, BR-FUL-007 · **Size** 5 · **Carries** CTL-AUT-06 · **Depends on** US-OFR-007, US-UWR-005

> **Given** an outstanding condition\
**When** a waiver is requested\
**Then** the required authority is derived from the condition type\
**And** a reason is mandatory

> **Given** a waiver approved by an authorised user\
**When** it is applied\
**Then** the condition is marked waived, distinct from satisfied\
**And** the waiver, approver and reason are retained

> **Given** a user without the required authority\
**When** they attempt a waiver\
**Then** it is rejected and the attempt logged

**Note.** Waived and satisfied must remain distinguishable in reporting. Collapsing them hides the rate at which conditions are being waived, which is a credit quality signal.

### US-OFR-009 — Applicant visibility of outstanding conditions

*As an* applicant, *I want* to see exactly what is still needed from me, *so that* I am not calling the bank to find out.

**Traces to** FR-OFR-006, BR-INT-009 · **Size** 5 · **Depends on** US-OFR-007

> **Given** an application with conditions of which three are applicant-owned\
**When** the applicant views their status\
**Then** they see those three with specific descriptions of what is required

> **Given** conditions owned by the bank or a third party\
**When** the applicant views their status\
**Then** those are shown as in progress without exposing internal detail

> **Given** an applicant satisfying a condition\
**When** the evidence is accepted\
**Then** the status updates without a colleague having to tell them

## 11. EP-07 — Disbursement and core banking

**Outcome.** Funds released under enforced gates and loans booked straight through with reconciliation. **Traces to** FR-DSB-001 to 006.

Size these only after SPIKE-01 reports. The failure and compensating-action behaviour of the core banking API determines most of the work here, and sizing before that is guessing.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-DSB-001 | Pre-disbursement gate | 8 | CTL-OPS-01 |
| US-DSB-002 | Release authorisation with segregation | 8 | CTL-SOD-01 |
| US-DSB-003 | Book the loan into core banking | 13 | — |
| US-DSB-004 | Booking failure handling and compensating actions | 13 | CTL-OPS-02 |
| US-DSB-005 | Post-booking reconciliation and break queue | 13 | CTL-FIN-01 |
| US-DSB-006 | Execute the payment | 8 | — |
| US-DSB-007 | Payment failure handling | 8 | CTL-OPS-03 |
| US-DSB-008 | Establish repayment schedule and collection instruction | 8 | — |

### US-DSB-002 — Release authorisation with segregation

*As a* chief risk officer, *I want* the person who approved the credit to be unable to release the funds, *so that* a single individual cannot originate and fund a fraudulent loan.

**Traces to** FR-DSB-002, BR-FUL-009 · **Size** 8 · **Carries** CTL-SOD-01

> **Given** an application approved by user A\
**When** user A attempts to authorise release of funds on it\
**Then** the authorisation is rejected\
**And** the attempt is logged with both role identities

> **Given** user A holds both credit approval and disbursement authority\
**When** the role combination is assigned\
**Then** the assignment is blocked as a role conflict

> **Given** no eligible disbursement authoriser is available\
**When** release is requested\
**Then** the request queues and escalates\
**And** it does not fall back to the credit approver

**Note.** The third scenario is where this control is usually broken — not by design, but by an availability workaround added later. Write it now so the regression test exists before anyone is tempted.

### US-DSB-004 — Booking failure handling and compensating actions

*As an* operations manager, *I want* booking failures to leave the application in a defined state with a defined recovery path, *so that* no loan is left half-booked.

**Traces to** FR-DSB-003, BR-FUL-012 · **Size** 13 · **Carries** CTL-OPS-02 · **Depends on** SPIKE-01, US-DSB-003

> **Given** core banking is unavailable\
**When** booking is attempted\
**Then** the request queues with the configured retry policy\
**And** the application state reflects pending booking, not completion\
**And** no funds are released

> **Given** core banking rejects the booking payload\
**When** the rejection is returned\
**Then** the rejection reason is captured\
**And** the case appears in the resolution queue\
**And** no funds are released

> **Given** a booking that partially completed before failing\
**When** the failure is detected\
**Then** the compensating action executes\
**And** the resulting state is either fully booked or fully reversed, never partial

> **Given** a booking request that timed out but may have succeeded\
**When** the retry is issued\
**Then** the idempotency key prevents a duplicate booking

**Note.** The fourth scenario is why SPIKE-01 exists. If the core banking API provides no idempotency guarantee, this story is substantially larger and the design needs a reconciliation-first approach instead. Do not commit a size until that is known.

### US-DSB-005 — Post-booking reconciliation and break queue

*As a* finance controller, *I want* every booking checked against the approved terms automatically, *so that* discrepancies are found immediately rather than at month-end.

**Traces to** FR-DSB-004, BR-FUL-011 · **Size** 13 · **Carries** CTL-FIN-01 · **Depends on** US-DSB-003

> **Given** a loan booked into core banking\
**When** reconciliation runs\
**Then** the core record is compared field by field against the approved terms\
**And** a match closes the application as `Booked`

> **Given** a booking where the booked rate differs from the approved rate\
**When** reconciliation runs\
**Then** a break record is created naming the field, the approved value and the booked value\
**And** the break is routed to an owned queue

> **Given** any booking\
**When** it completes\
**Then** reconciliation runs for that booking\
**And** it does not wait for a periodic sweep

**Note.** The third scenario is the difference between a control and a report. Automated booking without per-transaction reconciliation replaces a slow manual control with a fast unchecked one — if this story is cut, US-DSB-003 should be reconsidered alongside it rather than shipped alone.

### US-DSB-001 — Pre-disbursement gate

*As an* operational risk manager, *I want* a single enforced gate before funds move, *so that* no loan is disbursed with an outstanding requirement.

**Traces to** FR-DSB-001, BR-FUL-007 · **Size** 8 · **Carries** CTL-OPS-01 · **Depends on** US-OFR-007, US-VER-003

> **Given** an application with all conditions satisfied, all signatures captured, re-screening clear and security perfected\
**When** the gate is evaluated\
**Then** the gate passes\
**And** release may proceed

> **Given** an application with any one gate check failing\
**When** release is attempted\
**Then** release is blocked\
**And** the specific failing check is named\
**And** no partial action occurs

> **Given** any user, at any authority level\
**When** they attempt to override the gate as a whole\
**Then** no such override exists

**Note.** The third scenario is the distinction between a gate and advice. Individual condition waivers happen upstream under US-OFR-008 with recorded authority; the gate evaluates the resulting state and is not itself overridable.

### US-DSB-003 — Book the loan into core banking

*As a* loan operations processor, *I want* approved loans booked automatically, *so that* nobody re-types loan terms into a second system.

**Traces to** FR-DSB-003, BR-FUL-010 · **Size** 13 · **Depends on** SPIKE-01, US-DSB-002

> **Given** an application cleared for release\
**When** booking is executed\
**Then** parties, product, amount, rate, term, schedule, fees, security and the origination reference are transmitted\
**And** no field requires manual entry

> **Given** a successful booking\
**When** the response returns\
**Then** the core account identifier is stored against the application

> **Given** the documented field mapping\
**When** it is tested\
**Then** every mapped field is verifiable independently of a full end-to-end run

**Note.** The third criterion exists so the mapping can be regression-tested cheaply. Mapping defects are the most common cause of post-booking breaks and the most tedious to find through end-to-end testing alone.

### US-DSB-006 — Execute the payment

*As an* applicant, *I want* my money to arrive, *so that* I can use it for what I borrowed it for.

**Traces to** FR-DSB-005, BR-FUL-012 · **Size** 8 · **Depends on** US-DSB-003

> **Given** an authorised disbursement with a validated instruction\
**When** payment is executed\
**Then** it is sent through the channel appropriate to the method and destination\
**And** the payment reference is retained against the application

> **Given** a submitted payment\
**When** the status is tracked\
**Then** the application is not treated as complete until both booking and payment are confirmed

> **Given** a disbursement to a third party, such as a refinance payout\
**When** payment is executed\
**Then** the destination is validated against the instruction captured at offer\
**And** a change of destination after approval requires authority

**Note.** The third scenario is a fraud control. Late changes to payout destination are a known attack pattern, and the design must not treat destination as ordinary editable data.

### US-DSB-007 — Payment failure handling

*As an* operations manager, *I want* failed payments to be an explicit state, *so that* a booked loan with no money delivered is visible rather than assumed complete.

**Traces to** FR-DSB-005, BR-FUL-012 · **Size** 8 · **Carries** CTL-OPS-03 · **Depends on** US-DSB-006

> **Given** a payment rejected by the receiving institution\
**When** the rejection returns\
**Then** the reason is captured\
**And** the application enters a defined failed-payment state\
**And** both the applicant and the owning colleague are notified

> **Given** a loan booked in core banking whose payment failed\
**When** the state is examined\
**Then** it is reported as booked-not-funded\
**And** it is not counted as a completed origination

> **Given** a corrected payment instruction\
**When** payment is re-executed\
**Then** the original failure and the correction are both retained

**Note.** Booked-not-funded is a real state that occurs regularly and is handled badly almost everywhere. Making it explicit is the whole point of this story.

### US-DSB-008 — Establish repayment schedule and collection instruction

*As a* collections manager, *I want* repayment set up correctly at booking, *so that* the first payment does not fail for an avoidable reason.

**Traces to** FR-DSB-006, BR-FUL-014 · **Size** 8 · **Depends on** US-DSB-003

> **Given** a booked loan\
**When** the repayment schedule is established\
**Then** the first repayment date is derived by rule from disbursement date and product terms

> **Given** a collection instruction submitted to the clearing system\
**When** confirmation returns\
**Then** it is stored against the account

> **Given** a collection instruction that fails validation\
**When** booking otherwise completes\
**Then** the application does not close as successful\
**And** the failure is surfaced to an owner

**Note.** The third scenario prevents the most common cause of an immediate first-payment default: a loan that funded correctly with a direct debit that was never valid.

## 12. EP-08 — Controls, audit, and reporting

**Outcome.** The platform can evidence what it did and why. **Traces to** FR-SEC-001 to 004, BR-CTL-001 to 014.

Most of this epic's content is in the Definition of Done rather than in standalone stories — audit events and access control are built into every story, not added afterwards. What remains here is the infrastructure those depend on, plus reporting.

| Story | Title | Size | Carries control |
| --- | --- | --- | --- |
| US-CTL-001 | Immutable audit event store | 13 | CTL-AUD-01 |
| US-CTL-002 | Decision reconstruction | 8 | CTL-AUD-02 |
| US-CTL-003 | Role model and conflict enforcement | 13 | CTL-SOD-02 |
| US-CTL-004 | PII masking by role | 8 | CTL-PRIV-03 |
| US-CTL-005 | Override capture and reporting | 5 | CTL-CRD-04 |
| US-CTL-006 | Retention and disposal execution | 8 | CTL-PRIV-04 |
| US-CTL-007 | Operational reporting | 8 | — |
| US-CTL-008 | Credit MI self-service | 8 | — |

### US-CTL-001 — Immutable audit event store

*As an* internal auditor, *I want* an audit record that cannot be altered, *so that* the record of what happened is reliable.

**Traces to** FR-SEC-002, BR-CTL-001 · **Size** 13 · **Carries** CTL-AUD-01

This story is an enabler for the DoD audit requirement on every other story and should be sequenced in sprint 1 or 2. Everything built before it either carries no audit trail or carries one that has to be retrofitted.

> **Given** any state change, decision, data amendment, permission use, authority evaluation, rule change or document issuance\
**When** it occurs\
**Then** an audit record is written containing actor, action, timestamp, before and after values, rule and model version where applicable, and source channel

> **Given** an existing audit record\
**When** any user, including an administrator, attempts to amend or delete it\
**Then** the attempt is rejected and itself logged

> **Given** a business transaction whose audit write fails\
**When** the transaction is committed\
**Then** the transaction fails\
**And** no unaudited action completes

**Note.** The third scenario will be challenged on performance grounds during build. It should not be relaxed: an action completing without its audit record breaks BR-CTL-001 and BR-CTL-002, and the breach is invisible until someone needs the record. If the team proposes asynchronous audit writes, that is a design change requiring Compliance sign-off, not a technical optimisation.

### US-CTL-003 — Role model and conflict enforcement

*As a* chief risk officer, *I want* conflicting roles to be unassignable, *so that* segregation of duties is structural rather than procedural.

**Traces to** FR-SEC-001, BR-CTL-003 · **Size** 13 · **Carries** CTL-SOD-02

> **Given** the defined role model\
**When** a user is assigned a role\
**Then** permissions derive from the role, never from the individual

> **Given** a user holding the credit approver role\
**When** the disbursement authoriser role is assigned to them\
**Then** the assignment is blocked as a conflict\
**And** the conflicting pair is named

> **Given** a user holding the administrator role\
**When** they attempt to act on an application or approve anything\
**Then** the action is blocked

> **Given** the rule author and rule approver roles\
**When** assignment to one user is attempted\
**Then** the assignment is blocked

**Note.** The third scenario is the one most often absent in practice. An administrator who can also approve has unconstrained authority and defeats every other control in this epic. Raise it explicitly with whoever owns identity and access management, because the platform's standard role model may not support it.

### US-CTL-008 — Credit MI self-service

*As a* head of credit, *I want* to analyse decision distribution, override rates, exception volumes and rule performance without IT involvement, *so that* I can exercise the policy ownership the programme is giving me.

**Traces to** BR-CTL-011, BR-ASM-012 · **Size** 8 · **Depends on** US-DEC-001, US-EXC-001

> **Given** twelve months of decisioned applications\
**When** the head of credit builds a view of decision distribution by product and channel\
**Then** they can do so without raising a request to IT

> **Given** the active rule set\
**When** rule performance is reviewed\
**Then** firing frequency, override rate and outcome distribution are available per rule\
**And** rules that never fire and rules that fire on every application are identifiable

> **Given** booked lending including exception-approved cases\
**When** performance is compared\
**Then** arrears rates are comparable between exception-approved and standard lending, by exception type

**Note.** This story is what makes EP-04 real. Giving Credit the ability to change rules without the ability to see the effect is handing someone a control with no instrument. If EP-04 ships and this does not, the capability is unsafe rather than incomplete — treat them as a pair in sequencing.

### US-CTL-002 — Decision reconstruction

*As a* compliance officer, *I want* to reproduce any historic decision exactly, *so that* we can answer a regulator or an ombudsman years later.

**Traces to** FR-SEC-002, BR-CTL-002 · **Size** 8 · **Carries** CTL-AUD-02 · **Depends on** US-CTL-001, US-DEC-001

> **Given** any decision within the retention period\
**When** reconstruction is requested\
**Then** the inputs, rule set version, model version and outcome are retrieved

> **Given** retrieved inputs and the rule version in force at the time\
**When** the decision is re-executed\
**Then** the outcome is identical to the original

> **Given** a decision whose inputs included external provider data\
**When** it is reconstructed\
**Then** the retained provider response is used, not a fresh retrieval

**Note.** The third scenario is what makes the second achievable. Reconstructing a decision by re-calling the bureau produces today's data and a different answer — and it is the design mistake that makes this control look implemented when it is not.

### US-CTL-004 — PII masking by role

*As a* data privacy officer, *I want* sensitive data hidden from roles that do not need it, *so that* exposure is limited to those with a reason to see it.

**Traces to** FR-SEC-001, BR-CTL-004 · **Size** 8 · **Carries** CTL-PRIV-03 · **Depends on** US-CTL-003

> **Given** a role whose function does not require full identity data\
**When** a user in that role views a party record\
**Then** the designated fields are masked

> **Given** a user with a legitimate need to unmask\
**When** they unmask a field\
**Then** the action is logged with user, field, record and timestamp

> **Given** data exported or reported\
**When** it reaches a user\
**Then** the same masking rules apply as in the application\
**And** masking cannot be bypassed through a report

**Note.** The third scenario is where masking is usually defeated. A control applied in the application and not in the reporting layer is a control with a documented workaround.

### US-CTL-005 — Override capture and reporting

*As a* head of credit, *I want* every override of an automated outcome recorded, *so that* I can see where policy and practice diverge.

**Traces to** FR-SEC-003, BR-CTL-005 · **Size** 5 · **Carries** CTL-CRD-04 · **Depends on** US-UWR-004

> **Given** a user overriding an automated decision\
**When** they submit\
**Then** the automated outcome, the manual outcome, the user, their authority basis and a mandatory reason from the controlled list are recorded

> **Given** recorded overrides over a period\
**When** they are reported\
**Then** they are analysable by user, by rule and by frequency

> **Given** an override rate for a user or rule exceeding its threshold\
**When** the threshold is crossed\
**Then** a review is raised

### US-CTL-006 — Retention and disposal execution

*As a* data privacy officer, *I want* data disposed of on schedule automatically, *so that* retention compliance does not depend on anyone remembering.

**Traces to** FR-SEC-004, BR-CTL-014 · **Size** 8 · **Carries** CTL-PRIV-04

> **Given** data reaching the end of its retention period for its type and application outcome\
**When** the disposal schedule runs\
**Then** the data is disposed of\
**And** the disposal is evidenced

> **Given** a record under legal hold\
**When** its retention period expires\
**Then** disposal is suppressed\
**And** the suppression is recorded

> **Given** a declined or abandoned application\
**When** its retention period expires\
**Then** the same disposal rules apply as to booked lending, per that data type's policy

**Note.** The third scenario is routinely missed. Retention attention goes to booked loans, while declined and abandoned applications accumulate indefinitely — and they contain exactly the same personal data.

### US-CTL-007 — Operational reporting

*As an* operations manager, *I want* live visibility of pipeline, queues and SLA performance, *so that* I can manage the day rather than review it afterwards.

**Traces to** BR-CTL-010 · **Size** 8 · **Depends on** US-UWR-001, US-CAP-002

> **Given** work in progress across the platform\
**When** an operations manager views the operational report\
**Then** pipeline by stage, queue depth, case ageing and SLA performance are shown without an extract or an IT request

> **Given** cases approaching or breaching SLA\
**When** the report is viewed\
**Then** they are identifiable individually, not only in aggregate

> **Given** a change in queue state\
**When** the report refreshes\
**Then** it reflects current state within the configured latency

**Note.** The second criterion is what makes the report operationally useful rather than merely informative. A manager needs to act on specific cases, not read a percentage.

## 13. Splitting and vertical slicing

Seven stories above are sized 13. Each is a split candidate, and the team should split them during refinement rather than accepting them whole. A 13 that goes into a sprint usually comes out of it unfinished.

### Slice vertically, not by layer

The wrong split is "build the database, then the service, then the UI" — three stories, none of which delivers anything demonstrable, and all of which must complete before anyone can tell whether the design works. The right split delivers a thin working path through every layer, then widens it.

### Patterns that work for this backlog

| Pattern | Applied here |
| --- | --- |
| By workflow step | US-OFR-007: condition model → verification → disbursement gate → escalation timers |
| By business rule complexity | US-UWR-005: single-dimension authority (amount) first, then risk grade, security type, exception types |
| Happy path then exceptions | US-ACQ-001: all providers responding, then timeout and retry, then circuit breaking |
| By party or role | US-CAP-007: single party → two parties → guarantor with role-specific gating |
| By data variation | Income assessment: salaried → self-employed → variable and multiple income sources |
| By interface | US-VER-001: one provider end to end, then fan out to the rest |
| Manual then automated | Conditions: manual verification first, automated evidence checking later |
| By channel | US-CAP-001: one channel through the canonical service, then prove the second changes nothing |

### Worked example — splitting US-CAP-007 (13)

| Split story | Size | Delivers |
| --- | --- | --- |
| Party model and single additional party | 5 | A second applicant can be added and holds its own status |
| Role-specific status and progression gating | 5 | A failing guarantor blocks progression without declining the application |
| Party-level consent and scoped data retrieval | 3 | External data pulled only for consented parties |

Each is independently demonstrable, and the first two together already deliver most of the business value.

### Worked example — splitting US-DSB-004 (13)

| Split story | Size | Delivers |
| --- | --- | --- |
| Queue and retry on core banking unavailable | 5 | No lost bookings during an outage |
| Rejection handling and resolution queue | 5 | Rejected bookings are owned, not lost |
| Partial-failure compensating action | 8 | No half-booked loans |

The third remains large and depends on SPIKE-01. That is honest — it is the genuinely hard part, and isolating it stops it dragging the simpler work with it.

### When not to split

A split that leaves a control half-implemented is worse than a large story. US-UWR-005 can be split by authority dimension because each increment enforces something real. US-RUL-002 cannot be split into "block self-approval" and "block role conflict assignment" and shipped separately, because the first without the second is a control that depends on nobody noticing. If a split produces an increment that would be unsafe to run in production, do not make it — carry the larger story instead.

### The size signal

Treat 13 as a prompt to split and 21 as a refusal to estimate. If a team repeatedly sizes stories at 13 and delivers them, the ladder is miscalibrated and should be rebased rather than the behaviour tolerated.

## 14. Sequencing and provisional release shape

### The arithmetic, and what it is worth

Roughly 68 stories at the provisional sizes total approximately 580 points. At a typical new-team velocity after calibration — somewhere in the 30 to 45 range per two-week sprint for a team of six — that is 13 to 19 sprints, or 6 to 9 months of build for phase 1.

Quote that as a range with the assumptions attached, and replace it after three sprints of real velocity. A single number taken from this arithmetic will be treated as a commitment no matter how it is captioned.

### Sequencing principles

1. **Enablers first.** The audit store (US-CTL-001) and the role model (US-CTL-003) are prerequisites for the Definition of Done on everything else. Build them in sprints 1 and 2, or retrofit them later at several times the cost.
2. **Spikes before the epics that depend on them.** SPIKE-01 before EP-07 sizing, SPIKE-02 before EP-04 sizing.
3. **A thin end-to-end path early.** Get one simple application from capture to booking as early as possible, even with crude handling everywhere. It proves the integration shape and surfaces the hard problems while there is still time.
4. **EP-04 early, not last.** Rule configuration is the programme's long-term value and the easiest thing to defer. Sequencing it early forces any descope to be an explicit decision.
5. **Controls with their capability, never after.** A story and the control it carries ship together.

### Provisional release shape

| Phase | Sprints | Content | Milestone |
| --- | --- | --- | --- |
| Foundations | 1–2 | Audit store, role model, canonical application service, state model | Audit and access enforced on everything built from here |
| Thin path | 3–5 | Capture, basic verification, single-provider acquisition, decision execution, simple approval, manual booking | One application end to end |
| Decisioning depth | 6–9 | Parallel acquisition, sufficiency and degraded mode, rule authoring, versioning, simulation | Credit can change a rule without a release |
| Underwriting | 10–12 | Case assembly, authority enforcement, delegation, dual approval, exceptions | No out-of-authority approval is possible |
| Fulfilment | 13–15 | Offer, e-signature, conditions, disbursement gate | Offer to signature digital |
| Booking and close | 16–18 | Core banking booking, failure handling, reconciliation, MI | Straight-through booking with reconciliation |

### Dependencies that will bite

| Dependency | Blocks | Action |
| --- | --- | --- |
| Bureau test account with soft-search verification | US-CAP-003 | Request now; lead times are weeks |
| Core banking test environment with failure injection | EP-07 entirely | Confirm it exists before sprint 10 |
| Production-like masked test data | UAT and most of EP-03 | Owner needed; routinely discovered late |
| Legal confirmation on e-signature (BRD A-05) | US-OFR-004 sizing | Chase; it changes the story |
| Rule engine configurability finding (SPIKE-02) | EP-04 sizing | Run in sprint 1 or 2 |
| Credit rule-authoring capability (BRD D-04) | EP-04 delivering value | Outside the programme; escalate |

The last one is the one that fails quietly. EP-04 can be built, tested and shipped, and deliver nothing, because nobody in Credit has been trained or resourced to author rules. That is a dependency on an owner outside the programme, and it needs reporting at steering level every sprint until someone owns it.

## 15. Jira setup and the estimation workshop

### Jira configuration

| Element | Setting |
| --- | --- |
| Issue types | Epic, Story, Spike, Enabler, Bug, Task (team-created only) |
| Hierarchy | Epic → Story → Task |
| Custom field: Traces to | Free text or linked issue; FR and BR IDs |
| Custom field: Carries control | Control IDs; empty means none |
| Custom field: Provisional size | The size from this document, kept separate from the team's estimate |
| Estimation field | Story points, set by the team only |
| Link types | "blocks", "is blocked by", "relates to", "implements" |

Keep the provisional size in its own field rather than pre-filling the story point field. Two reasons: the team's number stays uncontaminated, and the divergence between the two becomes visible and analysable after the fact.

### Workflow

`Backlog → Ready → In Progress → In Review → In Test → Done`. A story cannot enter Ready without meeting the Definition of Ready, and cannot reach Done without meeting the Definition of Done. Enforce both in the workflow rather than by convention, because conventions erode under schedule pressure and workflows do not.

### Reports worth having from day one

Stories carrying a control, by status — this is what you show Compliance. Stories with no FR link — unsourced scope, should be zero. FRs with no story — unimplemented requirements, should be zero before build completes. Velocity, from sprint 3 onward and not before.

### Running the estimation workshop

**Before.** Share this document. Ask the team to read sections 2, 3 and 4 only. Do not share the provisional sizes yet.

**Session 1 — calibrate (90 minutes).** The team picks its own reference stories for 1, 3, 5 and 8 from work they have done or can clearly imagine. Then estimate 15 to 20 stories sampled across all eight epics, including at least three you expect to be contentious. Use planning poker: everyone reveals simultaneously, and the high and low estimators explain before any re-vote. The explanation is the output; the number is a by-product.

**Session 2 — compare (60 minutes).** Now reveal the provisional sizes. Investigate every divergence of more than one ladder step. Each one means either the team has spotted complexity the analysis missed, or the story is ambiguous, or an assumption differs. All three are worth finding, and finding them here costs an hour instead of a sprint.

**Session 3 onward — complete the backlog.** With the ladder calibrated, the remainder goes quickly. Expect 20 to 30 stories per 90-minute session once the team is warmed up.

### Facilitation points that change the outcome

- **Do not estimate in the room as the BA.** You answer questions about intent; you do not vote. A BA voting anchors the room on the person who wrote the story.
- **Timebox each story to three minutes.** Longer means the story is unclear, which is a Definition of Ready failure, not an estimation problem. Park it.
- **Watch for the unspoken 13.** Teams under pressure size large stories as 8 to avoid the splitting conversation. If a story's discussion runs long and it lands on 8, probe it.
- **Record the reasoning on contentious stories.** You will revisit them, and "we said 8 because we assumed the API is documented" is the note that explains an overrun three months later.
- **Never convert points to days in the room.** The moment someone does, estimation becomes commitment and the numbers inflate defensively.

## 16. How this phase fails

| Failure mode | Why it happens | Countermeasure |
| --- | --- | --- |
| Pre-assigned points anchor the team | Numbers supplied before estimation | Separate field; reveal only in session 2 |
| Stories and the FRD diverge | Both maintained as specifications | Decide which governs (section 0); stories reference, do not restate |
| GWT forced onto constraints and NFRs | Format consistency valued over usefulness | The format table in section 2 |
| Only happy paths have scenarios | Negative cases feel like detail | Every story here carries one; make it a Definition of Ready item |
| Controls deferred as separate stories | No visible user value, so deprioritised | Controls in the Definition of Done, and the carries-control field |
| Audit retrofitted | Enabler not sequenced first | US-CTL-001 in sprint 1 or 2 |
| Velocity measured from sprint 1 | Pressure for an early number | Velocity is meaningless before sprint 3; say so in advance |
| Points converted to days | Someone wants a date | Refuse in the room; give a range from the ladder instead |
| 13s enter sprints unsplit | Splitting conversation avoided | Treat 13 as a prompt to split; section 13 patterns |
| Stories pulled in while unready | Sprint capacity to fill | Enforce Definition of Ready in the Jira workflow |
| Spikes produce code instead of findings | Timebox not respected | Spike output is a written finding; no production code |
| Backlog becomes the requirements source | Easier than maintaining the FRD | A governance decision, made deliberately with Compliance, or not at all |

### Anti-patterns to refuse

- **As a user I want…** — the role is the most informative part of a story in a platform where an underwriter, an applicant and an administrator must be treated differently.
- **Technical stories dressed as user stories.** *As a developer I want a message queue* is an enabler. Write it as one; the pretence helps nobody.
- **Acceptance criteria as a checklist of nouns.** Validation, error handling, logging — each is a scenario or it does not exist.
- **Estimating stories the team has not read.** Common under time pressure, and it produces numbers with no information in them.
- **Re-estimating completed stories to make velocity look better.** It destroys the only forecasting instrument the team has.
- **One story per FR.** Tempting because the traceability looks neat. FRs are specification units; stories are delivery slices. Some FRs split across several stories, some stories cover parts of several FRs. Force a one-to-one mapping and you get stories shaped for the document rather than for delivery.

### The thing most worth protecting

Estimation's value is the conversation, not the number. Every countermeasure above serves that: separate fields so the team thinks independently, explanations before re-votes, divergences investigated rather than averaged. A team that produces precise estimates but never discusses the work has gained nothing. A team that argues productively about every story and estimates imprecisely will still deliver better software.
