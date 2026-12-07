# Ceremony Facilitation Kit — Refinement, Sprint Planning, Defect Triage

Nov 5, 2026 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Read this first

### One of these three is runnable now

| Ceremony | Status | Why |
| --- | --- | --- |
| **Backlog refinement** | **Runnable** | 67 stories and 2 spikes exist. They need splitting, sizing and readying. Real work, available today. |
| Sprint planning | Blocked on DEC-03 | Platform position decides whether sprints are even the right rhythm. See below. |
| Defect triage | Premature | Nothing is built. System test has not started. There are zero defects to triage. |

This kit covers all three, because the second and third become runnable and you will want them designed before they do. But if you schedule a defect triage meeting next week, nobody will have anything to bring.

### Why sprint planning depends on DEC-03

DEC-03 — package, custom build, or hybrid — has been open since 1 October. It is not just a procurement question; it decides the delivery rhythm.

- **Custom build:** sprints are right. Stories, velocity, sprint goals, the whole apparatus.
- **Package (COTS):** usually not. Package implementations run configure → vendor workshop → test → refine, on the vendor's cadence, with their consultants. Forcing scrum ceremonies onto that produces meetings that look agile and decide nothing. The backlog becomes a configuration register, and "sprint planning" becomes a status call.
- **Hybrid:** both, on different tracks, and the hardest to run.

Designing sprint planning before this is answered means designing a ceremony that may not apply. The design in sections 5 and 6 assumes custom or hybrid; section 6 flags what changes under a package.

### There is no named engineering or QA team

Across every task in this programme so far, no delivery team has been named. No scrum master, no dev lead, no QA lead, no engineers. You cannot facilitate the ceremonies of a team that does not exist.

If the team is being stood up, this kit is the right preparation. If it already exists and simply has not been introduced to you, that is its own problem — a BA who has not met the team is a BA whose stories will be wrong.

### The role question nobody has asked

Facilitating sprint planning is normally a scrum master or delivery manager job. The BA owns backlog **content**; refinement is genuinely yours. Sprint planning and defect triage are not.

If you are being asked to facilitate all three, one of two things is true:

1. **There is no scrum master.** That is a staffing gap, and absorbing it quietly means it never gets filled.
2. **Role boundaries have not been set.** Which means you will be held accountable for delivery outcomes you do not control.

Either way it is worth a conversation before you start running the meetings. Section 1 sets out where the BA's authority genuinely lies in each ceremony, which is the basis for that conversation.

### What this kit is

Agendas, running orders, decision rules, and the specific arguments that will come up in **this** programme — the 13-point stories that need splitting, the enabler sequencing, the descoping proposal that will arrive for EP-04. It is not a general guide to agile ceremonies; those exist and are better written. It is the part that depends on knowing this backlog.

## 1. Ceremony ownership

### Who owns what

| Ceremony | Facilitates | Decides | BA's role |
| --- | --- | --- | --- |
| Backlog refinement | BA or scrum master | Product owner on priority; team on size | **Owner.** You bring the stories, answer the questions, record the outcomes |
| Sprint planning | Scrum master | Team on commitment; PO on goal | **Contributor.** Present and clarify; do not commit on the team's behalf |
| Defect triage | Test lead or scrum master | Triage chair on severity and routing | **Contributor.** Classify findings; rule on whether behaviour matches specification |

### Where your authority genuinely lies

**You decide what a requirement means.** When the team asks "should it do X or Y", that is yours, within the approved BRD and FRD. Where the documents are silent or contradictory, you decide and record it, or you escalate to the design authority — you do not let the developer decide informally.

**You decide whether a finding is a defect.** System behaviour against specification is a BA call. Not the developer's, not the tester's.

**You do not decide size.** Ever. Section 3 covers why, and the harm it does when a BA puts numbers in front of a team.

**You do not decide commitment.** How much the team takes into a sprint is the team's judgement about its own capacity. A BA who pushes scope into a sprint owns the overrun.

**You do not decide priority.** That is the product owner's, informed by the gap register's impact scoring. If there is no product owner — and none has been named — that is another staffing gap worth raising alongside the scrum master one.

### The three roles that have not been named

| Role | Needed for | Consequence if absent |
| --- | --- | --- |
| Scrum master / delivery manager | Sprint planning, impediment removal, cadence | The BA absorbs it and stops doing analysis |
| Product owner | Priority, scope trade-offs, sprint goal | Priority defaults to whoever argues hardest |
| QA lead | Test strategy, defect triage, system test exit | UAT entry criteria have nobody to verify them |

The third is the one with a dated consequence. UAT entry criterion E-01 requires system test to be formally complete with its exit criteria met, verified by a test lead. There is no test lead. That criterion currently cannot be signed by anyone.

### A practical note on facilitating something you also own

In refinement you are both the facilitator and the person whose work is being questioned. That is workable but needs discipline: when someone challenges a story, your job in that moment is to understand the challenge, not to defend the story. If you find yourself explaining why the story is fine more than twice in a session, hand facilitation to someone else for the rest of it.

