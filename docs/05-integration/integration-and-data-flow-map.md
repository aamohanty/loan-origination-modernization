# Integration & Data Flow Map — Portal, Credit Bureau, Core Banking

Oct 16, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Read this first

### The scope as stated describes an architecture that should not be built

"Map data flow between the front-end portal, credit bureau APIs, and the core banking database" names three systems and implies they talk to each other. They must not. Two of those connections are prohibited, and a map drawn as stated would document a design that fails security review:

**The portal never calls a credit bureau.** Bureau credentials in a browser-reachable tier, PII leaving the applicant's session to a third party without passing through the bank's own controls, and no server-side record of the permissible-purpose check — any one of those is a finding. All bureau traffic originates server-side, from the orchestration layer, after consent has been verified against a stored record.

**The portal never reaches the core banking database.** Not through an API, and certainly not as a database connection. Core banking is reached only by the orchestration layer, and only through a service interface. A front end with a path to the system of record for money is the single most serious architectural defect available in this programme.

So the real subject is a four-tier flow — portal, orchestration, decision service, and the external and downstream systems — with the bureau and core banking sitting behind the orchestration layer rather than beside the portal. That is what this document maps. If the task came from a diagram someone has already drawn showing portal-to-bureau lines, that diagram needs correcting before it reaches architecture review.

### What else is missing from the three named systems

The FRD inventoried thirteen interfaces. Mapping three of them produces a map that is wrong at its edges, because the omitted ones sit directly in these flows: sanctions and PEP screening blocks the same decision the bureau feeds, the customer master supplies the pre-fill the portal renders, payments executes alongside the core banking booking, and document services holds what the portal uploads. This document maps the three named systems in full and the others where they touch those flows — otherwise the error handling and sequencing would be fiction.

### What blocks completion

This map cannot be finished. Three inputs are outstanding and all three determine the answer:

| Blocker | Decides | Status |
| --- | --- | --- |
| DEC-03, platform position | Whether integration is package-native, custom, or middleware-brokered | Open |
| Assumption A-03, core banking API | Whether booking is real-time or batch, which changes flows 5 and 6 entirely | Unconfirmed |
| SPIKE-01, core banking failure behaviour | Idempotency guarantees, which determine the whole error design | Not run |

Everything in sections 8 and 11 relating to core banking is provisional until SPIKE-01 reports. The rest — the portal and bureau flows, the canonical model, the trust boundaries — holds regardless of those answers and can be settled now.

## 1. The integration landscape

&#91;embedded content: integration landscape · three tiers, one prohibited path\]

The portal sits above a trust boundary. Everything the applicant's browser can reach is untrusted; everything below authenticates server-side and holds the credentials for external systems. Orchestration is the only component that crosses that boundary downward.

### The three named systems, and what they actually are

| Named in the task | What it is | Reached by | Interface |
| --- | --- | --- | --- |
| Front-end loan application portal | A client. Holds no durable state and no credentials for anything but its own session. | The applicant | HTTPS to the orchestration API only |
| Credit bureau APIs | Several providers, each with its own contract, schema, rate limit and per-call cost | Orchestration, server-side | Synchronous request and response, per provider |
| Core banking database | Not a database, for integration purposes — a service interface in front of the system of record | Orchestration, server-side | API or batch file, pending A-03 |

The third row matters. If anyone on the programme is planning a direct database connection to core banking — a read view, an ETL job writing into it, a stored procedure call — that is a different and much worse pattern, and it needs challenging now rather than at design review. Direct database integration to a core banking platform bypasses its business logic, breaks on every vendor upgrade, and leaves an undocumented dependency nobody owns.

### The full interface set in these flows

| ID | Interface | Mode | Criticality | Appears in flow |
| --- | --- | --- | --- | --- |
| INT-01 | Credit bureau | Sync | High | 2, 3 |
| INT-02 | Sanctions and PEP screening | Sync | Critical | 3 |
| INT-03 | Identity verification | Sync | High | 1, 3 |
| INT-04 | Fraud and device intelligence | Sync | Medium | 1, 3 |
| INT-07 | Customer master | Bi-directional | High | 1, 5 |
| INT-08 | Core banking booking | TBC | Critical | 5 |
| INT-09 | Payments | Sync | Critical | 5 |
| INT-12 | Customer communications | Async | Medium | 6 |

INT-05, 06, 10, 11 and 13 exist in the estate but do not touch the three named systems. They are mapped in the FRD interface inventory and not repeated here.

## 2. Principles and trust boundaries

### Principles

1. **One system of record per entity.** Section 3 names them. Every other holding is a copy, labelled as such. Two systems both believing they own the customer address is the single most common source of integration defect.
2. **The portal holds no durable state.** It renders what orchestration gives it and posts what the applicant enters. Application state lives server-side so the journey survives a closed browser, a switched device and a session timeout.
3. **External calls are server-side, always.** No third-party credential, endpoint or payload shape is reachable from the client.
4. **Normalise at the adapter.** Provider responses are converted to the canonical structure at the boundary, so a provider change does not propagate into decisioning.
5. **Retain the raw alongside the normalised.** Required for dispute handling and for decision reconstruction, and impossible to recover retrospectively.
6. **Idempotency on every state-changing call.** Any call that creates, books or moves money carries a key, so a retry after a timeout cannot double-act.
7. **No silent failure.** Every interface failure resolves to a defined state with an owner. A call that fails and leaves the application unchanged, with nothing logged and nobody notified, is the defect class that produces stuck applications nobody can find.
8. **Consent precedes retrieval.** The consent check is a gate in orchestration, not a flag read after the fact.

### Trust boundaries

| Boundary | Crossing | Controls at the crossing |
| --- | --- | --- |
| Applicant to portal | HTTPS | Session authentication, input validation, rate limiting, bot defence |
| Portal to orchestration | HTTPS, authenticated API | Token validation, authorisation by role, schema validation, request signing, no client-supplied identifiers trusted |
| Orchestration to bureau | Mutual TLS or equivalent | Consent gate, permissible-purpose check, credential vault, outbound allow-list, full request and response logging |
| Orchestration to screening | Mutual TLS | Same, plus tipping-off controls on what returns to the front end |
| Orchestration to core banking | Per A-03 | Idempotency key, authorisation, reconciliation on every write |
| Orchestration to customer master | Internal | Read freely; writes only through the defined amendment path |

### The rule that gets broken under delivery pressure

A developer needing a value in the front end that only exists downstream will, if nobody stops them, add a pass-through endpoint that proxies the external call. It works, it is quick, and it quietly moves data across the boundary without the controls in the table above.

The defence is that every orchestration endpoint returns the canonical shape, never a provider's response. If a front-end requirement needs bureau data, the answer is to decide what the applicant is allowed to see and expose that specific field — not to pass the bureau response through. Worth stating as a code review rule, because it is invisible in testing.

