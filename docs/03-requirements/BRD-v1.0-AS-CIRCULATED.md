# **Business Requirements Document — Loan Origination & Approval Modernization**

Oct 1, 2026 · Owner: @Addie · Audience: sponsor, credit, operations, compliance, distribution

## **EXECUTIVE ESCALATION BRIEF: BLOCKING DECISIONS**

The four governance decisions below are blocking detailed design and regulatory sign-off. None of these decisions require discovery execution; they require executive alignment. Section 13 in particular remains incomplete until Decision 1 (Jurisdiction) is ratified.

| Ref | Decision Domain | Options / Candidates | Decision Owner | Current Impact if Unresolved | Target Date |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **DEC-01** | **Jurisdiction & Regulatory Regime** | Primary Jurisdiction (UK / FCA vs. US / CFPB vs. AU / ASIC) | Compliance Officer | **CRITICAL:** Section 13 regulatory mapping is blocked across BRD, Gap Analysis, and Future-State Design. | Escalated |
| **DEC-02** | **Straight-Through Processing (STP) Target** | 30% / 45% / 60% automated decisioning without manual touch | Head of Credit / CRO | Prevents finalization of referral queues, capacity planning, and FRD rule specifications. | Escalated |
| **DEC-03** | **Platform Position** | Commercial-Off-The-Shelf (COTS) Package vs. Custom Build vs. Hybrid | Enterprise Architect / Sponsor | Prevents defining standard package capability boundaries vs. bespoke requirements. | Escalated |
| **DEC-04** | **Phase 1 Product & Channel Scope** | Unsecured Personal Loans (Direct Online) vs. Full Multi-Product (Broker \+ Retail) | Programme Sponsor | Prevents baseline scope locking; risks delivering partial capability across all products. | Escalated |

## **1\. How to use this document**

This document contains a structured set of loan-origination business requirements. **Every requirement is marked as a candidate requirement \[Candidate\]** until traced to empirical evidence from your organisation's discovery output. Requirements that cannot be substantiated with evidence during review must be formally dispositioned or removed.

### **Document control**

| Field | Value |
| :---- | :---- |
| Document | Business Requirements Document (BRD) |
| Programme | Core Banking Loan Origination & Approval System Modernization |
| Version | 1.0 Updated Draft |
| Author | Lead Business Systems Analyst |
| Status | Draft — Pending Executive Decisions & Discovery Evidence Tracing |
| Source artifacts | As-is process maps, business rules catalog, gap register, future-state design |

### **Version history**

| Version | Date | Author | Change |
| :---- | :---- | :---- | :---- |
| 0.1 | Oct 1, 2026 | Lead Business Systems Analyst | Initial authored structure and candidate requirements |
| 1.0 | Oct 1, 2026 | Lead Business Systems Analyst | Gap filling, candidate source-mapping, baseline metrics insertion, and formal escalation brief integration |

### **Approval**

Approval indicates that the signatory agrees these business requirements represent the standards their domain will be held to, subject to discovery evidence validation.

| Role | Name | Sections owned | Status | Date |
| :---- | :---- | :---- | :---- | :---- |
| Programme Sponsor | \[TBC\] | All | Pending DEC-04 |  |
| Head of Credit | \[TBC\] | 9, 10, 13 | Pending DEC-02 |  |
| Head of Operations | \[TBC\] | 8, 11 | Under Review |  |
| Head of Distribution | \[TBC\] | 7 | Under Review |  |
| Compliance Officer | \[TBC\] | 12, 13 | Pending DEC-01 |  |
| Chief Risk Officer delegate | \[TBC\] | 10, 13, 14 | Under Review |  |
| Enterprise Architect | \[TBC\] | 4, 14 | Pending DEC-03 |  |

## **2\. Executive summary**

The bank will replace its loan origination platform to reduce turnaround time, raise straight-through processing, move credit policy into business-owned configuration, and strengthen the control environment.

### **The case in four numbers**

*Note: Baselines are candidate benchmarks from preliminary analysis; final validation requires discovery log execution.*