## 2. Backlog refinement

### Cadence and shape

| Setting | Value | Reason |
| --- | --- | --- |
| Frequency | Weekly | Fortnightly lets the ready backlog run dry; daily is unsustainable |
| Duration | 90 minutes, hard stop | Past 90 minutes the room stops thinking and starts agreeing |
| Throughput | 6–10 stories per session once warmed up | Fewer means the stories arrived unready |
| Horizon | Two sprints of Ready work maintained | One sprint is too thin to absorb a surprise |

### Who attends

| Attendee | Why |
| --- | --- |
| BA (you) | Owns the stories; answers intent questions |
| Product owner | Priority calls; trade-off decisions |
| Dev lead or architect | Feasibility, dependencies, splitting |
| QA lead | Testability, scenario gaps, test data needs |
| 2–3 engineers, rotating | The people who will build it |

The whole team does not need to sit through every story. Rotating two or three engineers keeps the cost down while still getting build-level scrutiny. The counter-argument is that whole-team attendance builds shared context and avoids surprises at planning; both positions are defensible. Pick one deliberately rather than drifting, and if you rotate, make sure the rotation is actually a rotation.

### Agenda

| Time | Item |
| --- | --- |
| 0:00–0:05 | Carry-over: stories parked last week, now answered |
| 0:05–0:15 | New stories introduced — one minute each, no discussion |
| 0:15–1:05 | Work the stories: question, clarify, split, size |
| 1:05–1:20 | Definition of Ready check on anything targeting the next sprint |
| 1:20–1:30 | Open questions, owners, dates; confirm next week's candidate list |

### The Definition of Ready is the gate

A story does not enter a sprint until every item holds. This list is from the stories pack; it is repeated here because the refinement session is where it gets enforced.

- [ ] Traces to at least one approved FR
- [ ] Business rules referenced by ID, not restated
- [ ] All scenarios written, including negative ones
- [ ] Dependencies identified and sequenced or resolved
- [ ] Any external interface it needs is available in the test environment
- [ ] Test data requirements stated
- [ ] Control IDs identified where it carries one
- [ ] Sized by the team
- [ ] No open question that would change what gets built
- [ ] Small enough to finish within one sprint

### Enforcing the gate when the sprint looks thin

The pressure arrives in week three: planning is tomorrow, the Ready backlog is short, and somebody proposes pulling in a story that fails two of the checks because "we can sort it out during the sprint."

That trade is always offered as a small one and is never small. The analysis cost does not disappear — it moves into the sprint, where it interrupts people who are building, and it arrives without the people who could answer it. The result is a story that carries over, and a team that concludes estimation is unreliable.

The honest alternative is a lighter sprint. A team that commits to less and finishes it produces a usable velocity figure; a team that commits to more and carries over produces nothing anyone can plan with.

### What you do before the session, not during it

Refinement is for questions, not authoring. If the session is spent writing acceptance criteria on a screen share, the stories were not ready to be refined.

Before each session: candidate stories written to the format in the stories pack, scenarios drafted including negatives, dependencies mapped, known open questions listed with the person who can answer them. The session's job is to find the questions you did not think of.

## 3. The first estimation workshop

This is the one session in the whole kit with a specific trap in it, and the trap is you.

### The provisional sizes must stay hidden until session 2

The stories pack carries provisional relative sizes. They are a BA's ranking against a published ladder, not story points. Story points only mean something once a team has calibrated its own scale against its own history.

If you show those numbers before the team estimates, three things follow. The team anchors on them instead of discussing the work, which destroys the only real benefit of estimating. Velocity becomes meaningless, because it is measured against a scale nobody calibrated. And when delivery runs long, the estimates get blamed on you.

Keep them in a separate Jira field. Reveal in session 2, where the divergences are the output.

### Session 1 — calibrate (90 minutes)

| Time | Item |
| --- | --- |
| 0:00–0:15 | What a point is and is not. Relative effort, this team, this scale. Not hours. |
| 0:15–0:40 | The team picks its own reference stories for 1, 3, 5 and 8 from work it has done or can clearly imagine |
| 0:40–1:20 | Estimate 15–20 stories sampled across all eight epics, including at least three you expect to be contentious |
| 1:20–1:30 | Record the anchors visibly; they get used every session from here |

Use planning poker: everyone reveals at once, and the high and low estimators explain before any re-vote. The explanation is the output; the number is a by-product. A room that converges instantly on every story is a room that is not thinking.

### Session 2 — compare (60 minutes)

Now reveal the provisional sizes. Investigate every divergence of more than one ladder step. Each one means something specific:

| Divergence | Usually means |
| --- | --- |
| Team higher than provisional | Complexity the analysis missed — the most valuable finding |
| Team lower than provisional | The story is ambiguous and the team read it narrowly |
| Wide spread within the team | Two people are building different things in their heads |