## 3. The canonical data model

Every interface converts to and from these entities. No provider shape and no core banking shape travels beyond its adapter.

| Entity | Key attributes | System of record | Copied to |
| --- | --- | --- | --- |
| `Application` | id, product, channel, state, amount, term, attribution, created | Orchestration | Warehouse |
| `Party` | id, type, name, DOB, identifiers, contact, addresses | Customer master | Orchestration (snapshot), core banking (on booking) |
| `ApplicationParty` | application id, party id, role, consent set, party status | Orchestration | — |
| `Consent` | party id, type, wording version, timestamp, channel, evidence | Orchestration | — |
| `BureauResult` | party id, provider, search type, score, attributes, tradelines, raw payload, retrieved at, validity | Orchestration | Decision service (by reference) |
| `ScreeningResult` | party id, provider, lists, matches, adjudication | Orchestration | — |
| `Decision` | id, outcome, reason codes, score, band, conditions, pricing, rule set version, model version, input snapshot ref | Decision service | Orchestration (current pointer), warehouse |
| `Offer` | application id, template version, terms, delivery evidence, validity, signature evidence | Orchestration | — |
| `BookingInstruction` | application id, idempotency key, parties, product, terms, schedule, fees, security | Orchestration | Core banking |
| `BookedLoan` | core account id, booked terms, status | Core banking | Orchestration (reconciliation copy) |

### Identifier strategy

Three identifier spaces exist and must not be conflated:

| Identifier | Minted by | Used for |
| --- | --- | --- |
| Application ID | Orchestration | The origination case, from draft to booked |
| Party ID | Customer master | The person, across all their relationships |
| Core account ID | Core banking | The booked loan |

The application ID travels into core banking as the origination reference and is stored against the booked loan. That single field is what makes end-to-end reconciliation, post-booking performance analysis and regulatory lineage possible. If the core banking platform cannot store a foreign reference against a loan, say so now — it is a material constraint and the workarounds are all poor.

### Snapshot versus reference

A distinction that determines whether decisions can be reconstructed later:

- **Party data is snapshotted** onto the application at the point of decision. The customer master will change; the decision must remain explicable against the data that produced it.
- **Bureau results are snapshotted** with their raw payload and retrieval timestamp. Reconstructing a decision by re-calling the bureau returns today's data and a different answer.
- **Decisions are referenced**, never copied. The application holds a pointer to its current decision; the decision store holds the immutable history.

### Data validity windows

| Data | Valid for | On expiry |
| --- | --- | --- |
| Bureau result | \[TBC\] | Re-pull required before decision |
| Identity verification | \[TBC\] | Re-verify |
| Screening | Re-run before disbursement regardless | New adjudication if a match appears |
| Income evidence | \[TBC\] | Re-request |
| Valuation | \[TBC\] | Revalue, then re-decision |

Each `[TBC]` is a credit policy decision, not a technical one. They determine how often an application in flight triggers an expensive re-pull, so Credit should see the cost implications before setting them.

## 4. Flow 1 — Application capture

**Trigger** Applicant starts an application. **Traces to** FR-CAP-001, US-CAP-001.

```mermaid
sequenceDiagram
  participant A as Applicant
  participant P as Portal
  participant O as Orchestration
  participant M as Customer master
  A->>P: Start application
  P->>O: POST /applications (channel, product, idempotency key)
  O->>O: Validate against canonical schema
  O-->>P: 201 application id, state Draft
  A->>P: Identify self
  P->>O: POST /applications/{id}/parties
  O->>M: Lookup party
  M-->>O: Party record or no match
  O-->>P: Pre-fill set, each field marked as pre-filled
  A->>P: Confirm or amend, complete remaining fields
  P->>O: PATCH /applications/{id} (field deltas)
  O->>O: Persist, revalidate, recalculate derived fields
  O-->>P: Current state and outstanding fields
```

### What crosses each hop

| Hop | Carries | Does not carry |
| --- | --- | --- |
| Portal → Orchestration | Applicant-entered values, channel, attribution, session token, idempotency key | Any identifier the client invented, any score, any decision |
| Orchestration → Customer master | Match keys only (name, DOB, identifier) | The application, the requested amount |
| Customer master → Orchestration | Party record | — |
| Orchestration → Portal | Canonical application view, pre-fill flags, validation errors, outstanding field list | Raw master data the applicant is not entitled to see, internal risk attributes |

### Design points worth stating

**The client supplies no identifiers.** Application id, party id and all references are minted server-side. A client-supplied id is an authorisation bypass waiting to be found.

**PATCH carries deltas, not the whole application.** Whole-document updates from a client overwrite fields the client never loaded, including fields changed by another channel in between. Deltas plus optimistic locking; a version conflict returns 409 with the current state rather than last-write-wins.

**Pre-fill does not write back.** Amendments to pre-filled values are recorded against the application and raised as a customer-master amendment for review. The application is not a write path into the master record (US-CAP-006).

**No external call happens in this flow.** Identity verification, bureau and screening all come later, after consent. The only outbound call is to the internal customer master. This matters because the portal is interactive here and the applicant is waiting.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Schema validation fails | 422 with failing fields and reasons; no application created |
| Duplicate idempotency key | 200 with the existing application id; no second record |
| Customer master unavailable | Application created without linkage, flagged for resolution; the applicant is not blocked |
| Version conflict on PATCH | 409 with current state; the portal reconciles and re-presents |
| Session expires mid-application | Draft persists server-side; resumption per US-CAP-005 |

## 5. Flow 2 — Eligibility check and soft search

**Trigger** Applicant requests an indicative outcome. **Traces to** FR-CAP-001, US-CAP-003. This is the first flow that reaches a credit bureau, and it is the one with the sharpest compliance edge: a soft search misclassified as a hard search leaves a footprint on the applicant's file that the bank had no permission to create.

```mermaid
sequenceDiagram
  participant A as Applicant
  participant P as Portal
  participant O as Orchestration
  participant B as Credit bureau
  participant D as Decision service
  A->>P: Request eligibility check
  P->>O: POST /applications/{id}/eligibility
  O->>O: Verify soft-search consent is captured and current
  alt Consent absent
    O-->>P: 409 consent required, with the consent to present
  else Consent present
    O->>B: Soft search (searchType=soft, purpose code)
    B-->>O: Score, limited attributes, no footprint
    O->>O: Normalise, persist BureauResult (searchType soft)
    O->>D: Evaluate eligibility rules only
    D-->>O: Indicative outcome, reason codes
    O-->>P: Indicative outcome, plain-language reasons
  end
```

### The soft-search contract