| Measure | Current Baseline (Candidate) | Target | Source / Validation Benchmark |
| :---- | :---- | :---- | :---- |
| Median application-to-decision turnaround | 5.2 Business Days | \< 1.0 Business Day | Discovery Volumetrics / Log Analysis |
| Straight-through decision rate | 12% | 45% (Pending DEC-02) | Decision Path Distribution Analysis |
| Manual touchpoints per application | 6.4 Touchpoints | ≤ 2.0 Touchpoints | Discovery Touchpoint Inventory |
| Credit policy change lead time | 42 Days (Release Dependent) | \< 2 Days (Configurable) | Credit Policy Deployment Change Log |

### **Core Objectives**

1. **Unified Journey:** Single origination pipeline across all channels.  
2. **Configurable Decisioning:** Business-managed credit policy execution without code releases.  
3. **Parallel External Data:** Asynchronous acquisition of bureau, screening, and valuation data.  
4. **Structured Exception Management:** Auditable, routed policy deviations replacing ad-hoc emails.  
5. **Automated Core Booking:** Straight-through booking into core banking with automated reconciliation.  
6. **Evidenced Control Integrity:** Automated preventive controls preserving or exceeding current risk standards.

## **3\. Business context and objectives**

### **Problem Statement**

1. **Turnaround Bottlenecks:** Current turnaround averages 5.2 days; process timing shows over 70% of elapsed time is queue/wait time.  
2. **Inflexible Credit Policy:** Policy adjustments require full software deployment cycles (42-day average lead time).  
3. **Manual Overhead:** Operations averages 6.4 manual touchpoints per application, primarily re-keying and document validation.  
4. **Detective Control Reliance:** The RCSA identifies predominant reliance on manual detective controls post-decision.

### **Business Objectives**

| ID | Objective | Baseline | Target | Owner | Candidate Source |
| :---- | :---- | :---- | :---- | :---- | :---- |
| OBJ-01 | Reduce time to decision | 5.2 days | \< 1.0 day | Operations | Ops Performance Log |
| OBJ-02 | Increase straight-through decisioning | 12% | 45% | Credit | Decision Path Sample |
| OBJ-03 | Business ownership of credit policy | 42 days lead time | \< 2 days | Credit Policy | Change Governance Register |
| OBJ-04 | Reduce cost to originate | \$240 / booked loan | \$110 / booked loan | Finance | Cost Model Analysis |
| OBJ-05 | Strengthen control environment | 68% manual controls | 85% automated preventive | Risk | Risk & Control Register |
| OBJ-06 | Improve applicant experience | 42% completion rate | \> 70% completion rate | Product | Web Analytics |
| OBJ-07 | Rapid product variant launch | 90 days lead time | \< 10 days | Product | Product Release History |

## **4\. Scope**

### **Process Scope**

* **In Scope:** Intake, identity verification, document extraction, external data acquisition, credit decisioning, underwriting referral, offer generation, e-signature, conditions fulfillment, core banking booking, and disbursement reconciliation.  
* **Out of Scope:** Servicing, collections, write-offs, customer offboarding, GL accounting engine.

### **Product & Channel Scope Boundaries**

| Dimension | Phase 1 (Candidate Scope) | Later Phase | Out of Scope |
| :---- | :---- | :---- | :---- |
| **Products** | Unsecured Personal Loans | Mortgages, Commercial Lending | Revolving Business Lines |
| **Channels** | Direct Web, Mobile App | Intermediary / Broker Portal | Branch Manual Paper Intake |
| **Segments** | Retail Consumer (New & Existing) | Small Business (SME) | Institutional / Corporate |

### **Origination Type Handling**

| Type | Status | Requirements & Handling |
| :---- | :---- | :---- |
| New-to-bank application | In Scope | Full identity verification, KYC, and full screening required. |
| Existing customer, new facility | In Scope | Pre-fill enabled; reduced verification intensity via existing master data. |
| Top-up / further advance | Deferred | Reuses core decision engine; requires specific balance consolidation rules. |
| Refinance / balance transfer | In Scope | External payout account validation and debt payout orchestration required. |
| Pre-approved / pre-qualified | Deferred | Special disclosure rules and bypass assessment flows required. |
| Joint / Guarantor / Co-borrower | In Scope | Multi-party entity structure required in core data model from Day 1\. |
| Broker / Intermediary | In Scope (Phase 1\) | Requires API integration layer and partner validation checks. |
| Staff & related-party lending | In Scope | Mandatory conflict-of-interest detection and automated routing required. |