All three are cheap to find here and expensive to find in a sprint. Record the reasoning on contentious stories; in three months "we said 8 because we assumed the API was documented" is the note that explains an overrun.

### Session 3 onward

With the ladder calibrated the rest goes quickly — 20 to 30 stories per 90 minutes once the team is warm. Fold estimation into the normal refinement agenda rather than keeping it as a separate ceremony.

### Your conduct in the room

**Do not vote.** You answer questions about intent. A BA voting anchors the room on the person who wrote the story.

**Timebox each story to three minutes.** Longer means the story is unclear, which is a Definition of Ready failure rather than an estimation problem. Park it, fix it, bring it back.

**Watch for the unspoken 13.** Teams under schedule pressure size large stories as 8 to avoid the splitting conversation. If discussion runs long and the story lands on 8, probe it.

**Never convert points to days in the room.** The moment someone does, estimation becomes commitment and every subsequent number inflates defensively.

### If someone asks for a date before the team exists

The arithmetic in the stories pack — roughly 580 provisional points, 13 to 19 sprints — is a planning range, not a forecast. Quote it as a range with the assumptions attached, and say plainly that it is replaced after three sprints of real velocity. A single number produced before a team exists will be treated as a commitment no matter how it is labelled.

## 4. What this backlog needs first

### Correction: there are 18 stories sized 13, not 7

The stories pack says "seven stories above are sized 13." Counting the epic tables, the real figure is **18**. That is my arithmetic error and it matters here, because splitting is refinement's heaviest work and 18 is several sessions, not one.

| Epic | Stories at 13 |
| --- | --- |
| EP-01 Capture | US-CAP-007 |
| EP-02 Verification | US-VER-001, US-VER-006 |
| EP-03 Acquisition and decisioning | US-ACQ-001, US-ACQ-003, US-DEC-001 |
| EP-04 Rule configuration | US-RUL-001, US-RUL-004 |
| EP-05 Underwriting | US-UWR-002, US-UWR-003, US-UWR-005 |
| EP-06 Offer and conditions | US-OFR-004, US-OFR-007 |
| EP-07 Disbursement | US-DSB-003, US-DSB-004, US-DSB-005 |
| EP-08 Controls | US-CTL-001, US-CTL-003 |

The same pack also states 68 stories in its epic table; the actual total is 67 plus 2 spikes. Both errors should be corrected in that document before it is used for planning.

### Do not split all 18

Split on the just-in-time principle: a 13 two sprints away stays a 13. Split the ones entering the next two sprints, and leave the rest shaped but whole, so the team sees the real size when they get there.

Two of them should not be split at all:

| Story | Why it stays whole |
| --- | --- |
| US-CTL-001 Audit store | Splitting an immutable audit store leaves a half-built one. Everything else depends on it. |
| US-CTL-003 Role model | Splitting "block self-approval" from "block conflicting role assignment" ships a control that depends on nobody noticing |

The general rule from the stories pack holds: if a split produces an increment that would be unsafe in production, carry the larger story instead.

### Sequence the spikes before the epics that depend on them

| Spike | Must report before | Why |
| --- | --- | --- |
| SPIKE-02 Rule engine configurability | EP-04 is sized | "Configurable" from a vendor and from an implementation consultant mean different things. The finding may change the epic. |
| SPIKE-01 Core banking failure behaviour | EP-07 is sized | If there is no idempotency or query-by-reference, the booking design changes to reconciliation-first and EP-07 grows substantially |

Sizing EP-04 or EP-07 before these report is guessing, and the guess will be quoted back as a commitment. Put both spikes in the first sprint.

### Enablers first or retrofit later

US-CTL-001 (audit store) and US-CTL-003 (role model) are prerequisites for the Definition of Done on every other story. Anything built before them either carries no audit trail or carries one that must be retrofitted at several times the cost.

This has a visible consequence worth pre-briefing: **sprints 1 and 2 produce almost nothing demonstrable.** Two enablers, two spikes, and infrastructure. Stakeholders expecting a working screen at the first review will conclude the team is slow. Say so in advance.

### Stories blocked on open decisions

| Blocked | By | Effect in refinement |
| --- | --- | --- |
| All of EP-04 | SPIKE-02 and DEC-03 | Can be shaped, cannot be sized |
| All of EP-07 | SPIKE-01 and assumption A-03 | Can be shaped, cannot be sized |
| US-OFR-004 e-signature | Assumption A-05, Legal | Size changes from 13 to 8 if e-signature is sufficient everywhere in scope |
| Every decisioning rule story | Business rules catalog | Cannot be written at all; the catalog does not exist |
| US-CAP-003 soft search | Bureau test account (B-2) | Can be built; cannot be accepted |

Bring these to refinement as blocked, visibly. A backlog that hides its blockers produces a sprint that discovers them.

### A concrete first four sessions

