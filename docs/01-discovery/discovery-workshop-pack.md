# Discovery Workshop Pack — As-Is Loan Origination, Credit Assessment & Approval

Sep 18, 2026 · Owner: @Addie · Programme: Core Banking Loan Origination & Approval System Modernization (BRD + UAT)

## 0. Read this first

This pack is the operating manual for as-is discovery. It is not the BRD, and it is not the as-is process map. Those are outputs of executing this pack, not substitutes for it.

### Three things in the task framing that are wrong or risky

**1. Treating stakeholder testimony as the primary evidence source.** It is the weakest one. People describe the SOP they were trained on, plus the parts of reality they will admit in front of their manager. In lending the gap is severe: underwriters keep private spreadsheets, relationship managers pre-screen deals verbally before anything is keyed, credit ops runs a chat channel to expedite stuck files, and most branches have a local variation nobody wrote down. Workshops are for resolving disagreement and capturing intent. Facts come from system data, sampled loan files, and observation. Walk into every session already knowing half the answers, and use the room to find out why the data disagrees with the process owner.

**2. The tool stack has no process mining, so the as-is maps will be opinion-shaped unless you compensate.** Jira, Confluence, Lucidchart, Excel, Postman, Google Slides, GitHub. Nothing there reads the incumbent LOS audit tables and reconstructs actual path frequencies. You must extract event data manually and build variant analysis in Excel. Section 3 covers how. Skipping it is the highest-leverage failure available to you in this phase.

**3. "Document current workflows" as the whole objective is a trap.** A modernization that faithfully documents and reimplements today's process is an expensive lateral move. Current-state documentation exists to establish the regulatory and control obligations that must survive, quantify the cost of today's dysfunction so the business case holds, and give UAT a regression baseline. It does not define the target. Separate those concerns in every artifact, or the BRD will canonize workarounds that only exist because the legacy system could not dedupe properly.

### The one metric that proves discovery worked

At phase exit you must be able to state, with evidence, the decision path distribution: the share of applications auto-approved, auto-declined, referred to manual underwriting, approved with policy exception, abandoned by the applicant, and withdrawn — split by product and channel, with median and 90th-percentile turnaround for each. If you cannot produce that table, you ran meetings, not discovery.

## 1. Scope of discovery

The discovery boundary runs from first customer contact to core banking booking and first repayment setup. Servicing, collections, and recovery are out of scope but their inbound dependencies are not.

```mermaid
flowchart LR
  A[Lead /<br/>Inquiry] --> B[Application<br/>intake]
  B --> C[KYC, AML<br/>and dedupe]
  C --> D[Credit<br/>assessment]
  D --> E[Decision and<br/>authority]
  E --> F[Offer and<br/>acceptance]
  F --> G[Docs and<br/>security]
  G --> H[Disbursement<br/>and booking]
```

Each stage above is one workshop or part of one. Stages C through E are where the value and the risk concentrate, and where the legacy system is most likely to be hiding undocumented behaviour.

### Scope confirmation table

Every cell marked TBC is a question for the programme sponsor before workshop one, not a thing to discover in the room.

| Dimension | In scope | Out of scope | Confirm with |
| --- | --- | --- | --- |
| Products | Confirm the list: unsecured personal, secured personal, mortgage, auto, SME term, SME overdraft, credit card | Trade finance, syndicated, treasury | Product heads |
| Channels | Branch, digital self-serve, mobile, broker or DSA portal, call centre, partner or embedded | Any channel with under 2% of volume, documented by exception only | Distribution head |
| Segments | Retail, small business, and the boundary rule between them | Corporate, institutional | Credit policy |
| Geography and entity | TBC — legal entities and jurisdictions covered |  | Programme sponsor |
| Process span | Lead to booked and first disbursement | Servicing, restructuring, collections, recovery | Sponsor |
| Systems | LOS, CRM, bureau interfaces, decision engine, document management, core banking, payments, AML screening | Data warehouse, regulatory reporting engines (interfaces only) | Enterprise architecture |
| Time basis | Current live process as of the discovery window, plus any change scheduled to go live before cutover | Historic processes retired more than 12 months ago | Change management |

### The boundary questions that cause the most damage when left vague

1. Is broker or intermediary origination in scope? It has a different intake, a different fraud profile, and its own commission and clawback logic. Half the programmes that say yes later discover they scoped only the retail path.
2. Are pre-approved and pre-qualified offers in scope? These bypass large parts of assessment and have their own regulatory notice obligations.
3. Is top-up, refinance, or restructure origination in scope? These reuse origination rails with different rules and are routinely forgotten until UAT.
4. Does scope include the joint applicant, guarantor, and co-borrower paths? Data modelling collapses if you assume one applicant per application.
5. Which decision rules are considered credit policy (business-owned, changeable without release) and which are hard-coded? This single distinction shapes the entire target architecture.

## 2. Stakeholder map and RACI

The people who know how the process actually runs are rarely the people your sponsor nominates. Sponsors nominate process owners. Process owners describe the design. Get the operators in the room too, and get them separately from their managers at least once.

| Stakeholder | Role in discovery | Workshops | RACI on as-is sign-off |
| --- | --- | --- | --- |
| Programme sponsor | Scope, escalation, funding of stakeholder time | Kick-off, playback | A |
| Head of Credit / CRO delegate | Credit policy intent, risk appetite, authority matrix | 3, 4, 6 | A |
| Credit policy manager | Written policy, deviation rules, scorecard ownership | 3, 4 | R |
| Chief Underwriter / senior underwriters | Real decisioning behaviour, referral reasons | 3, 4 | R |
| Underwriters (junior and senior, 2 to 3 each) | Actual queue behaviour, workarounds, tooling gaps | 3, 4 | C |
| Loan operations / credit admin manager | Document checks, disbursement conditions, booking | 5 | R |
| Loan ops processors (2 to 3) | Rework causes, manual touchpoints | 2, 5 | C |
| Branch / relationship managers (2 to 3) | Intake reality, pre-screening, customer friction | 1 | C |
| Broker or DSA channel manager | Intermediary intake, commission, quality control | 1 | C |
| Digital / product owner | Online journey, drop-off, application state model | 1 | R |
| Contact centre lead | Assisted journeys, status chasing volume | 1, 11 | C |
| Compliance officer | Regulatory obligations, disclosures, notice timing | 6 | A on controls |
| AML / financial crime lead | Screening, dedupe, SAR triggers, thresholds | 2, 6 | R |
| Fraud lead | Fraud rules, device and identity checks, referral loops | 2, 3 | R |
| Legal | Documentation, security, enforceability, consent | 5, 6 | C |
| Model risk / validation | Scorecard governance, model inventory, monitoring | 3, 6 | C |
| Data privacy officer | Consent, retention, purpose limitation, cross-border | 2, 6 | C |
| Internal audit | Known findings, control failures, open issues | 6 | I |
| Finance / pricing | Fees, rates, risk-based pricing, revenue recognition | 3, 5 | C |
| Collections / early-stage arrears | What origination decisions produce bad outcomes | Interview only | I |
| Enterprise architect | System landscape, integration inventory | 11 | R |
| LOS / core banking tech lead | Current system behaviour, interfaces, batch windows | 7 to 11 | R |
| Data lead / MI | Event data extraction, volumetrics | Pre-work, 11 | R |
| Vendor support (incumbent LOS) | Undocumented configuration, batch dependencies | Interview only | I |

### Four stakeholders that get missed and cost you later