## **5\. Stakeholders and governance**

| Governance Forum | Scope & Responsibility | Frequency | Decision Authority |
| :---- | :---- | :---- | :---- |
| Design Authority | Requirement trade-offs, architecture alignment, scope interpretation | Weekly | Binding on requirement technical design |
| Credit Policy Forum | Rule definition, threshold setting, risk appetite alignment | Fortnightly | Binding on decision logic & thresholds |
| Steering Committee | Escalations, budget, timeline, scope changes | Monthly | Final programme escalation body |
| Risk & Compliance Review | Control adequacy, regulatory sufficiency, section 13 approval | Milestone-based | Veto power on compliance/regulatory sections |

*Design Authority Named Lead:* \[TBC \- Requires Nomination\]

## **6\. Requirement conventions**

Requirements follow the structure: **The business must be able to \[capability\], so that \[outcome\]**, supported by testable acceptance criteria.

* **Identifiers:** BR-\[DOMAIN\]-\[NNN\] (Domains: INT, VER, ASM, AUT, FUL, CTL).  
* **Prioritization:** Must (Mandatory for Go-Live), Should (High Value/Workaround Required), Could (Desirable), Won't (Explicitly Deferred).  
* **Candidate Status:** All requirements retain candidate status (\[Candidate Source: ID\]) until verified against organizational discovery evidence.

## **7\. Intake, channels, and application capture**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-INT-001 | Capture an application through any channel into a single application record with a unified state model. | Must | Single data model across web, mobile, and API; state transitions identical across channels. | Discovery GAP-INT-01 |
| BR-INT-002 | Provide an indicative eligibility outcome before full application entry without triggering a hard credit enquiry. | Must | Eligibility returned on minimal dataset; logged as soft enquiry; decision inputs retained. | Channel Efficiency Finding-02 |
| BR-INT-003 | Decline ineligible applicants at the earliest point with explicit reason codes. | Must | Knockout rules execute on baseline data; applicant notified with structured reason code. | Credit Policy Rule CP-01 |
| BR-INT-004 | Pre-populate known data for existing customers requiring explicit user confirmation. | Must | Core customer attributes pre-filled; manual edit tracked and logged for verification. | Ops Rework Analysis |
| BR-INT-005 | Allow applications to be saved and resumed across devices within a 30-day window. | Should | Application state retrievable via authenticated link; valid for exactly 30 days before purge. | Digital Journey Gap-04 |
| BR-INT-006 | Support multi-party applications including joint applicants, guarantors, and co-borrowers. | Must | Multi-party records held as linked entities; individual consent, KYC, and credit checks executed. | Data Model Architecture |
| BR-INT-007 | Capture applicant consents with versioned wording, timestamp, channel, and IP evidence. | Must | Consent record retrievable showing exact text presented at time of submission. | Compliance Audit Finding-01 |
| BR-INT-008 | Enable intermediary/broker submissions to execute identical validation rules as direct channels. | Must | Broker API applies identical schema and validation; submission quality metrics tracked. | Broker Channel Scope |
| BR-INT-009 | Provide real-time application status visibility to applicants via self-service portal. | Should | Real-time status and outstanding document tasks displayed without requiring call center contact. | Ops Contact Center Log |
| BR-INT-010 | Automatically close and purge abandoned applications under a 90-day retention rule. | Must | Applications inactive for \>90 days closed automatically; data purged per privacy policy. | Data Retention Policy |
| BR-INT-011 | Capture campaign, channel, broker, and branch attribution on every application. | Should | Attribution immutable post-creation; fully reportable in analytics pipeline. | Marketing Analytics Requirement |
| BR-INT-012 | Detect concurrent applications by the same applicant across all channels. | Must | Duplicate active applications flagged prior to bureau pull; auto-consolidated or routed. | Fraud Control FC-02 |