| Attribute | Requirement |
| --- | --- |
| Search type flag | Set explicitly on every request; never defaulted by the adapter |
| Purpose code | Set to the quotation or eligibility purpose, distinct from the application purpose |
| Consent | Soft-search consent captured and verified before the call, not after |
| Retention | Result retained with searchType recorded, so the later hard search is distinguishable |
| Reuse | A soft result may inform eligibility only; it does not substitute for the hard search at full application |

The acceptance test for this flow cannot be run against a mock. It requires a bureau test account and an inspection of the resulting file to confirm no footprint was created. That environment dependency has a lead time of weeks and should be requested now.

### What the applicant is shown

The indicative outcome, and reasons in plain language. Not the bureau score, not the score band, not the attributes, not the rule names that fired. Two reasons: exposing a score invites gaming and dispute, and the mapping from reason code to applicant-facing wording is a conduct decision owned by Compliance rather than a rendering decision owned by the front end.

The orchestration response therefore carries the applicant-facing wording already resolved. The portal renders a string; it does not hold a lookup table of reason codes.

### Cost and volume

Eligibility checks are usually several times the volume of full applications, and most bureau contracts price per call. Before this flow goes live, confirm with Procurement that the expected soft-search volume is within contracted limits, and instrument the call count from the first day in production. An eligibility feature that triples bureau spend is a finding somebody will raise at the first invoice.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Consent not captured | 409 with the consent requirement; no bureau call made |
| Bureau timeout | Indicative outcome unavailable; applicant invited to continue to full application rather than shown an error |
| Bureau returns thin file or no hit | Eligibility evaluated on available data; outcome states the limitation |
| Rate limit reached | Request queued or declined gracefully; never retried in a loop against a rate-limited provider |

## 6. Flow 3 — Credit bureau acquisition

**Trigger** Application submitted, consent captured, eligibility passed. **Traces to** FR-ACQ-001/002, US-ACQ-001/002/003. This is the flow the programme's turnaround benefit depends on.

```mermaid
sequenceDiagram
  participant O as Orchestration
  participant B as Credit bureau
  participant S as Screening
  participant I as Identity
  participant F as Fraud
  participant D as Decision service
  O->>O: Determine required data set by rule
  O->>O: Verify consent per party
  par Concurrent acquisition
    O->>B: Hard search, per party
    O->>S: Sanctions, PEP, watchlist
    O->>I: Identity verification
    O->>F: Device and fraud signals
  end
  B-->>O: Bureau payload or timeout
  S-->>O: Screening result or timeout
  I-->>O: Verification result or timeout
  F-->>O: Fraud signals or timeout
  O->>O: Normalise each, retain raw, mark absent as Unavailable
  O->>O: Evaluate sufficiency rule
  alt Sufficient
    O->>D: Invoke decision with canonical input set
  else Insufficient
    O->>O: Refer with reason codes naming the missing data
  end
```

### Why these four are issued together

Sequential execution of independent checks is the largest single turnaround waste in origination. Four providers at two seconds each is eight seconds sequentially and roughly two concurrently. At the P90 tail — where one provider is slow — the difference is minutes, and minutes is where applicants abandon.

The constraint is that they must be genuinely independent. Screening is not dependent on the bureau result; identity is not dependent on screening. Where a real dependency exists (a bureau call that needs a verified address) the dependent call is issued in a second wave, and the document should say so rather than pretending everything fans out.

### Per-provider adapter responsibilities

| Responsibility | Note |
| --- | --- |
| Credential management | From the vault, never from configuration files or environment variables in the application tier |
| Request construction | Including search type and purpose code, set explicitly |
| Timeout enforcement | Per provider, configured, not a global default |
| Retry policy | Per provider; only idempotent reads are retried |
| Circuit breaking | Threshold and cool-down per provider |
| Normalisation | Provider shape to canonical; this is the only place provider shapes exist |
| Raw retention | Full request and response persisted against the application |
| Error mapping | Provider error codes to a canonical error taxonomy |

### The hard-search discipline

A hard search leaves a footprint and requires the application purpose and captured consent. Three rules:

1. One hard search per party per application, not one per retry. A retry after a timeout must not create a second footprint — which means the retry has to be able to tell whether the first call reached the bureau. If the bureau provides no idempotency or query-by-reference mechanism, the safe behaviour on an ambiguous timeout is to not retry and to refer the case, and that trade-off needs stating explicitly in the design.
2. Re-pull only when the retained result is outside its validity window.
3. Multi-party applications perform one search per consenting party, never one search covering several people.

### Sufficiency, not completeness

The join is a rule, not a wait-for-all. Three outcomes: `Sufficient` proceeds; `Recoverable` retries or substitutes; `Insufficient` refers with the missing data named. Without this, platform availability becomes the product of every provider's availability, and a bureau outage stops lending entirely.

Test it against a genuinely unavailable provider. Mocked timeouts do not reproduce partial responses, slow degradation or connection-pool exhaustion, which is where this design actually fails.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Provider timeout | Marked `Unavailable`; sufficiency rule decides |
| Provider error | Fallback provider if configured, else `Unavailable` |
| Circuit open | Call skipped without attempt; skip recorded |
| Thin file or no hit | Treated as a valid result, not a failure; decisioned per policy |
| Screening unavailable | No bypass under any circumstance; the application holds |
| Ambiguous timeout on hard search | No blind retry; refer, per the discipline above |
| Malformed response | Rejected at the adapter, logged as a defect, treated as `Unavailable` |

The screening row is the one exception to graceful degradation in this entire document. Everything else can proceed on partial data; a sanctions check cannot be skipped because a provider is slow.

## 7. Flow 4 — Decision execution

**Trigger** Sufficiency passed. **Traces to** FR-DEC-001, US-DEC-001. No external system is called in this flow; it matters to the integration map because of what crosses the orchestration-to-decision boundary and what comes back.

```mermaid
sequenceDiagram
  participant O as Orchestration
  participant D as Decision service
  participant R as Rule store
  O->>O: Assemble canonical input set and snapshot it
  O->>D: POST /decisions (application, parties, acquired data, product params, snapshot ref)
  D->>R: Resolve active rule set version at this timestamp
  R-->>D: Rule set version and model version
  D->>D: Evaluate eligibility, fraud, affordability, risk grade, credit, pricing, conditions
  D-->>O: Outcome, reason codes, score, band, conditions, pricing, referral reason, versions
  O->>O: Persist immutable Decision, point application at it
```

### What crosses the boundary

**Into the decision service:** the canonical application and party data, the normalised acquired data, product parameters, and a reference to the input snapshot. Not the raw provider payloads — those stay in orchestration.

**Out:** outcome, all reason codes, score and band, applicable conditions, indicative pricing, referral reason where applicable, plus the rule set version and model version that produced it.