- **Collections and early arrears.** They know which origination decisions produce defaults and which documentation gaps make loans unenforceable. Nobody invites them to origination discovery. Interview them for 60 minutes; it will reshape your credit assessment requirements.
- **Internal audit.** Their last three reports on lending will hand you the real control gaps for free, without any stakeholder needing to admit anything.
- **The person who maintains the shadow spreadsheet.** Every credit operation has one. Ask in every session: what do you track outside the system, and why. The answer is a requirement.
- **The incumbent vendor's support engineer.** For undocumented behaviour in the legacy LOS, they are frequently the only source of truth.

### Access risk

Underwriter and credit ops time is the binding constraint, not calendar. Get the sponsor to commit named people and hours in writing before the first workshop. If you cannot secure a senior underwriter for at least eight hours across the phase, escalate immediately and record it as a risk with a named owner — do not quietly absorb it and produce a weaker as-is.

## 3. Pre-workshop evidence pack

Do this before booking a single room. It takes roughly two weeks and it is the difference between a credible as-is and a collection of opinions. Every workshop agenda in this pack assumes you arrive holding this evidence.

### 3.1 Document harvest

Request these in one consolidated ask, with a deadline, routed through the sponsor:

- Credit policy manual, current version plus the change log for 24 months
- Product programme guides for every in-scope product
- Delegated lending authority matrix, including temporary and acting delegations
- Standard operating procedures for intake, verification, underwriting, disbursement
- Document checklists by product, segment, and applicant type
- Scorecard documentation, model validation reports, and monitoring packs
- Business rules configuration export from the decision engine, if one exists
- Existing process maps, however stale — the staleness itself is a finding
- Interface specifications for bureau, AML screening, core banking, payments
- Last three internal audit reports touching lending, plus open issue log
- Regulator correspondence and any remediation plans relating to origination
- Complaints data coded to origination causes, 12 months
- SLA definitions and current performance reporting
- Fee schedule and pricing grids
- Training material for new underwriters (often more honest than the SOP)

### 3.2 System event extraction — the critical step

Ask the LOS owner for an event-level extract covering 12 months of applications. Minimum fields:

| Field | Why it matters |
| --- | --- |
| Application ID | Case key for path reconstruction |
| Product, sub-product, channel, branch or broker ID | Segmentation for variant analysis |
| Event or status code, with description | The raw material of the actual process |
| Event timestamp | Turnaround, queueing, and rework measurement |
| Actor ID and role, system versus human | Distinguishes automation from manual touch |
| Queue or work basket | Reveals routing that no map shows |
| Decision outcome and reason code | Decline and referral driver analysis |
| Exception or deviation flag and type | The single most informative field in the set |
| Applied amount, approved amount, rate, tenor | Detects counter-offer behaviour |
| Bureau score, internal score, decision band | Links assessment to outcome |
| Final status and status date | Completion, withdrawal, abandonment |

### 3.3 The four analyses to run in Excel

1. **Variant analysis.** Concatenate each application's ordered event sequence into a single path string. Pivot on frequency. You will typically find the top 5 variants cover 60 to 75% of volume and the long tail runs to hundreds of unique paths. Bring the top 10 variants and the three weirdest ones to the workshops and ask people to explain them.
2. **Touchpoint and rework analysis.** Count human events per application, count status regressions (any move backwards in the intended sequence), and count document re-requests. Rework rate by stage is your strongest business-case input.
3. **Turnaround decomposition.** Split elapsed time into working time versus waiting time per stage. Almost always, 80% or more of total elapsed time is queue wait, not work. If leadership believes underwriters are slow, this is the chart that corrects them.
4. **Decision path distribution.** The exit metric from section 0. Build it now as a baseline, refine it through the workshops.

### 3.4 Loan file sampling

Pull 30 to 50 completed files stratified across product, channel, and outcome, deliberately oversampling exceptions, declines, and long-turnaround cases. Read them end to end against the SOP. Record every divergence. This is the highest-yield hour-for-hour activity in discovery and it requires no stakeholder calendar time.

### 3.5 Observation sessions

Book two hours sitting beside an underwriter and two beside a loan ops processor, before workshop three. Say nothing except "what are you doing now and why." You will see the private spreadsheets, the second monitor with the legacy green screen, the sticky note with the override code, and the chat message to a colleague asking whether a policy applies. None of that appears in a workshop.

### 3.6 Hypothesis register

Write down, before the workshops, the 15 to 25 things you believe about the current process and the evidence behind each, with a confidence rating. Workshops then have a job: confirm, refute, or refine specific claims. A workshop without a hypothesis register turns into a tour of opinions and produces a map that is 40% wrong in ways nobody can detect until UAT.

## 4. Workshop program design

Seven working sessions plus a kick-off and two playbacks. Run two per week over four weeks, never more — you need the days between to draft, and stakeholders need them to answer follow-ups.

| # | Session | Duration | Core attendees | Primary output |
| --- | --- | --- | --- | --- |
| 0 | Kick-off and scope confirmation | 90 min | Sponsor, all leads | Signed scope boundary, named participants |
| 1 | Intake, channels, application capture | 3 hr | Distribution, digital, branch, broker, contact centre | L2 intake map, channel variance matrix, data capture inventory |
| 2 | KYC, AML, dedupe, documents | 3 hr | AML, fraud, loan ops, privacy | Verification rule set, document matrix, screening flow |
| 3 | Credit assessment | 4 hr, split into 2 | Credit policy, underwriters, model risk, fraud | Business rules catalog draft, scorecard interface, income and collateral rules |
| 4 | Underwriting, authority, exceptions | 3 hr | Chief underwriter, credit policy, underwriters | Authority matrix, exception taxonomy, referral and escalation map |
| 5 | Offer, documentation, disbursement | 3 hr | Loan ops, legal, finance, core banking | Fulfilment map, conditions precedent register, booking handoff spec |
| 6 | Controls, regulation, audit, reporting | 2.5 hr | Compliance, audit, legal, privacy | Regulatory obligations register, control inventory |
| 7 | Volumetrics, SLAs, integrations, NFRs | 2.5 hr | Architecture, tech leads, MI, ops | Integration inventory, volumetrics, NFR baseline |
| P1 | Playback: intake through assessment | 2 hr | Workshop 1 to 3 attendees | Validated maps, closed open items |
| P2 | Playback: decision through booking, plus gaps | 2 hr | Workshop 4 to 7 attendees | Validated maps, prioritized gap log |

### Roles in the room

- **Facilitator (you).** Runs the agenda, asks the questions, does not write.
- **Scribe (a second BA).** Captures in a structured template, live. If you have no second BA, record the session with consent and accept that you will lose 30 minutes per hour to transcription. Do not attempt to facilitate and scribe simultaneously; the quality drop is severe and you will not notice it happening.
- **Modeller.** Draws the map live in Lucidchart on the shared screen. Live modelling roughly halves rework because people correct a picture they can see, and will not correct a description they only heard.
- **Decision owner.** One named person per session with authority to settle disputes on the spot. Without this, every disagreement becomes an open item and your open item log becomes the deliverable.

### Ground rules to state at the start of every session

1. We are documenting what happens, not what should happen. Nothing said here is used for performance assessment. Get the sponsor to say this line, not you.
2. Workarounds are requirements evidence, not confessions.
3. If something happens outside the system, that is exactly what we need to hear.
4. Disagreement in the room is a finding, and we will log it rather than force consensus.
5. "It depends" is not an answer. It is the start of one — depends on what, and what happens in each case.

### Facilitation mechanics that actually change output quality