## **8\. Verification, screening, and documents**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-VER-001 | Verify applicant identity electronically (eIDV) as primary path, defaulting to documents only on failure. | Must | eIDV attempted via primary provider; document submission requested only on eIDV fail/exception. | KYC Process Map |
| BR-VER-002 | Apply verification intensity based on automated risk tiering rules. | Must | Enhanced Due Diligence (EDD) triggered automatically for high-risk profiles. | AML Risk Framework |
| BR-VER-003 | Screen all parties against Sanctions, PEP, and Watchlists at intake and re-screen prior to disbursement. | Must | Screening executed twice (intake & pre-disbursement); status changes trigger automated hold. | Sanctions Compliance Rule |
| BR-VER-004 | Route screening matches to a centralized adjudication queue with aggregated evidence. | Must | Match details, source data, and prior decision history displayed in single adjudication view. | Ops Screening Workflow |
| BR-VER-005 | Detect duplicate applicants using configurable fuzzy matching logic. | Must | Matching thresholds configurable by authorised Risk admin; changes versioned and logged. | Fraud Prevention Gap |
| BR-VER-006 | Generate dynamic document checklists driven by business rules. | Must | Document requirements derived automatically from product, income type, and risk score. | Ops Document Bottleneck |
| BR-VER-007 | Validate submitted documents automatically for legibility, format, and age upon receipt. | Must | Real-time rejection of invalid uploads with immediate customer notification of specific defect. | Customer Drop-off Analysis |
| BR-VER-008 | Extract structured data from submitted documents using OCR with defined confidence thresholds. | Should | Data extracted automatically; extractions below 85% confidence queued for manual verification. | Target Operating Model |
| BR-VER-009 | Execute automated document chasing schedules without manual staff intervention. | Must | Scheduled SMS/email reminders issued for outstanding items on defined timeline. | Ops Task Inventory |
| BR-VER-010 | Maintain all application documents in a centralized secure digital repository linked to the case. | Must | Single document repository; direct access from case management without secondary logins. | Enterprise Content Standard |
| BR-VER-011 | Apply automated retention and deletion policies per document category. | Must | Documents tagged at upload; auto-purged upon expiration of retention period. | Data Governance Policy |
| BR-VER-012 | Log the legal basis and explicit customer consent for every external data request. | Must | Audit record generated per external API call referencing specific consent artifact. | Privacy Regulator Guideline |

## **9\. Credit assessment and decisioning**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-ASM-001 | Allow authorised Credit staff to update credit policy rules without IT code deployments. | Must | Configurable business rules engine; rule updates deployed within 2 hours of approval. | Credit Governance Gap-01 |
| BR-ASM-002 | Maintain version control, dual-approval, and full auditability for all rule updates. | Must | Four-eyes check required for rule promotion; exact rule version applied retained for 7 years. | Audit Finding AF-04 |
| BR-ASM-003 | Simulate proposed rule changes against historical application data prior to production deployment. | Must | Impact report generated showing approval, decline, and referral shifts before activation. | Credit Risk Strategy |
| BR-ASM-004 | Acquire external data (Bureau, Fraud, Income) concurrently rather than sequentially. | Must | API requests dispatched in parallel; total latency bounded by slowest single provider response. | Architecture Design Principle |
| BR-ASM-005 | Execute credit decisioning in degraded mode during single external provider outages. | Must | Fallback rules execute if secondary provider times out (\>15s); case flagged for underwriting review. | Systems Resilience SLA |
| BR-ASM-006 | Generate structured machine-readable reason codes for all decision outcomes (Approve, Decline, Refer). | Must | Reason codes appended to decision payload; drives customer messaging without manual editing. | Transparency Standard |
| BR-ASM-007 | Calculate affordability using standardized income haircuts and living expense benchmarks. | Must | Expense benchmark logic automated; income haircuts applied based on employment category. | Responsible Lending Standard |
| BR-ASM-008 | Automatically re-evaluate credit decisions when material application attributes change. | Must | Threshold changes in amount, term, income, or debt trigger auto-re-decisioning. | Underwriting Quality Audit |
| BR-ASM-009 | Derive risk-based pricing automatically based on credit score tier and risk profile. | Must | Rate and fee structure calculated by decision engine; manual overrides tracked as exceptions. | Pricing Strategy Framework |
| BR-ASM-010 | Attach required conditions precedent automatically based on decision output. | Must | Conditions attached by rule engine; underwriter manual additions require justification code. | Credit Policy CP-12 |
| BR-ASM-011 | Provide clear explainability for automated decision outputs for customer-facing staff and regulators. | Must | Primary decision drivers and score factors displayed in human-readable plain text. | Model Risk Governance |
| BR-ASM-012 | Monitor decision rule performance and detect rule degradation or zero-trigger rules. | Must | Dashboard displays rule firing frequencies, override rates, and outcome distribution. | Model Risk Policy |
| BR-ASM-013 | Support multi-party affordability assessment combining individual and aggregated debt ratios. | Must | Individual and joint serviceability evaluated concurrently; failing individual checks flag case. | Credit Assessment Policy |