The version fields are the part that gets dropped and must not be. A decision record without the rule version cannot be reconstructed, and BR-CTL-002 then fails. The versions are returned by the decision service rather than looked up by orchestration, because only the decision service knows which version it actually evaluated.

### Stateless service, stateful record

The decision service holds no application state. It is given everything it needs and returns a result. Orchestration persists the decision and holds the pointer.

This matters for re-decisioning: when a material attribute changes, orchestration assembles a fresh input set and invokes the service again, producing a new immutable decision. Nothing amends the prior one. The integration implication is that the decision endpoint must be safe to call repeatedly with different inputs for the same application, and must not assume it is being called once.

### Input snapshot

The snapshot reference is what makes reconstruction possible. At decision time, orchestration freezes the exact input set — party data as it stood, bureau payloads as retrieved, product parameters as configured — and stores it under a reference carried on the decision record.

Reconstruction later re-reads the snapshot, not the live data. A reconstruction that re-reads the customer master or re-calls the bureau produces today's data and a different outcome, and is the design error that makes this control look implemented when it is not.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Decision service unavailable | Application holds and retries per policy; no outcome assumed or defaulted |
| Rule evaluation error | Refer with a technical reason code; raise a defect alert; never approve or decline |
| Rule set version unresolvable at timestamp | Hard failure; the call does not proceed with an assumed version |
| Response missing version fields | Rejected at the adapter as malformed; the decision is not persisted |
| Timeout with ambiguous outcome | Query by idempotency key before any retry; never produce two decisions for one invocation |

The first row deserves emphasis. A decision service that fails open to approve under load is a real failure mode that has caused real harm. State it in the design, build the negative test, and keep the test.

## 8. Flow 5 — Booking, payment, and reconciliation

**Trigger** Disbursement authorised. **Traces to** FR-DSB-001 to 006. Everything in this section is provisional pending A-03 and SPIKE-01.

```mermaid
sequenceDiagram
  participant O as Orchestration
  participant C as Core banking
  participant Y as Payments
  participant M as Customer master
  O->>O: Evaluate pre-disbursement gate
  O->>O: Check release authority, segregated from credit approval
  O->>C: Book loan (idempotency key, parties, terms, schedule, fees, origination ref)
  alt Booked
    C-->>O: Core account id
    O->>O: Reconcile booked terms against approved terms
    O->>Y: Execute payment (idempotency key, amount, destination)
    Y-->>O: Payment confirmation or rejection
    O->>C: Establish repayment schedule and collection instruction
    O->>M: Register the new facility against the party
  else Rejected
    C-->>O: Rejection with reason
    O->>O: Resolution queue; no funds released
  else Timeout, outcome unknown
    O->>C: Query by idempotency key
    C-->>O: Booked or not booked
    O->>O: Complete or compensate; never blind retry
  end
```

### Why the timeout branch is drawn

A booking request that times out may or may not have succeeded. Retrying blindly risks a duplicate loan; not retrying risks an unbooked approval. The only safe resolution is to ask the core banking platform what happened, keyed on something the caller controls.

Whether that is possible is SPIKE-01's question. If the platform offers no idempotency key and no query-by-reference, the design changes materially: booking becomes reconciliation-first, with a sweep that detects and repairs divergence rather than a synchronous call that can be trusted. That is a larger and slower design, and it is why EP-07 should not be sized before the spike reports.

### Real-time versus batch

|  | Real-time API | Batch file |
| --- | --- | --- |
| Applicant experience | Funds same session | Next cut-off, typically next day |
| Failure detection | Immediate | At the next reconciliation |
| Reconciliation | Per booking | Per batch |
| Missed cut-off | Not applicable | Must be modelled explicitly; cases carry to the next window |
| Design impact | Flow as drawn | Flow 6 changes: the portal cannot show completion synchronously |

Assumption A-03 asserts a real-time API exists. It is unconfirmed. If it proves false, flows 5 and 6 are both redrawn and the "funds the same day" benefit in the BRD needs revisiting before it is claimed anywhere else.

### The states that must be representable

These occur in production and are handled badly almost everywhere:

| State | Meaning |
| --- | --- |
| Authorised, not booked | Gate passed, booking pending or failed |
| Booked, not funded | Loan exists in core banking, payment failed |
| Funded, not booked | Money left, booking failed — the worst case, requires immediate compensation |
| Booked, unreconciled | Booking succeeded, terms differ from approved |
| Partially booked | Core banking accepted some of the instruction |

If the state model cannot express all five, the design has not accounted for what happens when these interfaces fail — and they do.

### Reconciliation

Field-by-field comparison of the core banking record against the approved terms, on every booking, not as a periodic sweep. A match closes the application. Any difference creates a break record naming the field, the approved value and the booked value, routed to an owned queue.

Automated booking without per-transaction reconciliation replaces a slow manual control with a fast unchecked one. If reconciliation is descoped, straight-through booking should be reconsidered with it rather than shipped alone.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Core banking unavailable | Queue with retry; state reflects pending booking; no funds released |
| Core banking rejects | Reason captured; resolution queue; no funds released |
| Partial booking | Compensating action; result is fully booked or fully reversed, never partial |
| Payment rejected | Explicit booked-not-funded state; applicant and owner notified |
| Reconciliation break | Break record routed to an owned queue, not a report |
| Collection instruction invalid | Application does not close as successful; surfaced to an owner |
| Batch cut-off missed | Case identified and carried forward with the delay visible, never silently held |

## 9. Flow 6 — Status back to the portal

**Trigger** Any state change during or after assessment. **Traces to** BR-INT-009, US-OFR-009. This flow is where "where is my application" contact volume is either eliminated or preserved.

```mermaid
sequenceDiagram
  participant A as Applicant
  participant P as Portal
  participant O as Orchestration
  participant N as Communications
  O->>O: State change occurs
  O->>O: Resolve applicant-facing status and outstanding actions
  alt Applicant in session
    P->>O: GET /applications/{id}/status (poll or subscribe)
    O-->>P: Status, outstanding actions, next step
  else Applicant away
    O->>N: Dispatch notification (template, channel, applicant id)
    N-->>O: Delivery confirmation or failure
    O->>O: Record delivery evidence
  end
  A->>P: Return later
  P->>O: GET /applications/{id}/status
  O-->>P: Current status
```

### Internal state is not applicant-facing status

The application state model has around fifteen states. The applicant should see perhaps five. Orchestration performs the mapping; the portal never does.

| Internal states | Applicant sees |
| --- | --- |
| `Submitted`, `InAssessment` | We are assessing your application |
| `Referred` | We are reviewing your application |
| `Approved`, `Offered` | Your offer is ready |
| `Conditions` | We need a few things from you — with the specific items |
| `Disbursed`, `Booked` | Your loan is complete |