- **Run the process backwards once.** Start at disbursement and walk upstream. People describe forward processes from memory of the SOP; backwards forces actual recall.
- **Ask for the last case, not the general case.** "Walk me through the last application you declined" beats "how do you decline applications" by a wide margin.
- **Use the exception as the entry point.** "When does this not work" surfaces more real process in ten minutes than an hour of happy-path description.
- **Show the variant analysis and let them react.** Put the top ten actual paths on screen and ask which ones surprise them. Silence means they knew; surprise means you found a control gap.
- **Separate operators from managers for at least one session per function.** People do not describe workarounds in front of the person who owns the SOP.
- **Timebox every agenda item and hold it.** Credit workshops overrun on the first topic without exception. Park and move.
- **Close every session with the same three questions.** What did we get wrong? What did we not ask about? Who else should we be talking to?

## 5. Workshop 1 — Intake, channels, and application capture

**Objective.** Establish how an application comes into existence, how it differs by channel, what data is captured versus derived versus missing, and where applicants and staff abandon.

**Agenda (3 hours).** Channel inventory and volumes, 20 min. Backwards walk from "application is complete and queued" to first contact, 45 min. Per-channel divergence, 45 min. Data capture inventory, 30 min. Drop-off and abandonment, 20 min. Pain points and close, 20 min.

### Question bank

**Channel structure**

- What are all the ways an application can enter the system, including the ones that are not supposed to exist?
- What share of volume does each channel carry, and how has that shifted in 24 months?
- Which channels create an application record immediately and which hold data outside the system first?
- What happens to an inquiry that never becomes an application? Is it recorded anywhere?
- Can an application be started in one channel and continued in another? What breaks when that happens?

**Pre-screening and the shadow funnel**

- Before anything is keyed, what filtering happens? Who does it, on what basis?
- Does anyone informally tell a customer not to apply? What is that judgement based on? Is it logged?
- Are there soft-quote, eligibility-check, or pre-qualification steps? Do they hit the bureau? Soft or hard?
- For broker channel: what does the broker check before submitting, and what quality feedback do they receive?

**Data capture**

- Which fields are mandatory at submission versus deferred? Who decided that split?
- Which data is captured from the customer, pulled from internal records, purchased externally, or derived by calculation?
- Where is the same data entered twice, into two systems?
- What is captured on paper or in a document that never becomes structured data?
- What is the application state model — list every status an application can hold, and every legal transition between them.
- Who can change a status manually, and is that audited?

**Existing customers**

- How do you recognise an existing customer at intake, and what changes when you do?
- What data is pre-filled and what is re-verified? Who decided which is which?
- What happens when the pre-filled data conflicts with what the customer states now?

**Multi-party applications**

- How are joint applicants, guarantors, and co-borrowers captured? Is there a limit?
- Is each party a separate record, and how are relationships modelled?
- Which party's consent is captured, and when?

**Abandonment and failure**

- Where do applicants drop off, and do you know why or are you guessing?
- How long does an incomplete application survive before it is purged or closed? Who set that rule?
- Can a customer resume, and for how long? What is retained?
- How many applications are re-keyed from scratch because something failed, and what failed?

**Reality checks (use the evidence)**

- The event data shows \[X\]% of applications have a status regression within 48 hours of submission. What is happening there?
- Branch \[A\] and branch \[B\] show materially different completion rates on the same product. Why?
- &#91;N\] applications last quarter were created and closed within ten minutes. What are those?

### Outputs

- L2 intake process map per channel in Lucidchart, with swimlanes by role
- Channel variance matrix: rows are process steps, columns are channels, cells state same, different, or absent
- Data capture inventory in Excel: field, source, mandatory rule, system of record, downstream consumer
- Application state model as a state diagram
- Drop-off findings with quantification where available
- Open item log entries with named owners and due dates

## 6. Workshop 2 — KYC, AML, deduplication, and documents

**Objective.** Capture identity verification, screening, dedupe logic, and the document lifecycle. This is where compliance obligations are non-negotiable and where most manual effort hides.

**Agenda (3 hours).** Identity and KYC flow, 40 min. Screening and dedupe, 40 min. Document lifecycle and checklist logic, 50 min. Consent and privacy, 20 min. Failure paths and rework, 20 min. Close, 10 min.

### Question bank

**Identity and KYC**

- What is the exact verification sequence for a new customer versus an existing one, and what triggers re-verification?
- Which checks are electronic and which require documents or physical presence?
- What are the risk tiers, and what does enhanced due diligence actually add in practice?
- What is the pass, refer, fail logic on an identity check, and who handles a refer?
- Which third-party verification services are used, what is the fallback when they are unavailable, and how often is the fallback triggered?
- Can an application progress to credit assessment before KYC clears? If yes, what blocks disbursement?

**Screening**

- What lists are screened against — sanctions, PEP, adverse media, internal watchlists — and at what points in the journey?
- What is the false positive rate, and how long does clearing one take?
- Who adjudicates a screening hit, what is their authority, and what evidence is retained?
- Is screening re-run at any later point before disbursement? What if the customer's status changed mid-application?
- What triggers a suspicious activity escalation, and what happens to the application while that runs?

**Deduplication**

- What is the matching logic — which fields, exact or fuzzy, what thresholds?
- Who set those thresholds, when were they last reviewed, and against what outcome data?
- What happens on a suspected duplicate: block, warn, or silently link?
- How are multiple simultaneous applications from one customer handled? Is there a rule, or does it depend on who notices?
- How do you detect the same person applying under slightly different identity data?

**Documents**

- Who owns the document checklist, and how does it vary by product, segment, applicant type, and amount?
- Is the checklist system-generated from rules or manually selected? If manual, what is the error rate?
- What are the acceptance criteria per document type — age, format, certification, legibility — and who enforces them?
- What is the average number of document re-requests per application? This number is usually two to four and nobody tracks it.
- Where are documents stored, and are they in one repository or several?
- Is any document content extracted into structured data, by whom or by what?
- What is the retention rule per document type, and who enforces deletion?
- What is the conditions-precedent set — documents that can be deferred to post-approval — and who can waive them?

**Consent and privacy**

- What consents are captured, in what wording, at what point, and how are they evidenced?
- What consent is required before a bureau pull, and what happens to the application if it is withheld?
- Is data shared with brokers, insurers, or group entities? On what legal basis?
- What is the retention period for a declined or abandoned application, and is it enforced automatically?

**Reality checks**

- The file sample shows \[N\] of 40 applications had documents re-requested more than twice. Walk me through the last one.
- Screening clearance shows a median of \[X\] hours but a 90th percentile of \[Y\] days. What causes the tail?

### Outputs

- KYC, screening, and dedupe process map with decision points and failure branches
- Document matrix in Excel: document type, applicable products and segments, mandatory or conditional, acceptance criteria, CP-waivable, retention
- Screening rule and threshold register, flagged where the owner or rationale is unknown
- Consent register: consent type, wording location, capture point, legal basis, evidence store
- Rework quantification for document handling

## 7. Workshop 3 — Credit assessment

**Objective.** Extract the complete decision logic: bureau data, scorecards, policy rules, affordability, collateral, and how they combine into a recommendation. Split this into two 2-hour sessions. It is the highest-value session in the programme and nobody can concentrate on rule extraction for four straight hours.

**Session 3A.** Bureau and data acquisition, scorecards and models, policy rule set.\
**Session 3B.** Affordability and income assessment, collateral and valuation, pricing, rule interaction and precedence.

### Question bank

**Bureau and external data**