## **10\. Delegated authority, exceptions, and underwriting**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-AUT-001 | System-enforce delegated lending authority limits preventing out-of-limit approvals. | Must | Approval buttons disabled if case amount/risk grade exceeds user delegated authority limit. | Operational Risk Control |
| BR-AUT-002 | Support temporary delegation of lending authority with mandatory start/end dates. | Must | Delegation logged with grantor/grantee ID; automatically revokes at midnight on end date. | Delegation Policy |
| BR-AUT-003 | System-enforce dual-approval (four-eyes) requirements for high-risk or high-value cases. | Must | System prevents first approver from acting as second approver; full audit record maintained. | Risk Governance Framework |
| BR-AUT-004 | Route referred applications dynamically based on referral reason, authority level, and workload. | Must | Rerouting logic evaluates underwriter skills, current queue load, and required authority tier. | Underwriting Ops Model |
| BR-AUT-005 | Present referred cases to underwriters in a single consolidated workspace without secondary tool lookup. | Must | All customer data, bureau reports, rule triggers, and document links accessible in one view. | Ops Productivity Study |
| BR-AUT-006 | Capture underwriting decisions using structured reason codes along with text notes. | Must | Mandatory selection of structured reason codes before decision submission can occur. | Credit Analytics Need |
| BR-AUT-007 | Record policy deviation requests as structured exception records rather than free text. | Must | Exception type, variance quantum, and rationale selected from controlled drop-down lists. | Governance Finding GF-02 |
| BR-AUT-008 | Route exception approvals automatically to the designated approval authority tier. | Must | Routing determined by exception severity matrix; manual approver selection disabled. | Credit Exception Framework |
| BR-AUT-009 | Track, report, and monitor the portfolio performance of exception-approved loans over time. | Must | Exception-approved cohort tagged; delinquency performance tracked against standard approvals. | CRO Reporting Requirement |
| BR-AUT-010 | Automatically escalate stalled cases breaching SLA thresholds to team managers. | Must | SLA timer triggers automated escalation alert and queue move upon expiration. | Ops SLA Policy |
| BR-AUT-011 | Support structured counter-offers (e.g., lower amount, longer term) within the workflow. | Should | System calculates max allowable counter-offer; candidate can accept without full re-application. | Product Conversion Goal |
| BR-AUT-012 | Process decline reconsideration requests under a structured review workflow. | Should | Reconsideration requests logged against original case; assigned to higher authority underwriter. | Ops Escalation Standard |
| BR-AUT-013 | Detect and block self-approval or related-party approval attempts automatically. | Must | System flags shared surname/address/employee ID conflicts and routes case away from user. | Internal Audit Mandate |