| Session | Content |
| --- | --- |
| 1 | Estimation calibration (section 3), sampling across all epics |
| 2 | Reveal provisional sizes, investigate divergences, record reasoning |
| 3 | Ready the sprint-1 candidates: both enablers, both spikes, US-CAP-001, US-CAP-002 |
| 4 | Split the EP-01 and EP-02 thirteens entering sprint 2; confirm blocked list with owners and dates |

## 5. Sprint planning

Assumes custom or hybrid delivery. Section 6 covers what changes if DEC-03 comes back as a package.

### Structure

Two parts, deliberately separated. Collapsing them into one meeting is how planning becomes a two-hour status call.

| Part | Duration | Question | Who |
| --- | --- | --- | --- |
| Part 1 — What | 60 min | What will this sprint deliver, and why that? | PO, BA, whole team |
| Part 2 — How | 60–90 min | How will we build it? | Team. BA available, not presiding |

For a two-week sprint, two to two and a half hours total. If it routinely runs longer, the backlog was not ready.

### Part 1 agenda

| Time | Item |
| --- | --- |
| 0:00–0:10 | Carry-over from last sprint: what and why |
| 0:10–0:20 | Capacity for this sprint — real, not nominal |
| 0:20–0:30 | Proposed sprint goal, from the PO |
| 0:30–0:55 | Walk the candidate stories; team pulls until capacity is met |
| 0:55–1:00 | Confirm the commitment and restate the goal |

### Capacity is not headcount times days

The most common planning error is treating six engineers over ten days as sixty days of capacity. Subtract, every sprint:

- Public holidays and booked leave
- Support rota and production duty
- Ceremony time, including these meetings
- Onboarding drag for anyone new
- Later in the programme: UAT support, which is substantial and routinely unplanned

What remains is usually 60 to 70% of the nominal figure. A team planning at 100% misses every sprint and learns nothing from the misses.

### The sprint goal is one sentence

A goal is a sentence someone outside the team can understand and that the sprint review can demonstrate. "Complete the twelve stories in the sprint backlog" is not a goal; it is a list.

Good goals for this backlog look like: *an application can be captured through the canonical service and its every state change is audited*. Or: *credit policy can be changed by Credit and the change is versioned, approved by a second person, and simulated before activation*.

If you cannot write that sentence, the sprint has no coherent theme and the review will have nothing to show. That is a signal to re-pick the stories, not to skip the goal.

### Part 2 — the team's meeting

Task breakdown, design decisions, dependency sequencing. Your role is to be reachable, not to run it. The failure mode is a BA who stays in the room and starts answering design questions, which both slows the team and quietly moves design accountability onto you.

Stay for the first fifteen minutes in case intent questions surface, then leave unless asked to stay.

### Control-carrying stories cannot be traded mid-sprint

The stories pack puts a `carries control` field on each story. It earns its place here.

When a sprint runs tight, something gets dropped. If the dropped story carries a regulatory control, that is not a team decision — it needs Compliance. The field makes this visible at the moment the trade is being proposed, rather than at UAT when the control has no test and no evidence.

State the rule once, at the first planning session: **a story carrying a control is descoped only with Compliance, never in a sprint trade-off.**

## 6. The arguments that will come up

Each of these will be proposed, reasonably, usually when the schedule tightens. Decide your position now while it is abstract.

| Proposal | The argument you will hear | Your answer |
| --- | --- | --- |
| Defer EP-04 rule configuration | "Credit can't use it yet anyway" — see A-02 | True, and it is the programme's main long-term value. Deferring it is a sponsor decision with a recorded rationale, not a sprint trade. |
| Add audit logging later | "It's not user-visible, it's slowing us down" | It is in the Definition of Done on every story. Retrofitting costs several times more and leaves a window with no trail. |
| Make audit writes asynchronous | "Synchronous writes hurt throughput" | That is a design change requiring Compliance sign-off, not an optimisation. It breaks BR-CTL-001 and UAT-CTL-002 fails. |
| Start building before the rules catalog exists | "We can hard-code the rules for now and externalise later" | Hard-coded rules do not get externalised later. The whole business case for EP-04 evaporates. |
| Skip the spikes, estimate from experience | "We've integrated with core banking before" | Not with this one. SPIKE-01 answers whether idempotency exists, and that changes the design, not just the number. |
| Commit at full nominal capacity | "We need to show progress" | A missed sprint shows less progress than a smaller one met. The first three sprints set the velocity baseline. |
| Pull an unready story in | "We'll sort the details during the sprint" | The analysis cost moves into the sprint without the people who can answer it. Take a lighter sprint. |
| Treat velocity as a target | "Last sprint was 34, let's aim for 40" | Velocity is a measurement. Made a target, it gets met by inflating estimates and nothing else changes. |

### If DEC-03 comes back as a package

Most of section 5 does not apply, and continuing to run it anyway is the error to avoid.

| Element | What it becomes |
| --- | --- |
| Sprint planning | A configuration planning session on the vendor's cadence |
| The backlog | A configuration register plus a fit-gap log, not a story backlog |
| Story points | Usually meaningless; configuration effort does not estimate the same way |
| The team | Includes vendor consultants, who are not yours to plan |
| Refinement | Still applies — the requirements still need readying, and the fit-gap still needs working |