Two reasons the mapping lives server-side. A portal that knows the internal states leaks operational detail — `Referred` tells an applicant they were not auto-approved, which is information the bank has not chosen to disclose. And when the state model changes, as it will, the mapping changes in one place rather than in every channel.

### What must never reach the portal

Screening hits and their adjudication status, in any form, including by inference from a delay or a distinct status. Internal risk scores and bands. Rule names and internal reason codes. Underwriter identities and case notes. Exception records. Fraud signals.

The screening item is the one with legal weight: a status that lets an applicant infer they are under financial crime review is a tipping-off risk. Design it so that a screening hold is indistinguishable, from the outside, from ordinary assessment.

### Push or poll

|  | Poll | Server-sent events or websocket | Webhook to the bank's own notifier |
| --- | --- | --- | --- |
| Fit | Applicant in session, short waits | Applicant watching a decision in progress | Applicant away |
| Cost | Repeated requests, most returning nothing | Connection held open per session | Minimal |
| Recommendation | Default | Only if real-time decisioning is shown live | For all out-of-session notification |

Start with polling plus notifications. Live streaming is worth it only if the applicant watches an automated decision happen, and that depends on the end-to-end latency budget in section 13 being met.

### Failure behaviour

| Failure | Response |
| --- | --- |
| Status request for an application the session does not own | 404, not 403 — a 403 confirms the application exists |
| Communications provider unavailable | Queue and retry; failure recorded; in-portal status remains accurate |
| Notification delivery fails after retries | Escalate to a colleague; do not let the applicant sit with no contact |
| Status requested during a state transition | Return the last committed state; never a partial or transitional one |

## 10. Field-level mapping

The diagrams are the cheap part. The mappings below are what a developer actually builds against, and where the defects live.

### Portal to canonical

| Portal field | Canonical | Type | Mandatory | Validation | Note |
| --- | --- | --- | --- | --- | --- |
| — | `Application.id` | UUID | Server | Server-minted | Never client-supplied |
| Product selection | `Application.product` | Enum | Yes | Against active product catalogue |  |
| Amount requested | `Application.amount` | Decimal | Yes | Product min and max | Minor units, never float |
| Term | `Application.term` | Integer, months | Yes | Product range |  |
| Purpose | `Application.purpose` | Enum | Yes | Controlled list | Drives rules and disclosures |
| Full name | `Party.name` | Structured | Yes | Per-locale rules | Not a single string |
| Date of birth | `Party.dateOfBirth` | ISO date | Yes | Age bounds | Date, never datetime |
| National identifier | `Party.identifiers[]` | Structured | Per jurisdiction | Format and checksum | Encrypted at rest |
| Current address | `Party.addresses[]` | Structured | Yes | Address lookup where available | With occupancy dates |
| Address history | `Party.addresses[]` | Array | Per product | Covers required years | Bureau needs this |
| Employment status | `Party.employment.status` | Enum | Yes | Controlled list | Drives income treatment |
| Income | `Party.income[]` | Array | Yes | Positive, per type | Gross and net distinguished |
| Existing commitments | `Party.commitments[]` | Array | Declared |  | Reconciled against bureau |
| Consent flags | `Consent[]` | Array | Yes | Wording version resolvable | Timestamp and channel server-side |

### Canonical to bureau

Provider-specific; this is the shape of the mapping, with the real field names coming from each provider's contract.

| Canonical | Bureau request | Note |
| --- | --- | --- |
| `Party.name` | Surname, forename, middle | Decomposition rules differ by provider |
| `Party.dateOfBirth` | DOB | Format per provider |
| `Party.addresses[]` | Current and previous | Providers differ on how many years and how they are keyed |
| `Party.identifiers[]` | National identifier | Where the provider accepts it |
| — | Search type | **Set explicitly, soft or hard. Never defaulted.** |
| — | Purpose code | Per permissible purpose for this search |
| `Application.id` + `Party.id` + search sequence | Client reference | **Composite, not the bare application id** — each party gets its own hard search, so a bare application id collides on a multi-party application and a recovery query returns the wrong party's result. Enables query-by-reference on an ambiguous timeout. |

### Bureau response to canonical

| Bureau response | Canonical | Note |
| --- | --- | --- |
| Score | `BureauResult.score` | Provider and model identified alongside |
| Score band | `BureauResult.band` | Never compared across providers without a mapping |
| Attributes | `BureauResult.attributes{}` | Normalised names; provider names retained in raw |
| Tradelines | `BureauResult.tradelines[]` | Normalised structure |
| Enquiry history | `BureauResult.enquiries[]` | Feeds velocity rules |
| Public records | `BureauResult.publicRecords[]` |  |
| Dispute or freeze flags | `BureauResult.flags[]` | Changes handling; do not drop |
| Full payload | `BureauResult.raw` | Retained verbatim |
| — | `BureauResult.retrievedAt` | Server time, drives the validity window |

### Canonical to core banking

| Canonical | Core banking | Note |
| --- | --- | --- |
| `Application.id` | Origination reference | **The lineage field. Confirm the platform can store it.** |
| `BookingInstruction.idempotencyKey` | Client reference | Must survive a retry |
| `Party.id` + party data | Customer record or link | Link to existing where the party is known |
| `Application.product` | Product code | Mapping table, versioned |
| `Decision.approvedAmount` | Principal | Approved, never requested |
| `Decision.rate` | Interest rate | Basis and compounding stated |
| `Application.term` | Term | Units agreed explicitly |
| `Decision.pricing.fees[]` | Fees | Financed or upfront distinguished |
| `Offer.schedule` | Repayment schedule | Or derived in core; decide which, and only one |
| `Decision.conditions[]` | — | Usually not carried; confirm whether core needs them |
| Exception flag | Custom field or linked store | **Required for US-EXC-003 portfolio analysis** |

### Three mappings that cause the most defects

**Money.** Minor units as integers, with the currency explicit, end to end. A float anywhere in this chain produces rounding differences that surface as reconciliation breaks months later.

**Dates.** ISO dates for dates, ISO datetimes with offset for instants. Date of birth is a date. A booking timestamp is an instant. Mixing them produces off-by-one-day defects that only appear for applicants in certain time zones.

**Names and addresses.** Every provider decomposes them differently. Normalise once, in the adapter, and never let a provider's decomposition reach the canonical model — otherwise swapping providers rewrites the data model.

## 11. Error, timeout, retry, and idempotency