- Which bureaus and data providers are called, in what order, and what triggers each call?
- Is it a soft or hard enquiry, and at what point does that change?
- What is retrieved — score, attributes, full tradeline detail, enquiry history, public records?
- What is the response-time expectation and what happens on timeout or service failure? Is there a manual bypass, and who can use it?
- How long is bureau data considered valid before re-pull? Who set that window?
- What is done when the bureau returns a thin file or no hit?
- Are bureau disputes or frozen files handled? How?
- Is any alternative data used — bank transaction data, open banking, utility, telco, device?

**Scorecards and models**

- Which scorecards apply to which products and segments, and what version is live?
- What are the score cut-offs and bands, and what action does each band drive?
- Who can change a cut-off, through what governance, and how fast can it be done?
- Is an application score, behavioural score, or both used? How are they combined?
- What overrides exist — high-side and low-side — and what is the override rate? If it is above 10%, the scorecard is not really in control.
- How is model performance monitored, and what happens when it degrades?
- Is the scorecard vendor-supplied or internally built? Who can explain the drivers?
- What adverse action reason codes does the scorecard produce, and how do they reach the decline notice?

**Policy rules — extract these exhaustively**

- Knockout rules: what conditions cause immediate decline regardless of anything else?
- Eligibility rules: age, residency, employment status and tenure, existing relationship, geography, product-specific.
- Exposure rules: maximum per customer, per group, per product, aggregate across products.
- Credit history rules: defaults, arrears, judgements, bankruptcies, write-offs — what lookback and what materiality threshold?
- Enquiry velocity rules: how many enquiries in what window triggers what?
- For each rule captured, record: rule ID, plain-language statement, trigger condition, action, product and segment applicability, owner, source document, change frequency, whether it is configurable or hard-coded, and whether it can be overridden and by whom.

**Affordability and income**

- How is income evidenced by employment type — salaried, self-employed, contract, commission, rental, pension, benefits?
- What haircuts or weightings apply to variable and non-primary income? Who set them?
- What is the exact affordability calculation? Get the formula, not a description.
- Where do expense figures come from — declared, statistical benchmark, transaction analysis, or the higher of these?
- What stress or buffer is applied to the rate, and on what basis?
- How are existing commitments identified, and what happens when the bureau and the declared position disagree?
- What is the debt service ratio limit, and does it vary by income band, product, or LTV?

**Collateral and security (secured products)**

- What is acceptable security by product, and what is the LTV grid?
- How is valuation obtained — automated, desktop, full — and what determines which?
- What is the valuation validity period, and what triggers revaluation?
- Who reviews legal title and what does that involve?
- What is the process when valuation comes in below the assumed value? Automatic re-decision or manual?
- How are prior charges, second liens, and cross-collateralisation handled?

**Pricing**

- Is pricing risk-based, and if so on what inputs?
- Who can discount, by how much, and what approval does that need?
- What fees apply, when are they disclosed, and are they financed or paid upfront?
- How does pricing interact with affordability — is the offered rate or a stressed rate used in the calculation?

**Rule interaction — the part everyone forgets**

- In what order are rules evaluated? Is the order significant?
- What happens when two rules conflict? Is there an explicit precedence, or is it accidental sequence?
- Which rules stop evaluation and which allow it to continue?
- Are any rules duplicated across systems, and are the copies actually identical?
- Which rules exist only in someone's head or in a training document, not in the system?

**Reality checks**

- The data shows \[X\]% of applications scoring above the auto-approve cut-off are still referred to manual review. What sends them there?
- Override rate on scorecard recommendation is \[Y\]%. Is that intentional?
- Two branches show materially different approval rates on comparable applications. What explains that?

### Outputs

- Business rules catalog in Excel, populated to the field list above. This is the single most valuable artifact from the entire phase and it is the direct input to FRD and to UAT test case design.
- Decision flow diagram showing rule evaluation sequence and precedence
- Scorecard interface specification: inputs, outputs, cut-offs, governance
- Affordability calculation documented as a formula with worked examples across three applicant types
- Collateral and LTV matrix
- List of rules with unknown owner, unknown rationale, or suspected duplication — flagged as findings, not gaps in your work

## 8. Workshop 4 — Underwriting, authority, exceptions, and escalation

**Objective.** Document how a recommendation becomes a decision: who decides, under what authority, how exceptions are granted, and how declines are handled. Exception handling is where legacy systems are weakest and where target-state design has the most to gain.

**Agenda (3 hours).** Referral and queue routing, 30 min. Manual underwriting behaviour, 45 min. Authority matrix, 35 min. Exception and deviation taxonomy, 40 min. Decline and counter-offer, 20 min. Close, 10 min.

### Question bank

**Referral and routing**

- What are all the reasons an application is referred rather than auto-decided? List them exhaustively with volumes.
- How is a referred case routed — by product, amount, complexity, skill, workload, or randomly?
- Are cases assigned or pulled from a queue? What determines priority?
- What happens to a case when the assigned underwriter is unavailable?
- Is there a re-referral loop, and how often does a case bounce between people?

**Manual underwriting**

- Walk me through the last three cases you decided. What did you look at, in what order, and what settled it?
- What information do you need that the system does not give you? Where do you go to get it?
- What do you do when the score says approve but your judgement says no, and vice versa? Which wins, and what do you record?
- What is the most common reason you go back to the customer or the relationship manager for more information?
- How long does a typical case take you, and where does that time actually go?
- What do you record about your reasoning, where, and would another underwriter reach the same conclusion from your notes?
- What checks do you perform that are not in any procedure document?

**Authority and delegation**

- What is the current delegated lending authority matrix — by role, amount, product, risk grade, security type?
- How is authority checked? System-enforced or trust-based?
- What happens when a case exceeds the assigned underwriter's authority?
- How do dual approval and four-eyes work, and when are they required?
- Who holds authority when the primary holder is absent? How is temporary delegation recorded and expired?
- What goes to credit committee, how often does it sit, and what does that do to turnaround?
- Has anyone approved outside their authority in the last year? How was it detected?

**Exceptions and deviations**

- What is the exception taxonomy — what categories exist and how is each defined?
- What proportion of approvals carry at least one exception? If this is above 20%, your policy does not match your business.
- Who can approve which exception type? Is that the same matrix as lending authority or a different one?
- Is an exception recorded as structured data with a reason code, or as free text?
- Is exception performance tracked — do exception-approved loans perform worse? Does anyone look?
- What is the most frequently granted exception, and why has the policy not been changed to match?
- Can an exception be granted after decision, before disbursement?

**Decline and counter-offer**

- What are the top decline reasons by volume, and are they reason-coded or free text?
- How is the decline communicated, by whom, within what timeframe, and with what content?
- What are the regulatory obligations on decline notification, and is timing evidenced?
- Can a decline be appealed or reconsidered? What is that process and who owns it?
- When is a counter-offer made instead of a decline — lower amount, shorter tenor, higher rate, added security? Is that rule-driven or judgement?
- What is the counter-offer acceptance rate? Does anybody know?
- Is a declined applicant recorded in a way that affects a future application? For how long?

**Reality checks**

- The data shows \[X\] applications approved above the recorded authority of the approving user. Explain.
- Median time in the referral queue is \[Y\] hours but the 90th percentile is \[Z\] days. What is in the tail?
- Exception type \[A\] accounts for \[N\]% of all exceptions. Why is it still an exception?

### Outputs