The part of this kit that survives a package decision intact is refinement. That is another reason to start there.

### The conversation worth having with the sponsor now

What happens when a story carrying a regulatory control cannot be completed before the planned go-live date. Agree the answer while it is hypothetical — it blocks, and the date moves — and get it recorded.

Agreeing it in the final week, with the date in the room and the sponsor under pressure, is a different conversation, and you will be the one having it.

## 7. Defect triage — two phases

Nothing to triage yet. Nothing is built, system test has not started, UAT has not started. Design it now; schedule it when the first build lands.

When it does start, it is two different meetings with different attendees, severity meanings and urgency. Running one process across both is how UAT triage gets flooded with build defects.

|  | Build phase (system test) | UAT phase |
| --- | --- | --- |
| Raised by | Testers, developers | Business users |
| Volume | High | Should be low; high means entry criteria were waived |
| Chair | QA lead | UAT lead with delivery lead |
| Attendees | QA lead, dev lead, BA | UAT lead, delivery lead, BA, domain owner on call |
| Cadence | Daily, 20 min | Daily, 30 min, timeboxed |
| Severity 1 means | Blocks testing | Blocks testing, **or a control or obligation fails, or money moves wrongly** |
| Fix window | Within the sprint | Before UAT continues in that area |
| Cost of delay | A tester is idle | A scarce business participant is idle, and their time is booked |

### Build-phase triage

Short and mechanical. Severity, owner, sprint-or-backlog, and whether it is a defect at all. Most build-phase defects need no discussion; the meeting exists for the ones that do.

The BA's job here is narrow and important: **does the behaviour match the specification?** If yes, it is not a defect, whatever anyone's preference. If the specification is wrong, that is a change request. Section 8 has the classification table.

### UAT-phase triage

Different stakes. A blocked UAT case means a business participant who was released for specific weeks is sitting idle, and that time does not come back. Blocking defects get same-day attention or the schedule slips.

The severity definitions tighten: any control or regulatory failure is severity 1 regardless of apparent scale. A masking gap in one report is S1. An audit record missing a rule version is S1. These are not judgement calls, and the triage chair does not get to downgrade them because the fix looks small.

### The escalation to agree in advance

An S1 control defect that cannot be fixed before the planned go-live date blocks go-live. That is exit criterion X-02 and it carries no tolerance.

Get this recorded with the sponsor before triage starts, not during the week it happens.

### What to prepare now

| Artifact | Purpose |
| --- | --- |
| Severity and priority definitions, agreed in writing | Stops the severity argument happening per-defect |
| Defect record template | ID, severity, priority, test case, traced requirement or control, environment, build, steps to reproduce, actual, expected, evidence, owner, status |
| Classification table (section 8) | Pinned in the triage room |
| Named triage chair, both phases | Currently nobody; the QA lead role is unfilled |
| Jira workflow with the states enforced | Not by convention — conventions erode under pressure |

Steps to reproduce is mandatory on every record. A defect nobody can reproduce consumes developer time and is usually closed unfixed, which erodes trust in the whole log.

## 8. Classification discipline

The single most useful thing you do in triage is decide what each finding actually is. A significant share of them are not defects, and each kind needs a different response.

| Finding | Classification | Goes to |
| --- | --- | --- |
| System differs from the specification | **Defect** | Delivery team |
| Specification is wrong | **Change request** | Design authority; may need re-approval |
| Expected result in the test case was wrong | **Test case correction** | BA or test author |
| Test data wrong, or already consumed | **Data fix** | Data lead |
| Environment problem | **Environment fix** | Technical support; not a product defect |
| Works as specified, user wants different | **Change request** | Assessed on merit, not urgency |
| Specification is silent | **Clarification → then one of the above** | You, same day |

### The two rows that get misused

**"Specification is wrong" as a way to avoid a defect count.** It is a legitimate classification and it is also the obvious escape hatch. If the specification is genuinely wrong, say so and raise the change request. If the classification is being used to keep a number down, the log stops meaning anything and the delivery team starts arguing about statistics instead of fixing things.

**"Works as specified" as a way to dismiss a real problem.** Sometimes the specification is correct and the user is still right that the system is unusable. That is a change request worth taking seriously, not a finding to close. Record it, assess it, decide — do not let "as specified" end the conversation.

### Severity is consequence, not volume

The triage chair assigns severity, not the person who raised it. A business user convinced their issue is critical is describing impact on their work, which is input, not the decision.

| Severity | Definition |
| --- | --- |
| S1 | Blocks testing, or a control or regulatory obligation fails, or funds move incorrectly |
| S2 | Core business function unusable or materially wrong, no workaround |
| S3 | Function incorrect but a workaround exists |
| S4 | Cosmetic, wording, minor usability |

### Priority is a separate field

Severity is impact; priority is fix order. An S3 blocking twenty other test cases is fixed before an S2 blocking none.