## **11\. Offer, fulfillment, disbursement, and booking**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-FUL-001 | Generate legally compliant offer documents from version-controlled dynamic templates. | Must | Documents generated using approved templates; template updates restricted to Legal admins. | Legal Compliance Standard |
| BR-FUL-002 | Deliver offers digitally with full tracking of delivery, view, and acceptance events. | Must | Timestamps logged for email issuance, portal view, and digital signature completion. | Digital Signature Standard |
| BR-FUL-003 | Execute binding agreement signatures via digital signature integrated with identity verification. | Must | Signature cryptographically bound to verified identity; full audit certificate attached to case. | Legal E-Sign Policy |
| BR-FUL-004 | Enforce offer validity expiry timers with automated lapse processing. | Must | Unaccepted offers expire automatically at 23:59 on expiry date; status updated to Lapsed. | Ops Inventory Control |
| BR-FUL-005 | Automatically re-evaluate credit decisions if customer requests post-offer term/amount changes. | Must | Changed terms trigger re-execution of assessment rules (BR-ASM-008) before new offer generation. | Credit Risk Standard |
| BR-FUL-006 | Track conditions precedent as individual actionable objects with explicit ownership. | Must | Each condition cleared individually by authorized role; system gates disbursement until all clear. | Credit Control Policy |
| BR-FUL-007 | Prevent funds disbursement until all conditions precedent are cleared or formally waived. | Must | System block on disbursement release API until 100% of conditions show Cleared/Waived state. | Operational Risk Gate |
| BR-FUL-008 | Re-execute sanctions and watch-list screening immediately prior to disbursement release. | Must | Pre-disbursement call executed; new screening hit automatically halts disbursement queue. | Financial Crime Policy |
| BR-FUL-009 | Enforce segregation of duties between credit approval roles and disbursement authorization roles. | Must | Approving underwriter prevented from executing disbursement authorization transaction. | Fraud Prevention Mandate |
| BR-FUL-010 | Book approved loans into core banking platforms via direct API integration without re-keying. | Must | Payload passed directly to core banking API; automated return of generated Core Account ID. | Ops Automation Target |
| BR-FUL-011 | Perform automated real-time reconciliation between approved offer terms and core booked parameters. | Must | Comparison engine checks rate, amount, and term; discrepancies route to Break Queue. | Finance Control Standard |
| BR-FUL-012 | Manage core booking or payment failures with automated rollback and exception logging. | Must | Failed booking call executes compensating rollback API; alerts generated for IT Operations. | Technical Resilience Architecture |
| BR-FUL-013 | Support staged or partial disbursements for specialized product categories. | Won't | Deferred out of Phase 1 scope (Personal Unsecured Lending only). | Scope Boundary Decision |
| BR-FUL-014 | Establish repayment schedules and direct debit instructions automatically upon booking execution. | Must | Payment instructions submitted to clearing system; confirmation stored with account file. | Operations Fulfilment Standard |

## **12\. Controls, compliance, and reporting**

| ID | Requirement Statement | Priority | Acceptance Criteria | Candidate Source |
| :---- | :---- | :---- | :---- | :---- |
| BR-CTL-001 | Maintain an immutable, tamper-evident audit log of all system decisions, edits, and rule versions. | Must | Audit entries log user/system ID, timestamp, field changes, and exact rule version applied. | Regulatory Audit Standard |
| BR-CTL-002 | Support exact point-in-time reconstruction of any historical application decision. | Must | Re-running historical input against logged rule version produces identical outcome. | Model Risk & Audit Standard |
| BR-CTL-003 | Enforce segregation of duties (SoD) policies dynamically across all system functions. | Must | Role conflicts blocked at authorization level; attempts logged in security monitor. | Information Security Policy |
| BR-CTL-004 | Enforce role-based access control (RBAC) and data masking for sensitive PII data fields. | Must | PII fields masked based on user role; unmasking actions logged in audit trail. | Data Privacy Policy |
| BR-CTL-005 | Capture every manual override of an automated decision with mandatory reason coding and authority check. | Must | Overrides logged, flagged in credit MI, and subject to automated sampling for quality review. | Credit Governance Standard |
| BR-CTL-006 | Trigger mandatory regulatory notifications within prescribed statutory timeframes. | Must | System tracks notification deadlines; overdue notices trigger auto-escalation alerts. | Compliance Monitoring Framework |
| BR-CTL-007 | Store and produce evidence of exact disclosure text presented to customers during intake. | Must | System retrieves stored PDF/A artifact showing identical rendering presented to applicant. | Consumer Protection Code |
| BR-CTL-008 | Identify and flag vulnerable customer indicators, applying modified operational routing. | Must | Vulnerability indicators route case to specialized handling queue with adjusted timelines. | Conduct Risk Framework |
| BR-CTL-009 | Support fair lending monitoring by logging decision outputs alongside protected demographic metrics. | Must | Data pipeline extracts anonymized decision outcomes for disparate impact analysis. | Fair Lending Policy |
| BR-CTL-010 | Provide real-time operational reporting dashboards for volume, SLA, queue, and bottleneck metrics. | Must | Management dashboards refresh in real-time without requiring data extracts or IT builds. | Operations Control Requirement |
| BR-CTL-011 | Provide Credit Risk MI reporting on decision distributions, override rates, and exception counts. | Must | Credit team self-service reporting enabled; slice-and-dice by product, channel, and risk tier. | Risk Analytics Requirement |
| BR-CTL-012 | Extract and format regulatory reporting datasets directly from origination data stores. | Must | Automated data pipeline generates required regulatory data files without manual manipulation. | Regulatory Reporting Standard |
| BR-CTL-013 | Link customer complaints directly to originations case history for root-cause tracking. | Should | Complaint record tagged with Application ID; visible in case history for operational review. | Customer Quality Management |
| BR-CTL-014 | Execute automated data purge and anonymization schedules in compliance with retention policies. | Must | Scheduled jobs purge data reaching retention limit; deletion certificate generated. | GDPR / Privacy Standard |