- Referral reason taxonomy with volumes
- Delegated authority matrix, documented as-configured and as-practised, with the gap between them stated explicitly
- Exception and deviation taxonomy with approval authority per type and current volumes
- Manual underwriting decision map, including the informal checks
- Decline and counter-offer process map with regulatory timing obligations marked
- Escalation paths as a diagram

## 9. Workshop 5 — Offer, documentation, disbursement, and core banking handoff

**Objective.** Document what happens after approval. This stage is consistently under-analysed and consistently where the longest delays and the worst customer experience live. The core banking handoff in particular determines a large share of your integration requirements.

**Agenda (3 hours).** Offer generation and acceptance, 40 min. Conditions precedent and documentation, 45 min. Security perfection, 25 min. Disbursement and booking, 50 min. Close, 20 min.

### Question bank

**Offer and acceptance**

- How is the offer or sanction letter produced — templated, assembled, manually drafted? Who checks it?
- What is on it, and which elements are regulated disclosures with prescribed content or format?
- How is it delivered, and how is delivery evidenced?
- What is the offer validity period, and what happens on expiry? Automatic lapse or manual?
- How does the customer accept — wet signature, e-signature, click, verbal with recording?
- What can the customer change at acceptance, and what does a change trigger — re-decision, re-pricing, nothing?
- Is there a cooling-off or right-of-withdrawal period? How is it administered?
- What is the offer-to-acceptance conversion rate, and does anyone investigate non-acceptance?

**Conditions precedent and documentation**

- What conditions can be attached to an approval? Is there a defined list or free text?
- Who verifies each condition is satisfied, and what evidence is required?
- Can conditions be waived post-approval? By whom, and is it recorded?
- What is the average number of conditions per approval, and which condition most often delays disbursement?
- How are loan agreements generated, and is there version control on templates?
- Who has legal sign-off on template changes, and how long does that take?

**Security and perfection (secured products)**

- What are the steps to perfect security by security type, and who performs each?
- What external parties are involved — registries, solicitors, notaries, insurers — and what are their turnarounds?
- What is tracked to ensure perfection actually completes, and what happens when it does not?
- Can disbursement occur before perfection completes? Under what authority?
- How is insurance evidenced and monitored?

**Disbursement and booking**

- What are all the disbursement methods and what determines which is used?
- What is the release authority — who authorises the actual money movement, and is it segregated from credit approval?
- What are the pre-disbursement checks, including any re-screening or re-verification?
- Is partial or staged disbursement supported? How are subsequent tranches controlled?
- What is the exact handoff to core banking — file, API, message, manual re-key? Get the mechanism precisely.
- Which fields transfer, which are re-derived in core, and which are entered fresh? Every re-keyed field is a defect source and a requirement.
- What are the batch windows and cut-off times? What happens to a case that misses one?
- What reconciliation confirms the core banking record matches the approved terms? Who runs it, how often, and what breaks are found?
- What happens on a failed disbursement — technical failure, rejected payment, closed account?
- Can a loan be booked and then cancelled or reversed? What is that process?
- How is the first repayment date, schedule, and direct debit or standing instruction set up?

**Reality checks**

- Median approval-to-disbursement is \[X\] days. The file sample shows conditions precedent as the dominant cause. Which conditions specifically?
- &#91;N\] cases last quarter required manual correction in core banking after booking. What went wrong?

### Outputs

- Fulfilment process map from approval to booked
- Conditions precedent register: condition type, evidence required, verifier, waiver authority, typical delay contribution
- Document generation inventory: template, owner, trigger, regulated content flag, version control status
- Core banking handoff specification: mechanism, field mapping, timing, error handling, reconciliation
- Disbursement authority and segregation-of-duties statement
- Delay attribution analysis for the approval-to-disbursement window

## 10. Workshop 6 — Controls, regulation, audit, and reporting

**Objective.** Build the register of obligations and controls that must survive modernization intact. Everything here is a mandatory requirement in the BRD and a mandatory test case in UAT. This is the section that stops the programme failing a regulatory review after go-live.

**Agenda (2.5 hours).** Regulatory obligations mapping, 50 min. Control inventory, 40 min. Audit findings review, 25 min. Reporting obligations, 25 min. Close, 10 min.

### Jurisdiction note

The specific regulations depend on the jurisdiction, which is a TBC in section 1. Confirm the applicable regime with compliance before the session and re-title this register accordingly. The categories below are jurisdiction-agnostic; the named instruments are not.

### Question bank

**Obligation mapping — work through each category and get the specific instrument, obligation, and current control**

| Category | What to establish |
| --- | --- |
| Responsible lending / affordability | The prescribed assessment standard, evidence requirements, record retention |
| Disclosure | What must be disclosed, in what form, at what point, with what timing tolerance |
| Adverse action / decline notification | Required content, reason specificity, delivery deadline, evidencing |
| Credit reporting | Permissible purpose, consent, accuracy obligations, dispute handling, furnishing rules |
| Financial crime | CDD standards, screening obligations, record keeping, reporting triggers |
| Fair lending / discrimination | Prohibited bases, proxy risk in models, disparate impact testing obligations |
| Data protection | Lawful basis, purpose limitation, retention, subject rights, cross-border transfer |
| Model governance | Validation, monitoring, documentation, and approval requirements for scorecards |
| Vulnerable customers | Identification, adjusted handling, evidencing |
| Complaints | Recording, timing, escalation, reporting |
| Regulatory reporting | Which datasets are extracted from origination and at what granularity |

For each obligation, capture: obligation reference, plain statement, process step where it applies, current control, control type (preventive or detective, automated or manual), evidence produced, owner, and known weakness.

**Controls**

- What controls are formally documented in the risk and control self-assessment for origination?
- Which are automated and which depend on a person remembering?
- Which controls have failed in the last two years, and what was the root cause?
- What segregation of duties applies — who cannot both assess and approve, approve and disburse?
- What access controls and role definitions exist in the LOS? Are they reviewed?
- What is logged for audit, is the log immutable, and what is the retention period?
- Can any field be changed after decision without leaving a trace? Test this claim, do not accept it.

**Audit and known issues**

- What are the open audit findings on lending, with due dates and owners?
- What was raised in the last regulatory examination or thematic review?
- Which findings are being remediated by this programme, explicitly? Get that confirmed in writing, because it will be assumed either way.
- What has been repeatedly raised and repeatedly deferred? That is your best evidence for target-state priorities.

**Reporting**

- What reports are produced from origination data, for whom, at what frequency?
- Which are regulatory submissions with prescribed formats?
- Which are produced manually in Excel from extracts? Each one is a target-state requirement.
- What data quality issues are known in origination data, and who works around them?

### Outputs

- Regulatory obligations register, mapped to process steps
- Control inventory: control, type, automation status, evidence, owner, known weakness
- Open audit findings list with an explicit in-scope or out-of-scope marking per finding
- Reporting inventory with manual-effort flag
- Audit trail requirements statement — what must be logged, immutably, for how long

Mark every item in these registers as **must-survive**. When target-state design starts, this register is the constraint set. Anything here that the new platform cannot do is a blocker, not a trade-off.

## 11. Workshop 7 — Volumetrics, SLAs, integrations, and non-functional requirements

**Objective.** Quantify the process and inventory the technical landscape. NFRs captured here become the hardest requirements to retrofit if missed, and volumetrics become your business case and your performance test baseline.

**Agenda (2.5 hours).** Volumetrics, 40 min. SLAs and turnaround, 30 min. Integration inventory, 50 min. NFRs, 25 min. Close, 15 min.

### Volumetrics to capture

Get actual numbers, not estimates. If someone says "around a thousand a month," ask where that number comes from and then go get the real one.