Keep them as separate fields. Merged, every triage conversation collapses into an argument about severity, because severity becomes the only lever anyone has to get something fixed.

### The clarification request nobody logs

The most common uncontrolled requirement change is a developer making a reasonable decision about something the FRD left ambiguous. That is a requirement change, made by whoever noticed the gap.

Standing rule: clarification requests are logged as change candidates, not answered informally in a chat thread. Track the rate per FRD section — a section generating many is underspecified, and the pattern tells you where to improve before the next release.

## 9. Facilitation mechanics

The things that actually change what comes out of the room, as opposed to how pleasant it feels.

### Timebox and park, visibly

Every agenda item gets a time. When it runs over, park it with an owner and a date and move. A visible parking list makes this a process rather than you cutting someone off — and the list gets worked at the start of the next session, so parking is not disappearing.

The item that always overruns is the first one. Budget for it.

### Ask the specific question

"Any concerns with this story?" produces silence. "Raj, what breaks in the integration layer if this ships as written?" produces an answer.

Silence is not agreement, particularly in a room with mixed seniority. Call on people by name and function.

### Record decisions, not discussion

Notes that transcribe the conversation are unreadable within a week. Record four things per item: what was decided, who decided it, what it depends on, and what is still open with an owner and a date.

The rest of the conversation has done its job by producing the decision.

### Disagreement is data

When two people disagree about what a story means, that is the session working. The temptation is to resolve it quickly and move on; the better move is to find out *why* they differ, because usually one of them has read something into the story that is not there — which means the story is ambiguous and would have been built wrong.

Record both positions before settling it. If it cannot be settled in the room, it is an open item with an owner, not a consensus.

### Do not explain your own story twice

In refinement you are both facilitator and author. If you find yourself explaining why a story is fine more than twice, you have stopped facilitating and started defending. Hand the facilitation over for the rest of that session.

### Close every session the same way

Three questions, every time:

1. What did we decide?
2. What is still open, and who owns it?
3. What did we not get to?

Thirty seconds each. It converts a discussion into a record and makes the next session's first item obvious.

### Remote and hybrid

If anyone is remote, everyone works from the shared artifact rather than the room's screen — the Jira board, the story, the diagram. A hybrid session where the in-room people talk to each other and the remote people watch is a session where the remote people stop contributing by week three.

Planning poker needs a tool everyone reveals in simultaneously. Verbal estimation in a hybrid room is anchored by whoever speaks first and has no mechanism to prevent it.

## 10. Pre-reads, inputs and outputs

A ceremony with no pre-read spends its first twenty minutes building context that could have been read in four.

### Backlog refinement

|  |  |
| --- | --- |
| **Pre-read, 24h ahead** | Candidate story list with links; open questions and who can answer them; anything parked last week |
| **Inputs** | Stories written to format; scenarios drafted including negatives; dependency map; FRD sections referenced |
| **Outputs** | Stories Ready or explicitly not; splits agreed; sizes recorded by the team; open items with owner and date |
| **Published to** | Jira, same day |

### Sprint planning

|  |  |
| --- | --- |
| **Pre-read, 24h ahead** | Candidate sprint backlog in priority order; capacity figure with its subtractions shown; carry-over with reasons; proposed sprint goal |
| **Inputs** | Only Ready stories; known absences; any dependency landing mid-sprint |
| **Outputs** | Sprint goal in one sentence; committed backlog; explicit exclusions; dependencies with owners |
| **Published to** | Jira board and the programme channel, same day |

### Defect triage

|  |  |
| --- | --- |
| **Pre-read** | New defects since last triage, with severity proposed by the raiser; open S1 and S2 list |
| **Inputs** | Reproducible records; environment and build identified |
| **Outputs** | Severity, priority, owner, classification per item; escalations raised |
| **Published to** | Jira; daily burndown during UAT |

### The pre-read discipline

Send it 24 hours ahead, not an hour. An hour ahead is not a pre-read, it is a formality.

If people routinely arrive without having read it, that is usually a signal the pre-read is too long. Candidate list, open questions, and what changed since last time — one screen. Everything else is a link.

### A standing artifact worth maintaining

One page, updated after every session: the blocked list. What is blocked, by whom, since when, and what it is holding up. Bring it to every ceremony and to steering.

In this programme that page currently reads: DEC-01 jurisdiction open since 1 October; DEC-02, DEC-03, DEC-04 escalated since 1 October; business rules catalog does not exist; bureau test account not provisioned after four flags; core banking failure environment not provisioned after four flags. A blocked list that long is itself the finding, and showing it weekly is more effective than raising the items one at a time.

## 11. Decision rules

Most disagreements in these rooms are small and recurring. Settling them by a standing rule rather than a debate each time is what keeps the sessions to their timebox.

### Who decides what