| Interface | Timeout | Retry | Idempotent | On exhaustion |
| --- | --- | --- | --- | --- |
| Portal → Orchestration, create | \[TBC\] | Client retries with the same key | Yes, by key | Error to applicant, no partial record |
| Portal → Orchestration, update | \[TBC\] | Client retries | Yes, by version | 409, portal reconciles |
| Orchestration → Customer master | \[TBC\] | 2, backoff | Yes, read | Proceed unlinked, flag |
| Orchestration → Bureau, soft | \[TBC\] | 1 | Yes, read | Eligibility unavailable, continue |
| Orchestration → Bureau, hard | \[TBC\] | **See below** | No, leaves a footprint | Refer with reason |
| Orchestration → Screening | \[TBC\] | 2, backoff | Yes, read | **No bypass**, application holds |
| Orchestration → Identity | \[TBC\] | 1 | Yes, read | Documentary route |
| Orchestration → Fraud | \[TBC\] | 1 | Yes, read | Proceed, flag |
| Orchestration → Decision | \[TBC\] | 2, backoff | Yes, by key | Hold and alert; never assume an outcome |
| Orchestration → Core banking | \[TBC\] | **Query first** | By key, pending SPIKE-01 | Resolution queue, no funds |
| Orchestration → Payments | \[TBC\] | **Query first** | By key | Booked-not-funded state |
| Orchestration → Communications | \[TBC\] | 3, backoff | Yes, by key | Escalate to a colleague |

Every `[TBC]` needs a value from the latency budget in section 13 and a business view on the trade-off. A timeout is not a technical default: it decides how long an applicant waits before the system gives up on a data source, which is a product decision.

### The three interfaces that must not be blindly retried

**Hard bureau search.** A retry creates a second footprint. On an unambiguous failure — connection refused, HTTP 503 before the request was processed — retry is safe. On an ambiguous timeout, where the request may have reached the bureau, query by client reference if the provider supports it; if not, do not retry, and refer the case. This costs a referral occasionally. A duplicate footprint costs a complaint and a correction with the bureau.

**Core banking booking.** A retry risks a duplicate loan. Query by idempotency key, then complete or compensate. If SPIKE-01 finds no idempotency and no query mechanism, the design moves to reconciliation-first and this row changes.

**Payment execution.** A retry risks a duplicate disbursement. Same discipline, and the consequence of getting it wrong is money out of the door twice.

### Idempotency key design

Keys are minted by the caller, deterministic for the logical operation, and carried on every state-changing call: application creation, booking, payment, notification. A key derived from the application id plus the operation type plus an attempt-independent discriminator. Not a random value regenerated per attempt — that defeats the purpose and is the most common implementation error.

The receiving system must honour the key for at least the retry window. Confirm this per provider rather than assuming it, and record the answer in the interface inventory.

### Canonical error taxonomy

Adapters map every provider error into one of these, so that orchestration logic does not branch on provider-specific codes:

| Class | Meaning | Default handling |
| --- | --- | --- |
| `Unavailable` | No response | Sufficiency rule |
| `Timeout` | No response in budget | Sufficiency rule; retry policy per interface |
| `Rejected` | Understood and refused | Business handling per interface |
| `Malformed` | Response unparseable | Defect alert; treat as Unavailable |
| `Unauthorised` | Credential or permission failure | Alert immediately; this is an operational incident |
| `RateLimited` | Provider throttling | Back off; never retry into a rate limit |
| `NotFound` | No data for the subject | A valid business result, not an error |

The last row is worth stating. A thin credit file is not a failure, and treating it as one produces referrals for applicants who are simply young or new to the country.

## 12. Security, PII, and data protection

### Data classification across the flows

| Data | Class | At rest | In transit | In logs |
| --- | --- | --- | --- | --- |
| National identifier | Highly sensitive | Encrypted, field level | TLS | Never, not even masked |
| Date of birth, address | Sensitive | Encrypted | TLS | Masked |
| Bureau payload | Highly sensitive | Encrypted | Mutual TLS | Never in body form |
| Bureau score | Sensitive | Encrypted | TLS | Reference only |
| Screening match detail | Restricted | Encrypted | Mutual TLS | Never |
| Decision outcome and reason codes | Internal | Standard | TLS | Yes |
| Bank account details | Highly sensitive | Encrypted, field level | TLS | Masked |
| Documents | Sensitive | Encrypted at rest | TLS | Reference only |

### Logging — where PII leaks

The most common PII breach in an integration layer is not an attack. It is a developer logging a full request body to debug a mapping, and that log flowing to a monitoring platform with wider access than the application.

Four rules, enforced in code review rather than policy:

1. No full request or response bodies in application logs, ever. Correlation ids and a canonical error class only.
2. Raw provider payloads go to the encrypted retention store, not to the log pipeline. They are different destinations with different access controls.
3. Structured logging with an explicit allow-list of loggable fields, not a deny-list. A deny-list fails the moment someone adds a field.
4. Log redaction tested as part of the build, with a test that fails if an identifier pattern appears in log output.

### Credentials

Bureau, screening, core banking and payment credentials live in a secrets vault, are fetched at runtime by the orchestration tier, and are rotated on a defined schedule. Never in configuration files, never in environment variables baked into an image, never in the repository — including in a test fixture, which is where they most often end up.

Each provider gets a distinct credential per environment. Shared credentials across environments mean a test run can touch production data, and it eventually will.

### Permissible purpose

Every bureau call carries a purpose code, and the purpose must match what the applicant consented to. The check is a gate in orchestration before the adapter is invoked, with the consent record referenced in the audit entry for that call.

This matters because the soft search in flow 2 and the hard search in flow 3 have different purposes and different consents. Reusing the eligibility consent to authorise a full application search is a breach, and it is an easy one to introduce when someone refactors the two flows to share code.

### Tipping-off

Screening adjudication state must not be inferable from anything the applicant can observe: not the status text, not a distinctive delay, not an error code, not the set of fields returned. Section 9 covers the status mapping. Worth adding as an explicit test case, because the leak usually arrives through a well-intentioned status refinement months after launch.

### Retention across the boundary

| Data | Held where | Retention |
| --- | --- | --- |
| Application and parties | Orchestration | \[TBC\] |
| Bureau raw payloads | Orchestration, encrypted | \[TBC\], typically shorter than the application |
| Screening results and adjudications | Orchestration | \[TBC\], usually set by financial crime rules |
| Decision records and snapshots | Decision store | \[TBC\], the longest, driven by reconstruction obligations |
| Portal session data | Portal tier | Session only; nothing durable |

Declined and abandoned applications follow the same rules as booked ones. They are routinely forgotten, and they contain exactly the same personal data.

## 13. Latency, volume, and throughput

### The budget that matters

The end-to-end automated decision target (NFR-03) decomposes across these hops. Until the target figure is set, the per-hop budgets below are a structure rather than numbers — but the structure is the useful part, because it shows where the time actually goes.

| Hop | Budget | Note |
| --- | --- | --- |
| Portal → Orchestration, submit | \[TBC\] | Validation and persistence only |
| Consent and eligibility gate | \[TBC\] | Internal, should be negligible |
| Parallel acquisition | \[TBC\] | **The dominant term.** Equals the slowest provider, not their sum |
| Normalisation and sufficiency | \[TBC\] | Internal |
| Decision execution | \[TBC\] | Rule and model evaluation |
| Persist and respond | \[TBC\] |  |
| **End to end** | **\[TBC\]** | NFR-03 |