| Measure | Granularity needed |
| --- | --- |
| Application volume | Per product, per channel, per month, 24 months |
| Peak load | Daily peak, hourly peak, seasonal pattern, campaign spikes |
| Growth projection | 3 to 5 years, with the assumption behind it stated |
| Conversion funnel | Inquiry to application to submitted to decisioned to accepted to disbursed |
| Decision distribution | Auto-approve, auto-decline, refer, exception-approved, withdrawn |
| Turnaround | Median and P90 per stage, working versus elapsed |
| Concurrent users | By role, peak |
| Document volume | Count and storage size per application, growth rate |
| Bureau call volume | Per day, cost per call, peak concurrency |
| Manual touchpoints | Average per application, per product |
| Rework rate | Per stage |
| Data volume | Applications in flight, historical retention, archive size |

### Integration inventory

For every interface, capture: system, direction, protocol, synchronous or asynchronous, data exchanged, frequency and volume, latency requirement, error handling, failure impact, owner, and whether the interface is documented.

Expect at minimum: CRM, credit bureaus, AML and sanctions screening, fraud and device intelligence, identity verification, income or bank data provider, valuation provider, decision engine, document management, e-signature, document generation, core banking, payments, general ledger, data warehouse, customer communications, and the broker portal.

**Questions**

- Which interfaces are point-to-point and which go through middleware or a bus?
- Which are batch, and what is the window? What depends on that window completing?
- What happens functionally when each interface fails — does the process stop, queue, or bypass?
- Which interfaces have no documentation and only one person who understands them?
- Which have contractual volume limits, per-call costs, or rate limits?
- Where is data duplicated between systems, and which is the system of record for each entity?

Use Postman here: with the tech lead, actually call the live bureau and decisioning interfaces in a non-production environment during the session. Capture real request and response payloads into a collection, commit it to GitHub, and reference it from the FRD. Documented interface specifications in banking are frequently out of date; the actual payload is not.

### NFR question bank

- **Availability.** What are the current service hours and actual uptime? What is the business impact per hour of outage, quantified?
- **Performance.** What response times are expected at each step? What is the current reality? What does the customer abandon over?
- **Scalability.** What is the highest volume the current system has handled, and what broke first?
- **Security.** What data classification applies? What encryption, at rest and in transit? What are the authentication and authorisation models?
- **Auditability.** What must be reconstructable, and how far back?
- **Retention and archival.** Per data type, what is the retention rule and what triggers deletion?
- **Disaster recovery.** RTO and RPO, and when was failover last actually tested?
- **Accessibility.** What standard applies to customer-facing channels, and is current compliance evidenced?
- **Localisation.** Languages, currencies, date formats, regulatory variants by jurisdiction.
- **Business continuity.** What is the manual fallback when the system is down? Does it work? When was it last exercised?

### Outputs

- Volumetrics pack in Excel, with source cited per figure
- Integration inventory, populated to the field list above
- Postman collection in GitHub with captured real payloads
- NFR baseline register: requirement, current state, measurement method, source
- Systems landscape diagram in Lucidchart showing data flows and systems of record

## 12. Playback and validation

Workshop output is a draft, not a finding. Findings are things that survived a challenge. Two playback sessions plus asynchronous review turn one into the other.

### The 48-hour rule

Draft the map and findings within 48 hours of each workshop and circulate. Beyond that, memories decay, people move on, and the correction loop dies. This is the discipline most discovery phases lose in week two, and losing it is why as-is documents get signed off unread.

### Validation ladder

| Method | What it catches | Effort |
| --- | --- | --- |
| Circulate draft map for comment | Obvious errors and omissions | Low |
| Walk a real case through the map with the file open | Missing branches, wrong sequence | Medium |
| Ask a different person to describe the same step | Role-dependent variation | Low |
| Test the map against the variant analysis | Paths the map cannot produce | Medium |
| Sit with an operator and watch against the map | Informal steps, tooling reality | High, highest yield |
| Formal playback session | Cross-functional disagreement, boundary confusion | Medium |

Run the variant test specifically. Take your top ten actual event-data paths and check the map can produce each one. If the map cannot explain a path carrying 4% of volume, the map is wrong and you have found something real.

### Playback session format

Eighty minutes walking the maps, forty minutes on the gap log. Do not present in slides. Put the Lucidchart map up and walk it stage by stage, asking at each: is this what happens, what is missing, and what happens when this fails. Silence is not agreement — call on named people per stage.

Record three states per stage: confirmed, disputed, unknown. Disputed items need an owner and a resolution date. Unknown items are findings in their own right — "nobody in the organisation could tell us what happens when X" is a legitimate and valuable output.

### Sign-off is not verification

A process owner signing an as-is map means "this is my understanding," not "this is verified fact." Record the evidence basis for each map separately: system-data-verified, file-sample-verified, observed, or stakeholder-attested only. The stakeholder-attested-only sections are where UAT will find surprises, and marking them now tells the test lead where to concentrate.

## 13. Deliverable standards

Set these conventions before the first workshop, not after the third. Retrofitting an ID scheme across 400 business rules is a week you will not get back.

### Process modelling in Lucidchart

Use BPMN 2.0 notation, not generic flowchart shapes. It is the only notation that expresses events, gateways and message flows unambiguously, and it survives handoff to a workflow engine in target state.

- L0 — value chain, one page, the seven stages from section 1
- L1 — end to end per product family, swimlanes by role
- L2 — per stage, with decision gateways, exception branches, system interactions
- L3 — only where complexity demands it: credit decisioning, exception handling, disbursement

Conventions: swimlanes by role, never by system; systems shown as message flows to a separate pool; every gateway labelled with its actual condition, never a bare yes or no; every exception path drawn rather than annotated as "handle exception"; every step numbered to the L-level ID scheme; every step carrying a business rule references that rule ID.

Most as-is maps fail because they draw the happy path and hand-wave the branches. In lending, the branches are the process.

### Confluence structure

- 01 Programme — charter, scope, RAID, decision log
- 02 Discovery — Workshop records, Evidence, As-Is Process, Business Rules, Regulatory and Controls, Findings and Gaps
- 03 Requirements — BRD, FRD
- 04 Testing — UAT strategy, scenarios, traceability
- 05 Reference — glossary, stakeholder register, integration inventory

One page per workshop on a fixed template: attendees, agenda, decisions, findings each with an ID, open items with owner and date, artifacts produced. Findings get IDs on the day they are recorded, not later.

### Jira model

Use Jira for the discovery work and the traceability spine, not as a document store.

| Issue type | Use | Key fields |
| --- | --- | --- |
| Epic | One per discovery domain: intake, assessment, decisioning, fulfilment, controls | Domain owner |
| Task | Workshops, analyses, artifact production | Due date, assignee |
| Finding | One per discovered fact requiring action or decision | Source workshop, evidence basis, confidence |
| Gap | One per pain point or capability gap | Impact, frequency, cost, priority score |
| Requirement | Created next phase, linked back to findings | Traces from finding, traces to rule |
| Risk | Discovery risks including stakeholder availability | Owner, mitigation, due date |

Link types matter more than issue types. Use "derives from" and "is verified by" consistently so the traceability report in section 14 can be generated rather than hand-assembled.

### Excel catalogs

Four workbooks, versioned, each with a change log tab: business rules catalog, data dictionary, integration inventory, volumetrics pack. Every row carries a stable ID, a source reference and a confidence marker. No merged cells — these feed test generation, and a merged cell will cost someone an afternoon.

### Postman and GitHub