| Question | Decided by | Not by |
| --- | --- | --- |
| What does this requirement mean? | BA, within the approved BRD and FRD | The developer, informally, mid-sprint |
| Is this a defect? | BA — behaviour against specification | The person who raised it |
| How big is it? | The team, collectively | The BA, the lead, or the loudest estimator |
| How much goes in the sprint? | The team | The PO, the BA, or the date |
| What is most important? | Product owner, informed by gap impact scoring | Whoever argues hardest |
| Can we split it this way? | Team on mechanics; BA on whether the slice is safe | Either alone |
| Is this technically feasible? | Architecture or dev lead | The BA |
| Can we drop this control? | Compliance and Risk only | Nobody else, at any level |

### The escalation ladder

Escalate by cost of being wrong, not by how loud the disagreement is.

| Level | For | Timebox |
| --- | --- | --- |
| In the room | Interpretation within the approved documents | 3 minutes, then park |
| Design authority | Requirement conflicts, scope interpretation, trade-offs | Within 48 hours |
| Credit policy forum | Rule content, thresholds, risk appetite | Next fortnightly |
| Steering committee | Scope, budget, timeline, accepted risk | Next monthly |
| Compliance and Risk | Anything touching a control or obligation | Veto; no timebox, it just blocks |

The design authority is named `[TBC]` in the BRD. Until somebody holds that role, every requirement dispute either escalates to steering — monthly — or gets settled informally by whoever is in the room. Neither is acceptable for a question that arises several times a week.

### Rules that settle most of the recurring arguments

1. **Three minutes, then park.** No item takes a fourth minute of a timeboxed session.
2. **Unready does not enter the sprint.** No exceptions negotiated in the room.
3. **A 13 is a prompt to split; a 21 is a refusal to estimate.**
4. **A control-carrying story is not a sprint trade-off.**
5. **Silence is not agreement.** Ask by name.
6. **Record dissent rather than forcing consensus.**
7. **No fix reaches a test environment outside a controlled release.**
8. **A clarification is logged as a change candidate, not answered in chat.**

Publish these once, at the first session. Referring to a numbered rule is faster and less personal than relitigating the principle each time.

### When you are overruled

It will happen, and often reasonably. Record the decision, who made it, and the risk you stated — in the decision log, not in your head and not in an email you keep.

This is not defensiveness. Six months on, the question will be *why was it built this way*, and a decision log with a name and a date answers it in one line. Without one, the answer defaults to whoever wrote the requirement.

## 12. Measuring the ceremonies

### Measures worth watching

| Measure | Healthy | What a bad reading means |
| --- | --- | --- |
| Sprint goal met | Most sprints | Goals are too broad, or capacity is overcommitted |
| Carry-over rate | Under \~15% of committed points | Stories entering unready, or capacity planned nominally |
| Stories Ready at planning | Two sprints' worth | Refinement is not keeping up |
| Refinement throughput | 6–10 per session | Stories arriving unready, or sessions used for authoring |
| Estimate spread at first vote | Some spread, converging | No spread means nobody is thinking |
| Defect classification split | Meaningful share not-a-defect | Everything logged as a defect means classification is not happening |
| Time to triage an S1 | Same day | The chair role is unfilled or unavailable |
| Clarification requests per FRD section | Concentrated, not uniform | Tells you which sections are underspecified |

### Measures that corrupt the ceremonies if targeted

| Metric | What happens when it becomes a target |
| --- | --- |
| **Velocity** | Estimates inflate. The number rises, nothing is delivered faster, and the forecasting instrument is destroyed. |
| **Story count per sprint** | Stories get split to hit the count, regardless of whether the slices are coherent |
| **Defect count** | Findings get reclassified to keep the number down; the log stops describing reality |
| **Refinement velocity** | Stories get waved through as Ready without the scrutiny |

Velocity is a planning input, not a performance measure. The moment somebody sets a velocity target, it stops measuring anything. If a manager asks for velocity improvement, the honest response is that the number can be increased trivially and meaninglessly — and then offer the measures that actually indicate health: goal met rate and carry-over.

### The number to expect in sprints 1–3

Low, and for good reasons. Two enablers with no demonstrable output, two spikes producing findings rather than code, and a team calibrating its scale for the first time.

Brief the steering committee before sprint 1 reports, not after. A plan that front-loads unglamorous foundational work and gets judged on its first velocity reading is a plan that gets abandoned in week four for the wrong reason.

### Reviewing the ceremonies themselves

Every four to six sprints, spend fifteen minutes of a retrospective on the ceremonies: are these meetings worth their cost, who is attending who does not need to be, what consistently overruns, what keeps getting parked and never picked up.

Ceremonies accumulate attendees and agenda items the way documents accumulate sections. Prune deliberately.

## 13. How these ceremonies fail