The third row is where the architecture earns its keep. Sequentially, four providers at two seconds each consume eight seconds; concurrently, roughly two. If the budget is being blown, the question is almost always whether acquisition is genuinely parallel, not whether the code is fast.

### Volume inputs needed

Every figure comes from the discovery volumetrics, which have not been produced. Each one drives a sizing or contractual decision:

| Measure | Drives |
| --- | --- |
| Applications per month, per product and channel | Baseline capacity |
| Peak hour and peak day | Infrastructure sizing, provider concurrency limits |
| Eligibility checks per application | **Bureau cost.** Usually several times application volume |
| Hard searches per application | Bureau cost; should be close to 1.0 per party |
| Parties per application | Multiplies every per-party call |
| Re-decisions per application | Decision service load |
| Documents per application and average size | Storage and bandwidth |
| Status requests per application | Portal and orchestration read load |
| Bookings per day and their distribution | Core banking load, batch window sizing |

### Contractual limits to confirm before build

This is the item most likely to surface late and badly. For each provider: contracted calls per month, rate limit per second, concurrency limit, per-call cost, overage treatment, and whether soft and hard searches price differently.

Parallel acquisition changes the concurrency profile even when it does not change the total call count — four simultaneous calls per application instead of four sequential ones. A provider with a concurrency cap that was never hit under the sequential design will be hit under this one. Confirm the caps with Procurement before the first load test, not after.

### Load testing

Test at peak, with realistic provider latency including the tail, and with one provider degraded rather than cleanly down. Clean failure is the easy case; slow degradation is what exhausts connection pools and takes the platform down with the provider. A load test where all providers respond in 200ms proves very little.

### Monitoring from day one

Per interface: call volume, latency distribution including P99, error rate by canonical class, timeout rate, circuit breaker state, retry count, and cost where the call is charged. Plus the two composite measures that tell you whether the design is working: proportion of applications decided on partial data, and end-to-end decision latency against the budget.

## 14. Environments, test data, and the Postman collection

### Environment matrix

Every cell is a dependency with a lead time, and most of them are discovered late.

| Interface | Dev | Test | UAT | Pre-prod | Lead time |
| --- | --- | --- | --- | --- | --- |
| Credit bureau | Mock | Provider sandbox | **Provider test account with real responses** | Sandbox | Weeks |
| Screening | Mock | Sandbox | Sandbox with seeded match data | Sandbox | Weeks |
| Identity | Mock | Sandbox | Sandbox | Sandbox | \[TBC\] |
| Fraud | Mock | Sandbox | Sandbox | Sandbox | \[TBC\] |
| Core banking | Mock | **Instance with failure injection** | Instance with production-like data | Instance | **Longest; confirm now** |
| Payments | Mock | Sandbox | Sandbox | Sandbox | \[TBC\] |
| Customer master | Mock | Masked copy | Masked copy | Masked copy | \[TBC\] |

The UAT bureau row is bolded because US-CAP-003's soft-search acceptance criterion cannot be met against a mock. Proving that no footprint was created requires a real test account and an inspection of the resulting file.

The core banking test row is bolded because US-DSB-004 requires testing timeout, rejection and partial failure. An environment that only succeeds cannot test any of the behaviour that matters, and provisioning one that can fail on demand is usually a negotiation rather than a request.

### Test data

Production-like, masked, and covering the cases that break things rather than only the happy path:

| Case | Needed for |
| --- | --- |
| Thin file, no bureau history | Sufficiency and referral paths |
| Multiple identity matches | Deduplication thresholds |
| Known sanctions match | Screening adjudication |
| Known false positive | Suppression and review expiry |
| Self-employed, variable income | Affordability treatment |
| Multi-party with one failing | Party-level gating |
| Existing customer with stale master data | Pre-fill and amendment path |
| Applicant whose status changes mid-application | Pre-disbursement re-screening |

Masking must preserve referential integrity and the data's statistical shape. A masked set where every applicant has an identical credit profile tests the plumbing and none of the decisioning.

### Postman collection

This was a deliverable from the future-state design phase and has not been produced. It should be, and this is the right moment:

- One collection per interface, with real captured request and response payloads from the sandbox
- Every failure mode captured, not only success: timeout, rejection, malformed response, rate limit, thin file
- Environment variables for credentials, never literal values in the committed collection
- Committed to the repository alongside the interface inventory, referenced from the FRD

The reason to do this now rather than during build: published interface specifications in banking are frequently out of date, and the actual payload is not. Capturing them during design means the field mappings in section 10 are verified against reality rather than against a PDF.

### Contract testing

Worth setting up for every external interface. A scheduled run against each provider's sandbox that validates the response still matches the expected contract catches provider-side changes before they reach production. Providers do change response shapes, often with notice that reaches an inbox nobody reads.

## 15. Open decisions and what blocks completion

### Blocking

| Ref | Question | Owner | Blocks | Status |
| --- | --- | --- | --- | --- |
| DEC-03 | Platform position: package, custom, hybrid | Enterprise Architect | The integration pattern throughout | Escalated since Oct 1 |
| A-03 | Does core banking expose a real-time booking API? | Enterprise Architect | Flows 5 and 6; the same-day funds benefit | Unconfirmed |
| SPIKE-01 | Core banking idempotency and failure behaviour | Architecture | Section 11 core banking rows; EP-07 sizing | Not run |
| INT-DEC-01 | Can core banking store the origination reference? | Core banking lead | End-to-end lineage and post-booking analysis | Not raised |
| INT-DEC-02 | Can core banking carry the exception flag? | Core banking lead | US-EXC-003 portfolio analysis | Not raised |
| INT-DEC-03 | Does the bureau support query-by-reference after an ambiguous timeout? | Procurement, bureau | The hard-search retry discipline | Not raised |

The last three are new and come out of this mapping exercise. They are small questions with large consequences, and all three are answerable in a week by asking the right person. INT-DEC-01 in particular: without a foreign reference on the booked loan, nothing downstream can be tied back to its origination, and every workaround for that is poor.

### Needed, not blocking

| Item | Owner | Needed for |
| --- | --- | --- |
| Latency budget figures | Product, Architecture | Section 13; timeout values in section 11 |
| Volumetrics | Discovery | Capacity, provider contracts |
| Data validity windows | Credit policy | Section 3; re-pull frequency and cost |
| Retention periods | Privacy, Compliance | Section 12 |
| Provider contractual limits | Procurement | Concurrency design, cost |
| Jurisdiction (DEC-01) | Compliance | Permissible purpose codes, consent wording |