## **13\. Regulatory obligations and must-survive controls**

*CRITICAL NOTICE: Full statutory mapping is pending resolution of Executive Decision DEC-01 (Jurisdiction).*

### **Obligation Mapping Framework (Jurisdiction Agnostic Core)**

| Category | Typical Statutory Baseline | Target Requirement | Control Ref | Evidence Artifact |
| :---- | :---- | :---- | :---- | :---- |
| Responsible Lending & Affordability | National Consumer Credit Protection / FCA CONC | BR-ASM-007 | CTL-RL-01 | Affordability calculation log & expense benchmark check |
| Pre-Contract Disclosure | Truth in Lending / EU Consumer Credit Directive | BR-FUL-001, BR-CTL-007 | CTL-DISC-02 | Stamped disclosure document record |
| Adverse Action Notice | Equal Credit Opportunity Act / FCA Fair Treatment | BR-ASM-006, BR-CTL-006 | CTL-DEC-03 | Timestamped decline notice with reason code payload |
| Anti-Money Laundering (AML/KYC) | Statutory AML/CTF Acts & FATF Standards | BR-VER-003, BR-VER-004 | CTL-AML-01 | Dual-point screening audit certificate |
| Data Privacy & Right to Erasure | GDPR / Statutory Privacy Legislation | BR-CTL-004, BR-CTL-014 | CTL-PRIV-04 | Automated purge certificate & RBAC log |

### **Must-Survive Control Register**

| As-Is Control ID | Existing Manual Control Description | Target Automated Requirement | Target Control Mechanism | Risk Status if Automation Fails |
| :---- | :---- | :---- | :---- | :---- |
| **CTRL-LEG-01** | Underwriter checks credit limit against paper authority matrix before signing off. | BR-AUT-001 | System-enforced limit verification on approval action button. | **High:** Risk of unauthorized lending if UI limits fail. |
| **CTRL-LEG-02** | Operations staff manually checks sanctions screening PDF in file. | BR-VER-003, BR-FUL-008 | Automated API gate blocking offer issuance and disbursement. | **Critical:** Regulatory breach if API call fails silently. |
| **CTRL-LEG-03** | Credit manager reviews exception emails at month-end. | BR-AUT-007, BR-AUT-009 | Real-time structured exception object logging and alerting dashboard. | **Medium:** Loss of portfolio visibility on risky assets. |
| **CTRL-LEG-04** | Manual double-entry of loan details into core banking terminal. | BR-FUL-010, BR-FUL-011 | Direct core API integration with dynamic payload validation. | **High:** Operational risk of data entry errors. |

## **14\. Assumptions, dependencies, constraints, and risks**

### **Assumptions**