| Failure mode | Why it happens | Countermeasure |
| --- | --- | --- |
| Refinement becomes story-writing | Stories arrive unready | Author before; the session is for questions |
| The Ready backlog runs dry | Refinement cadence too slow, or blocked items not replaced | Two-sprint horizon; bring blocked items visibly |
| Unready stories enter sprints | Capacity to fill, pressure to commit | Decision rule 2; take the lighter sprint |
| The BA's provisional sizes anchor the team | Numbers shared before estimation | Separate Jira field; reveal at session 2 |
| Velocity becomes a target | A manager wants improvement | Offer goal-met and carry-over instead |
| Planning becomes a status meeting | Parts 1 and 2 merged; no sprint goal | Keep them separate; one-sentence goal |
| Capacity planned at 100% | Nominal headcount × days | Subtract visibly, every sprint |
| Control stories dropped in a trade | No visible flag at the moment of trade | `carries control` field; decision rule 4 |
| Triage argues severity per defect | Definitions not agreed in advance | Agree in writing before the first triage |
| Defect counts get managed | Classification used to move numbers | Classify honestly; track not-a-defect as its own figure |
| Everything escalates | No design authority named | Fill the role; it is `[TBC]` today |
| Ceremonies accumulate attendees | Nobody prunes | Review every four to six sprints |
| The BA absorbs the scrum master role | Nobody was hired for it | Raise it; section 1 |

### Anti-patterns to refuse

- **"Let's just groom in sprint planning to save a meeting."** Planning then becomes three hours of analysis and no commitment. They are different activities with different attendees.
- **"Can you size these so we have a number for the steering deck?"** You can give a range with the assumptions attached. You cannot give points. Section 3.
- **"Mark it done, we'll finish the audit logging next sprint."** Done means the Definition of Done. A story that works but cannot be audited is a future finding, not a completed story.
- **Estimating stories the team has not read.** Produces numbers with no information in them, and they will be quoted.
- **Re-estimating completed stories to improve velocity.** Destroys the only forecasting instrument the team has.
- **Running sprint ceremonies over a package configuration.** If DEC-03 lands on COTS, redesign the rhythm rather than performing the one you already built.
- **Scheduling defect triage before anything is built.** It is on the task list; it has nothing to triage.

### The pattern across this programme

Nine tasks have now been assigned. Discovery was never executed, the gap register and future-state design were skipped, requirements were authored from assumption, the test plan is blocked on all three, and the integration verification ran against a mock because the sandbox was never provisioned.

Now the ceremonies arrive — with no team named, no scrum master, no product owner, no QA lead, and four governance decisions open since 1 October.

Each individual decision to proceed was defensible. The cumulative position is a programme ready to run meetings about work that nobody has been assigned to do, against requirements nobody has validated, for a platform nobody has chosen.

Worth saying once, plainly, to the sponsor. The blocked list in section 10 is the vehicle: one page, shown weekly, until the items move. Raising them one at a time has now failed four times.

## 14. First four weeks

Assumes a team exists or is being stood up. If no team is named, week 0 is the only week that applies, and the rest waits.

### Week 0 — before any ceremony runs

| Action | Who |
| --- | --- |
| Establish whether an engineering and QA team exists, and meet them | You |
| Raise the three unfilled roles: scrum master, product owner, QA lead | Sponsor |
| Get the design authority named — it is `[TBC]` in the BRD | Sponsor |
| Correct the two arithmetic errors in the stories pack (18 thirteens, 67 stories) | You |
| Set up the Jira fields: provisional size separate from story points, `carries control`, traces-to | You |
| Agree severity and priority definitions in writing | QA lead, or you until one exists |
| Build the blocked list as a standing one-page artifact | You |

### Week 1 — refinement starts

| Session | Content |
| --- | --- |
| Estimation calibration | Team picks its own anchors; estimates 15–20 sampled stories |
| Working session | Publish the eight decision rules; agree cadence and attendees |

Do not run sprint planning this week. There is nothing Ready and no calibrated scale.

### Week 2 — compare and ready

| Session | Content |
| --- | --- |
| Refinement | Reveal provisional sizes; investigate every divergence over one ladder step; record reasoning |
| Refinement | Ready the sprint-1 candidates: US-CTL-001, US-CTL-003, SPIKE-01, SPIKE-02, US-CAP-001, US-CAP-002 |

### Week 3 — first sprint planning

| Session | Content |
| --- | --- |
| Pre-brief to steering | Sprints 1–2 are enablers and spikes; velocity will read low; here is why |
| Sprint planning part 1 | Capacity with subtractions shown; sprint goal in one sentence; team pulls to capacity |
| Sprint planning part 2 | Team's meeting; you are reachable for the first fifteen minutes |
| Refinement | Split the EP-01 and EP-02 thirteens entering sprint 2 |

### Week 4 — cadence established

Refinement weekly. Sprint planning at the sprint boundary. Defect triage **when the first build produces defects, not before.** Blocked list to steering weekly from here.

### The one thing to do this week regardless

The blocked list. Four governance decisions open since 1 October, two environments unprovisioned after four flags each, and a business rules catalog that does not exist.

None of it is a ceremony problem, and no amount of well-run sprint planning moves any of it. One page, shown weekly, until the items move — that is the single highest-value thing available to you right now, and it takes an hour.