### Risks specific to this integration estate

| Risk | Impact | Mitigation |
| --- | --- | --- |
| A direct portal-to-external path is built for expedience | Security and compliance failure | Section 2's code review rule; architecture sign-off on every new endpoint |
| Provider response shapes reach the canonical model | Provider swap becomes a data model change | Normalise at the adapter; contract tests |
| Parallel acquisition breaches provider concurrency caps | Throttling in production, degraded decisions | Confirm caps before load testing |
| Blind retry on hard search or booking | Duplicate footprint or duplicate loan | Query-first discipline; SPIKE-01 |
| Core banking proves batch-only | Same-day funds benefit withdrawn late | Resolve A-03 now |
| PII reaches application logs | Data breach | Allow-list logging, redaction tested in the build |
| Decision records missing rule version | BR-CTL-002 fails; decisions unexplainable | Adapter rejects responses without version fields |

### What is solid in this document regardless of the open items

The trust boundaries, the canonical model, the identifier strategy, flows 1 to 4 and 6, the field mappings for portal and bureau, and the security section do not depend on any outstanding decision. They can go to architecture review now.

Section 8, the core banking rows of section 11, and the core banking mapping in section 10 are provisional. Mark them as such if this document circulates, and do not let the sequence diagram in section 8 be read as an agreed design before SPIKE-01 reports.

## 16. Contingent design — INT-DEC-01, 02 and 03

> **Status: contingent. Not confirmed with any platform or provider.**
>
> This section specifies what to build **if** the three open questions in section 15 are answered yes. None of them has been answered. The capabilities described here have not been validated against the bank's core banking platform or any bureau contract. Section 15 remains the authoritative status: INT-DEC-01, 02 and 03 are open.
>
> This framing travels with the section. If it is extracted into a slide, a ticket or a vendor conversation, the framing goes with it.

### Why specify a design for unanswered questions

Two reasons it is worth doing now. It makes the questions concrete — "can you store a 36-character external reference against a loan account and expose it to search" gets a faster and more reliable answer than "can you store an origination reference". And if the answers come back yes, the design is ready rather than starting from nothing.

The risk is that contingent design gets read as settled design. Hence the banner.

### 16.1 INT-DEC-01 — Origination reference

**Contingent on:** core banking accepting and persisting an externally supplied reference against a loan account, and exposing it to search or extract.

| Canonical | Core banking | Type | Requirement |
| --- | --- | --- | --- |
| `Application.id` | `origination_reference` | UUID as string | Mandatory on every origination-created loan |
| `BookingInstruction.idempotencyKey` | Booking idempotency key | String | Mandatory |
| — | `core_account_id` | String | Returned by core banking |

**Controls, stated as orchestration-side where they belong:**

- Orchestration never constructs a booking instruction without the reference, and rejects its own payload if one is absent. Vendor-side mandatory-field enforcement is a bonus to confirm, not a design assumption — most core banking platforms do not permit custom conditional validation, so a control that depends on it is a control that may not exist.
- The reference is immutable after booking. Correction only through an audited process.
- Reconciliation queries by reference, never by name-and-amount matching.
- Both identifiers are held in orchestration, so the association survives even if core banking cannot expose the reference to search.

That last point is the fallback if the answer is partial: if core banking can store the reference but not search on it, orchestration's own mapping still supports reconciliation, and only ad-hoc core-side queries are lost.

### 16.2 INT-DEC-02 — Exception flag

**Contingent on:** core banking supporting an account-level custom field.

**This differs from the submitted design, and the difference matters.** A single Boolean plus one `exception_reason_code` on the loan cannot represent an application approved under more than one exception — and US-EXC-001 explicitly permits several exceptions per application, each independently routed and decided. US-EXC-003's acceptance criterion is arrears comparison **by exception type**. With one code per loan, a loan carrying both a term-limit and an LTV exception is recorded as one or the other, and the portfolio analysis is wrong in a way nobody detects.

So the flag is a filter, not the record:

| Where | Holds | Purpose |
| --- | --- | --- |
| Core banking | `origination_exception_flag`, Boolean | A cheap filter for core-side reporting and extracts |
| Orchestration | `ExceptionRecord[]` keyed by `application_id` and `core_account_id` | **The authoritative record.** One row per exception: type, quantum, reason, requester, approver, approval reference, outcome, rationale |

By-type portfolio analysis joins orchestration's exception rows to performance data on `core_account_id`. The core banking Boolean answers "is this an exception loan" and nothing more, which is all a single Boolean can honestly answer.

**Controls:**

- Orchestration sets the flag explicitly on every booking, true or false, never by omission.
- Where true, orchestration verifies at least one approved exception record exists before constructing the instruction. Enforcement is orchestration-side.
- The flag and the exception rows are both auditable, with who changed what and when.
- `core_account_id` is written back onto the exception rows at booking, so the join survives.

### 16.3 INT-DEC-03 — Bureau query-by-reference

**Contingent on:** the bureau supporting lookup of a submitted hard search by a caller-supplied reference, with a stated consistency window.

**Reference construction.** Composite: application id plus party id plus search sequence. Not the bare application id — each consenting party gets their own hard search, and a bare application id collides on a multi-party application, returning the wrong party's result on recovery. The reference is minted and persisted **before** the call, and is stable across retries; it is never regenerated because the original timed out.

**Recovery on an ambiguous timeout:**

| Query result | Behaviour |
| --- | --- |
| `COMPLETED` | Retrieve the existing result, persist raw payload and retrieval timestamp, continue. No second search. |
| `PROCESSING` | Poll the existing request with bounded retries and backoff. No second search. |
| `NOT_FOUND` | Authoritative only after the provider's stated consistency window. Retry only where the contract guarantees same-reference safety; otherwise refer. |
| `UNKNOWN`, or the query itself times out | No blind retry. Refer for resolution, record the unresolved status. |

These four rows are sound and improve on section 11 — requiring the consistency window before treating `NOT_FOUND` as authoritative, and refusing to retry on an inconclusive query, are the right calls. The endpoint names and status values are illustrative until a provider contract is read.

**Outcome either way:** one hard search per party per application, or an application referred for human resolution. Never a second footprint.

### 16.4 What to ask, and of whom

| Question | Ask | Answer needed |
| --- | --- | --- |
| Can a 36-character external reference be stored against a loan and exposed to search or extract? | Core banking lead | Yes, store-only, or no |
| Can an account-level custom Boolean be added, and does it survive upgrades? | Core banking lead | Yes or no, plus upgrade impact |
| Does the bureau support lookup of a submitted search by client reference, and what is the consistency window? | Bureau relationship owner | Yes with window, or no |
| Does the bureau charge for a reference lookup? | Procurement | Cost per lookup |

All four are answerable in a week. Until they are, section 15 stands and this section stays contingent.