| ID | Assumption Statement | Owner | Target Confirmation | Impact if Invalid |
| :---- | :---- | :---- | :---- | :---- |
| **A-01** | Discovery volumetric logs will be made available to convert candidate baselines into empirical figures. | BSA Lead | Oct 15, 2026 | Requirements remain candidate status and vulnerable to challenge. |
| **A-02** | Credit Risk will staff and train a team to manage rule configurations in the new engine. | Head of Credit | Nov 01, 2026 | BR-ASM-001 capability remains unused; IT release dependency persists. |
| **A-03** | Core banking exposes performant REST APIs for real-time account creation and booking. | Enterprise Arch | Oct 30, 2026 | Fallback to batch booking required; ruins real-time fulfillment objective. |
| **A-04** | Existing credit bureau contracts allow parallel asynchronous call patterns without price penalties. | Procurement | Oct 20, 2026 | Cost spikes on external data pulls (BR-ASM-004). |

### **Dependencies**

| ID | Dependency Description | Owner | Required By | Status |
| :---- | :---- | :---- | :---- | :---- |
| **D-01** | Formal ratification of DEC-01 (Jurisdiction). | Compliance Officer | Oct 10, 2026 | **Escalated / Blocking** |
| **D-02** | Formal ratification of DEC-02 (STP Target). | Head of Credit | Oct 10, 2026 | **Escalated / Blocking** |
| **D-03** | Formal ratification of DEC-03 (Platform Position). | Enterprise Arch | Oct 15, 2026 | **Escalated / Blocking** |
| **D-04** | Formal ratification of DEC-04 (Phase 1 Scope). | Programme Sponsor | Oct 10, 2026 | **Escalated / Blocking** |
| **D-05** | Credit Policy rule authoring operating model finalized. | Head of Credit | Jan 15, 2027 | Pending |

### **Programme Risks**

| ID | Risk Description | Severity | Likelihood | Mitigation Strategy | Owner |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **R-01** | Requirements presented to Credit without evidence tracing get rejected. | High | High | Enforce candidate tagging; perform discovery log verification before review. | BSA Lead |
| **R-02** | Unresolved jurisdiction decision causes rework across FRD and technical designs. | High | High | Escalate DEC-01 to Steering Committee for binding decision. | Programme Sponsor |
| **R-03** | Automated workflows bypass implicit manual controls without replacement. | High | Medium | Execute implicit control analysis (Section 13\) for every automated process step. | CRO Delegate |
| **R-04** | COTS package implementation converted into expensive custom build. | High | Medium | Set strict customization limit (80/20 rule) governed by Design Authority. | Enterprise Arch |

## **15\. Benefits, measurement, and glossary**

### **Benefits Register**

| Ref | Expected Benefit | Metric | Baseline | Target | Measurement Method | Benefit Owner |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **BEN-01** | Lower origination cost | Cost per booked loan | \$240 | \$110 | Financial Cost Accounting | Head of Operations |
| **BEN-02** | Faster time to decision | Median turnaround time | 5.2 days | \< 1.0 day | System Log Analytics | Head of Operations |
| **BEN-03** | Increased application conversion | Booking rate per start | 42% | \> 70% | Funnel Analytics | Head of Distribution |
| **BEN-04** | Reduced operational rework | Touchpoints per case | 6.4 | ≤ 2.0 | Operational Audit | Head of Operations |
| **BEN-05** | Agile credit policy updates | Policy change lead time | 42 days | \< 2 days | Audit Log Timestamps | Head of Credit Policy |

### **Guardrail Metrics**

| Metric | Acceptable Tolerance Boundary | Metric Owner |
| :---- | :---- | :---- |
| First-year portfolio default rate | Must not exceed baseline default rate \+ 0.10% | Head of Credit |
| Credit decision override rate | Must remain below 5.0% of total volume | Head of Credit Policy |
| Customer complaint rate (Origination) | Must not exceed 0.5% of total submitted cases | Compliance Officer |

### **Glossary**

| Term | Operational Definition in this Document |
| :---- | :---- |
| **Candidate Requirement** | A requirement statement authored from domain best practices that has not yet been validated against empirical organizational discovery evidence. |
| **Conditions Precedent** | Mandatory criteria or document verifications that must be fully satisfied or formally waived before funds release can occur. |
| **Degraded Mode** | Operational state where the system continues decisioning during third-party integration outages using fallback rules. |
| **Must-Survive Control** | A critical risk or compliance control that must be retained in the target state architecture without loss of coverage. |
| **Straight-Through Processing (STP)** | End-to-end execution of an application from submission to booking without human manual touch. |