Capture real request and response payloads from bureau, decisioning, screening and core banking interfaces into Postman collections, committed to GitHub beside the interface inventory. In the UAT phase those collections become interface test scripts, which is why you capture them now instead of reconstructing them from stale documentation later.

### Google Slides

Steering committee material only, never the working artifact. A process map that lives in a slide deck is a process map nobody will maintain.

## 14. Traceability chain

Your mandate covers BRD, FRD and UAT. That only works if every test case can be traced back to a workshop finding and forward to a control. Build the chain during discovery. Retrofitting traceability after the FRD is written is a multi-week exercise that produces a worse result.

```mermaid
flowchart LR
  F[Finding<br/>FND-###] --> R[Business rule<br/>BR-###]
  F --> G[Gap<br/>GAP-###]
  R --> BR[BRD requirement<br/>BRD-###]
  G --> BR
  BR --> FR[FRD spec<br/>FRD-###]
  FR --> TC[UAT case<br/>UAT-###]
  R --> TC
```

Note the second edge into UAT: business rules generate test cases directly, independent of the requirement path. A rule captured in discovery with its conditions and actions is already most of a test case. That is the practical reason the business rules catalog is the highest-value artifact from this phase.

### ID scheme

| Prefix | Object | Assigned |
| --- | --- | --- |
| FND | Finding | In the workshop, on the day |
| BR | Business rule | During catalog population |
| GAP | Gap or pain point | In the workshop or during analysis |
| REG | Regulatory obligation | Workshop 6 |
| CTL | Control | Workshop 6 |
| INT | Integration | Workshop 7 |
| NFR | Non-functional requirement | Workshop 7 |
| BRD / FRD / UAT | Downstream artifacts | Next phases |

### Business rule record — the fields that make a rule testable

A rule captured without these is a note, not a specification.

| Field | Purpose |
| --- | --- |
| Rule ID, name | Identity |
| Plain-language statement | Business comprehension and sign-off |
| Trigger condition | When the rule is evaluated |
| Logic, as a formula or decision table | The testable core |
| Action on true and on false | Both branches, always |
| Applicability: product, segment, channel, amount band | Test matrix dimensions |
| Evaluation sequence and precedence | Interaction defects live here |
| Configurable or hard-coded | Target architecture input |
| Override permitted, and by whom | Authority test cases |
| Owner and source document | Sign-off routing |
| Change frequency, last changed | Configurability priority |
| Regulatory driver, if any | Marks the rule as non-negotiable |
| Evidence basis | Verified, attested, or inferred |
| Known exceptions and edge cases | Negative test cases |

### Derive test coverage from the catalog, not from the happy path

For each rule: one case where the condition is met, one where it is not, one at each boundary value, one for each override path, and one for each stated exception. That arithmetic gives you a defensible UAT scope estimate in week four of discovery rather than week two of test planning, and it is the number you should quote when someone asks how long UAT will take.

The coverage priorities, in order: every regulatory obligation from workshop 6, every control from workshop 6, every knockout and authority rule, every exception path, then the happy path. Most UAT plans invert this and run out of time before reaching exceptions — which is precisely where production defects come from.

## 15. Gap, pain point, and opportunity log

This log is what converts discovery into a business case. Without quantification, every gap is equally important, which means none of them are, and prioritisation defaults to whoever is loudest in the steering committee.

### Capture fields

| Field | Note |
| --- | --- |
| Gap ID, title, description | Identity |
| Source | Workshop, observation, data analysis, audit finding |
| Process stage | Links to the map |
| Type | Manual effort, delay, control weakness, data quality, customer experience, compliance risk, revenue leakage |
| Frequency | Per month, with source |
| Impact per occurrence | Time, cost, risk exposure, or customer effect |
| Annualised impact | Frequency × impact, stated with the assumption |
| Root cause | System limitation, process design, policy, capability, data |
| Addressable by this programme | Yes, partly, or no — be honest, some gaps are org design problems |
| Evidence basis | Verified, attested, estimated |
| Owner | Named |

### Scoring

Score impact and effort 1 to 5 each and rank by impact divided by effort. Resist a weighted multi-criteria model with seven dimensions; it creates an illusion of objectivity around numbers that are still judgement calls, and it is harder to defend in a steering committee than a simple ratio you can explain in one sentence.

For the top ten gaps, quantify in money. "Underwriters spend 40 minutes per application re-keying data that already exists in the CRM" is a complaint. "Re-keying consumes 1,100 underwriter hours annually at a fully loaded cost of X, across Y applications" is a business case line. The second version also gives you a post-implementation benefit measure, which somebody will ask for and nobody will have if you did not build it now.

### Root cause discipline

For each significant gap, ask why five times and record the chain. The common pattern in lending is that a manual workaround exists because a system limitation forced it, the policy was then rewritten to describe the workaround, and everyone now believes the policy is the requirement. Modernization is the opportunity to unwind that — but only if the log records the original cause rather than the current policy.

### Separate the three categories explicitly

1. **Must survive** — regulatory obligations and controls from workshop 6. Non-negotiable constraints on target design.
2. **Must fix** — gaps causing quantified cost, risk or customer harm. The business case.
3. **Legacy artefact** — process steps that exist only because the old system could not do something better. These must be explicitly killed, not carried forward. If your as-is documentation does not flag them, the target design will inherit them, because the safest thing for any designer under time pressure is to replicate what exists.

## 16. Quality gates, exit criteria, and sign-off

### Quality gates on every artifact before it leaves your hands

- Every process step has a named role, not a department
- Every decision gateway states its actual condition and has all outbound paths drawn
- Every exception branch terminates somewhere explicit
- Every business rule has both branches, an owner, and a source
- Every quantified claim cites where the number came from
- Every assumption is labelled as an assumption
- Every open item has a named owner and a date
- Evidence basis is marked per section: verified, attested, or inferred

### Exit criteria for the discovery phase

These are binary. Partial completion on any of them is a phase that has not finished, regardless of what the plan says.

- [ ] Decision path distribution produced with evidence, by product and channel, with median and P90 turnaround
- [ ] L0 to L2 process maps complete for all in-scope products and channels, playback-validated
- [ ] Business rules catalog populated with owner and source on every rule; rules with no identifiable owner explicitly listed as findings
- [ ] Regulatory obligations register complete and signed by compliance
- [ ] Control inventory complete and signed by risk
- [ ] Integration inventory complete with real payloads captured in Postman for the critical interfaces
- [ ] Volumetrics pack complete with a cited source per figure
- [ ] Data dictionary covering all origination entities
- [ ] Gap log with top ten quantified in money
- [ ] All open items closed or converted to a tracked risk with an owner
- [ ] Traceability spine operational in Jira: findings linked to rules linked to gaps
- [ ] Evidence-basis marking applied to every as-is map section

### Sign-off protocol

Distribute a week ahead with a specific review ask per stakeholder — never "please review the attached," which reliably produces approval without reading. Ask each person to confirm the three or four specific sections they own and to answer two named questions.

The sign-off statement should say what it actually means: "I confirm this reflects the current process as I understand it within my area of responsibility, and I have identified any known divergences." Not "I approve."

Record dissent rather than resolving it away. Two senior people disagreeing about what currently happens is one of the most valuable findings you can produce, and consensus-forcing destroys it.

### When you will be pressured to skip this

Someone will propose starting BRD drafting before discovery exits, to save time. The honest answer is that it costs time: requirements written against an unvalidated as-is get rewritten, and the rewrite lands during the phase when the vendor is already building. If you are overruled, get the decision recorded with a named owner and a stated accepted risk. Do not simply absorb it — an undocumented compression decision becomes your fault at the retrospective.

## 17. How this phase will fail

Not a generic risk register. These are the specific failure modes of lending discovery, each with the countermeasure.

| Failure mode | Why it happens | Countermeasure |
| --- | --- | --- |
| The map documents the SOP, not reality | Testimony taken as evidence | Section 3 pre-work; variant test in playback |
| Exception handling under-documented | Workshops run out of time on the happy path | Timebox the happy path hard; open with exceptions |
| Business rules captured as prose, not logic | Nobody pushes for the formula | Rule record template from section 14; refuse incomplete rows |
| Broker or intermediary channel discovered late | Assumed to be a variation of retail | Confirm in scope at kick-off, dedicated agenda slot in workshop 1 |
| Decision engine config never extracted | Nobody asks the vendor | Request in the document harvest, escalate at day 5 if unanswered |
| Underwriter time never materialises | Their day job outranks your project | Named-hours commitment from sponsor before workshop 1 |
| Scope creeps into target state | Stakeholders want to talk about fixes | Park lot, visible, revisited in the gap session |
| Open items accumulate and never close | No owner or date at capture | Owner and date mandatory at capture; review at every session start |
| Volumetrics are estimates dressed as facts | Nobody checked the source | Source cited per figure, or the figure is marked estimated |
| Compliance signs off without reading | Generic review request | Specific questions per reviewer, named sections |
| Two functions disagree, and it gets smoothed over | Facilitator wants consensus | Record dissent as a finding with both positions |
| As-is becomes the target by default | Nobody flagged legacy artefacts | The three-category split in section 15 |
| Discovery output never reaches UAT design | Artifacts live in documents, not a traceability spine | Jira model from section 13, built during discovery |

### Anti-patterns to refuse

- **The single mega-workshop.** Someone will propose one full-day session with everyone, to minimise disruption. Attendance will be high and output will be shallow, because credit assessment cannot be extracted with twenty people in the room and no one function goes deep.
- **Documenting only what the new system will do.** Tempting because it is faster. It guarantees you cannot build a regression baseline and cannot prove the new platform preserves the controls.
- **Accepting "it's all in the policy manual."** The manual is the input to discovery, not its output. The interesting content is the distance between the manual and the event data.
- **Deferring NFRs to the technical phase.** Availability, retention, and auditability requirements in lending are business requirements with regulatory force. Discovered late, they cause architecture rework.
- **Letting the vendor run the workshops.** If a platform vendor is already selected, their discovery is scoped to their product's capabilities. Run your own, independently, and compare.

## 18. Timeline and effort

Eight weeks for a mid-size lender with three to five products and four to six channels. Compress below six and the quality drop is real, not theoretical — the pre-work is what gets cut, and the pre-work is what makes the output true.

| Week | Focus | Key outputs |
| --- | --- | --- |
| 1 | Mobilisation, document harvest, data extract request, kick-off | Scope confirmed, participants named, harvest issued |
| 2 | Data analysis, file sampling, observation, hypothesis register | Variant analysis, turnaround decomposition, hypothesis register |
| 3 | Workshops 1 and 2 | Intake and verification maps, document matrix |
| 4 | Workshops 3A and 3B | Business rules catalog draft, decision flow |
| 5 | Workshops 4 and 5 | Authority and exception taxonomy, fulfilment map |
| 6 | Workshops 6 and 7 | Obligations register, control inventory, integration inventory, volumetrics |
| 7 | Consolidation, gap quantification, playback 1 and 2 | Validated maps, quantified gap log |
| 8 | Finalisation, sign-off, handover to requirements | Signed as-is pack, traceability spine live |

### Effort

Roughly 55 to 70 BA days across two people. The split is the point: about 35% analysis and evidence work, 20% in workshops, 35% documentation and validation, 10% coordination. If your plan has workshops as the dominant line item, the plan is wrong.

Stakeholder time is 60 to 80 person-hours in total, concentrated in credit and operations. Get that number in front of the sponsor at kick-off — it is the commitment most likely to be quietly withdrawn in week four.

### If the schedule compresses

Cut in this order. Everything above the line is defensible; everything below it changes what the phase delivers, and that change needs to be a recorded decision, not a silent one.

1. Reduce product coverage: full depth on two products, delta analysis on the rest
2. Reduce channel coverage to those above 10% volume, document the rest by exception
3. Merge workshops 6 and 7 into one 3-hour session
4. Replace playback 2 with asynchronous review plus a 60-minute gap session

— below this line, quality is materially affected —

5. Drop observation sessions (loses the workaround evidence entirely)
6. Drop file sampling (loses SOP-versus-reality divergence)
7. Drop the event data analysis (at this point the as-is is opinion; say so in writing)

Never cut: workshop 6, the business rules catalog, or the traceability spine. Those three are what make the BRD defensible and the UAT scope provable, and they are the three a compressed plan always targets first because their value is not visible until the phase that follows.

## 19. Appendix — reusable templates

### Workshop record (Confluence page template)

```markdown
# WS-0X — [Title] — [Date]

**Attendees** name, role, function
**Facilitator / Scribe / Modeller**
**Objective**

## Decisions made
| ID | Decision | Made by | Date |

## Findings
| ID | Finding | Evidence basis | Confidence | Impact |

## Disputed items
| ID | Question | Position A (who) | Position B (who) | Owner | Resolve by |

## Open items
| ID | Question | Owner | Due | Status |

## Parked (target state)
| Item | Raised by |

## Artifacts produced
| Artifact | Location | Status |
```

### Business rules catalog (Excel column headers)

```csv
Rule ID,Rule Name,Plain Statement,Trigger Condition,Logic,Action if True,Action if False,Products,Segments,Channels,Amount Band,Sequence,Precedence,Configurable,Override Allowed,Override Authority,Owner,Source Document,Change Frequency,Last Changed,Regulatory Driver,Evidence Basis,Known Exceptions,Linked Finding,Linked Test Case
```

### Gap log (Excel column headers)

```csv
Gap ID,Title,Description,Source,Process Stage,Type,Frequency per Month,Impact per Occurrence,Annualised Impact,Root Cause,Addressable,Impact Score,Effort Score,Priority Ratio,Evidence Basis,Owner,Linked Finding
```

### Integration inventory (Excel column headers)

```csv
Interface ID,Source System,Target System,Direction,Protocol,Sync/Async,Data Exchanged,Frequency,Volume per Day,Peak Concurrency,Latency Requirement,Error Handling,Failure Impact,Batch Window,Owner,Documented,Postman Collection Link
```

### Regulatory obligations register (Excel column headers)

```csv
REG ID,Instrument,Obligation Statement,Process Step,Current Control,Control ID,Control Type,Automated,Evidence Produced,Owner,Known Weakness,Must-Survive,Linked Test Case
```

### Data capture inventory (Excel column headers)

```csv
Field ID,Field Name,Entity,Data Type,Source (customer/internal/external/derived),Mandatory Rule,System of Record,Duplicated In,Downstream Consumers,Validation Rules,Privacy Classification,Retention Rule
```

### Standard closing questions for every session

1. What did we get wrong in what we just described?
2. What did we not ask about that matters?
3. What happens when this breaks, that we have not covered?
4. What do you track outside the system, and why?
5. Who else should we be talking to?

Question four earns its place every time. The shadow spreadsheet is always a requirement in disguise.

| ☐ |  |  |
| --- | --- | --- |
|  |  |  |
|  |  |  |
