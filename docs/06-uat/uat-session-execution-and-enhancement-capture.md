# UAT Session Execution & Enhancement Capture — Underwriting

2026-11-10 · Owner: Adarsh Mohanty · Programme: Core Banking Loan Origination & Approval System Modernization

## 0. Status

UAT execution sessions cannot run. There is no build, no environment, and no system for an underwriter to work in. Every entry criterion in the UAT plan is unmet: system test has not started, the bureau test account and core banking failure environment were never provisioned, the business rules catalog does not exist, and no participants have been named or released.

This pack is what makes the sessions work on the day they can run. Section 10 is the exception — a paper-based dry run that needs no system and can be done this week with one underwriter and the future-state process maps. It is the only part of this document that is executable now, and it is worth doing, because it finds a meaningful share of the usability problems before anything is built.

### Why this is a separate document from the UAT plan

The UAT plan covers governance: scope, entry and exit criteria, coverage, defect triage, schedule. It says what gets tested and how the phase is controlled.

This covers the two hours in the room, and the half of the task that the plan does not address: **capturing feedback for enhancements**. Defect triage is well covered there. Enhancement feedback is a different thing — it is the "this works exactly as specified and it is still painful" category, which is where underwriter input is most valuable and most often lost. It gets lost because it does not fit the defect form, so it ends up in a meeting note nobody reads.

## 1. Session design

### Shape

| Setting                  | Value                                                    | Reason                                                                                        |
|--------------------------|----------------------------------------------------------|-----------------------------------------------------------------------------------------------|
| Duration                 | 2 hours, hard stop                                       | Concentration on unfamiliar software collapses around 90 minutes; the last 30 are for debrief |
| Participants per session | **One underwriter**                                      | See below                                                                                     |
| Support in the room      | Facilitator, scribe, developer on call (not in the room) | The scribe is not optional                                                                    |
| Cases per session        | 4–6                                                      | Fewer than 4 and you learn nothing about rhythm; more than 6 and quality drops                |
| Sessions per underwriter | 2–3 across the phase                                     | The second session is where normalised friction surfaces                                      |
| Total sessions           | 6–9 across 3 underwriters                                | Section 6 explains why three is the floor                                                     |

### One underwriter at a time, not a group

This is the design decision that matters most and the one that gets overruled for diary reasons.

In a group, the most senior person's reading of a case becomes the room's reading within about ten minutes. Junior underwriters stop volunteering what confused them. And you cannot observe two people working simultaneously — you get the conversation, not the behaviour, and the behaviour is the data.

Group sessions are defensible for the walkthrough and demo at the start of the phase. They are not how you run execution.

### Mixed seniority across the set

| Participant                    | What they surface                                                                                |
|--------------------------------|--------------------------------------------------------------------------------------------------|
| Senior underwriter (10+ years) | Judgement edge cases, policy interpretation, what the system will not let them do that it should |
| Mid-level                      | The realistic baseline for most of the queue                                                     |
| Recent joiner (under 2 years)  | Where the system assumes knowledge it should supply — the most undervalued input in the set      |

The recent joiner is the one people forget to include, and they produce the findings with the longest shelf life. A senior underwriter has already absorbed every quirk of the current process and will not notice the system failing to explain itself. Someone two years in still notices.

### Authority matters for which cases they can run

At least one participating underwriter must hold live exception-approval authority. Authority and exception cases cannot be executed by someone without the corresponding authority, and a test account with simulated authority does not reproduce the real role model — which is itself part of what is under test.

### Environment and state before anyone sits down

- Build frozen for the duration of the session block; no deploys mid-session

- Test data provisioned and **not already consumed by a previous session**

- The participant's own account, with their real role and authority, not a shared test login

- Screen recording running, with consent, if your policy permits it

- A second screen or printout of the case pack so they are not alt-tabbing to read the scenario

The shared test login is a common shortcut and it destroys the authority cases. Use their real role.

## 2. The session script

### 0:00–0:10 — Framing

Say these four things. They change what you get for the next two hours.

> *"We are testing the system, not you. If something is confusing, that is a finding about the system."*

> *"Please think out loud. Tell me what you are looking for before you look for it, and say when you cannot find it."*

> *"If you would normally do something outside the system — check a spreadsheet, call a colleague, look something up — do that, and tell me. That is exactly what we need to know."*

> *"I will mostly stay quiet. That is not me judging; it is me not leading you."*

The third one is the highest-yield sentence in the script. Underwriters work around systems constantly and will not mention it unless invited, because to them it is just how the job is done.

### 0:10–0:15 — Orientation, not training

Show where the queue is and how to open a case. Nothing else.

The instinct is to give a tour so the session runs smoothly. Resist it: every feature you point out is one you will never learn whether they would have found. If they cannot find something, that is the finding.

### 0:15–1:30 — Working the cases

They work. You watch and record. One case at a time, in the order on the case pack.

**Your four interventions, and nothing else:**

| When                           | Say                                                                                      |
|--------------------------------|------------------------------------------------------------------------------------------|
| They go quiet for ~20 seconds  | *"What are you thinking?"*                                                               |
| They do something unexpected   | *"What made you do that?"* — never "why did you do that", which sounds like a correction |
| They are stuck past ~2 minutes | *"What would you normally do here?"* — record it, then help, then note that you helped   |
| They finish a case             | *"Before we move on — anything about that one?"*                                         |

**What not to say:** anything that answers a question they have not finished forming, any version of "it's under the X tab", and any defence of a design decision. If they ask "is it meant to do that?", the answer is *"I'll note it — what did you expect?"*

Record the clock time when each case starts and ends. Time on task is a finding in itself and it is invisible unless you write it down.

### 1:30–1:50 — Debrief

Six questions, in this order. The order matters: open before specific, so you do not seed the answers.

1.  Overall — how did that feel compared with how you work today?

2.  What was the most frustrating moment?

3.  Was there anything you expected to be there that was not?

4.  Was there any point where you were not sure the system had done what you asked?

5.  If you did this fifty times a week, what would start to grate?

6.  What would you have had to do outside the system to finish any of those cases properly?

Question 5 is the one that produces enhancement findings rather than first-use friction. Question 6 catches the workarounds that did not surface in the moment.

### 1:50–2:00 — Close

Read back the three or four things you captured as most significant and check you have them right. This takes two minutes and prevents a whole category of misrecorded findings.

Tell them what happens next and when they will hear the outcome. A participant who never learns what came of their session is a participant who gives you less in the next one.

## 3. Observation protocol

The test result records pass or fail. Almost everything worth capturing for enhancements is in what happened on the way there, and none of it appears on the result form.

### What to watch for

| Signal                                                               | What it usually means                                                                       |
|----------------------------------------------------------------------|---------------------------------------------------------------------------------------------|
| **Hesitation before a click**                                        | They are not sure what the control does. A label or affordance problem.                     |
| **Scrolling up and back repeatedly**                                 | Information they need to hold together is split across the screen                           |
| **Opening something else** — spreadsheet, policy PDF, another system | The case is not self-sufficient. Direct hit on US-UWR-003.                                  |
| **Asking a colleague**                                               | Same, and worse — it means the knowledge is not in the system at all                        |
| **Re-reading the same block twice**                                  | Wording is ambiguous, or the data is presented in the wrong unit or format                  |
| **Writing something down on paper**                                  | Either the system will not hold it, or they do not trust it to                              |
| **Doing something in a different order than designed**               | The designed sequence does not match how the work is actually reasoned about                |
| **A sigh, a pause, a "right, so…"**                                  | Friction they are about to normalise and not report. Note the timestamp and ask at debrief. |
| **Finishing much faster than expected**                              | They may have skipped something. Check what.                                                |

### Count the external lookups

US-UWR-003's acceptance criterion is that an underwriter reaches a decision without navigating outside the case. The expected count is zero.

This is the one hard number the observer produces, and it is worth getting right: tally every switch to another application, another browser tab, a document, a colleague, or paper. Record what they were looking for each time. A count of three with the reasons attached is a far stronger finding than "the case view needs improvement."

### Time on task

Record start and end per case. You are not measuring the person; you are measuring the design, and you need a baseline to compare the second session against.

The comparison that matters is not against a target. It is **the same underwriter, same case type, session 1 versus session 3.** If the time does not fall, the system is not learnable, and that is a serious finding that no single session reveals.

### Separate what they did from what they said

Both matter and they frequently disagree. The classic pattern: an underwriter spends ninety seconds hunting for the exposure summary, finds it, and at debrief says the screen was fine.

They are not lying. They found it, so by the end it was fine. The ninety seconds still happened and will happen fifty times a week. Your notes need both facts, recorded separately — section 5 has the fields.

### The normalisation problem

An underwriter who has worked around a bad system for ten years has stopped seeing the workaround. Ask "what is annoying about this?" and they will tell you about the new system's new friction, not about the two-minute ritual they have performed daily since 2016.

You find those by watching, by timing, and by asking the recent joiner — who has not yet stopped noticing.

## 4. The feedback taxonomy

Everything an underwriter says or does in a session is one of seven things. Classifying correctly is the single highest-value judgement you make, because each class goes to a different place and three of them look identical in the room.

| Class              | Test                                                               | Goes to                                      |
|--------------------|--------------------------------------------------------------------|----------------------------------------------|
| **Defect**         | Behaviour differs from the FRD                                     | Defect log, severity assigned                |
| **Spec error**     | Behaviour matches the FRD; the FRD is wrong                        | Change request, design authority             |
| **Enhancement**    | Matches the FRD, FRD is right, still costs time or risk at volume  | Enhancement backlog, prioritised             |
| **Training gap**   | Works as designed; a trained user would not hit it                 | Training and go-live readiness               |
| **Process change** | The system is fine; the business process around it needs to change | Operating model owner, outside the programme |
| **Preference**     | One person's taste; others do not hit it                           | Logged, not actioned                         |
| **Artifact**       | Test data, environment, or the session setup caused it             | Fixed; not a product finding                 |

### The three that look the same

Enhancement, training gap and preference all present identically. The underwriter says *"this is annoying"* and means something different in each case. Getting this wrong in either direction is costly: treat a training gap as an enhancement and you build something nobody needed; treat an enhancement as a preference and you ship friction to fifty people a week.

|              | Distinguishing question                                 | How to answer it                                                                       |
|--------------|---------------------------------------------------------|----------------------------------------------------------------------------------------|
| Training gap | Would a trained user hit this?                          | Give the same case to a second underwriter cold. If they sail through, it is training. |
| Preference   | Do other underwriters hit it?                           | Count across sessions. One of six is preference; four of six is not.                   |
| Enhancement  | Does it cost measurable time, errors or risk at volume? | Multiply the observed cost by realistic case volume                                    |

You cannot resolve these inside one session. That is not a flaw in the method; it is why section 6 exists and why three underwriters is the minimum.

### Defect versus spec error

This one is yours to call, in the room, and it is a BA judgement nobody else can make: does the behaviour match the specification?

- **Matches, and the spec is right** → enhancement or preference

- **Matches, and the spec is wrong** → spec error, change request

- **Does not match** → defect

Resist the pull toward "spec error" when the real answer is "enhancement." A specification that produced a workable but imperfect result is not wrong; it is a specification with a known trade-off. Reclassifying enhancements as spec errors is how a change-request queue fills up with things that were never defects.

### A note on the class people under-use

**Process change.** Underwriters will raise things that are genuinely not the system's problem — a policy that forces a second approval that nobody can justify, a document requirement that lapsed years ago, a handoff to a team that no longer exists.

These are real findings and the programme is not the owner. Route them to the operating model owner with a named recipient, and tell the underwriter you have done so. Swallowing them into the enhancement backlog means they never get fixed and the backlog gets blamed.

## 5. The capture instrument

One row per observation. Not one row per case, and not one row per session — a session produces fifteen to thirty rows, and compressing them loses the thing you came for.

### Fields

| Field                                       | Note                                                                       |
|---------------------------------------------|----------------------------------------------------------------------------|
| Observation ID                              | `UATF-###`, sequential, permanent                                          |
| Session, participant, participant seniority | Seniority is needed for the analysis in section 6                          |
| Case / scenario ID                          | Links to the UAT case                                                      |
| Clock time                                  | Lets you find it in the recording                                          |
| **What they did**                           | Observed behaviour only. No interpretation.                                |
| **What they said**                          | Verbatim where possible. Quotes survive summarisation; paraphrases do not. |
| Your interpretation                         | Kept separate from both of the above, deliberately                         |
| Classification                              | One of the seven from section 4                                            |
| Confidence in classification                | High / provisional. Provisional until section 6's frequency test runs.     |
| Frequency                                   | First time seen, or Nth across sessions                                    |
| Traces to                                   | FR, US, CTL where applicable                                               |
| Estimated cost                              | Seconds per occurrence, or error/risk description                          |
| Status                                      | Open, classified, routed, closed                                           |

### Why observed, said, and interpreted are three fields

Because they diverge, and the divergence is often the finding.

> **Did:** Opened a second browser tab, searched the policy intranet for "self-employed income", returned after 1m 50s.
>
> **Said:** *"Yeah that was fine, I just wanted to double-check the haircut."*
>
> **Interpretation:** The applicable policy text is not surfaced on the case for variable income. US-UWR-003 expects it to be. Candidate defect, not enhancement.

If those three collapse into one cell reading "user checked policy, no issue," the finding is gone. The participant's own assessment was *fine*; the behaviour says otherwise; and the classification turns on which you trust.

### Quotes are worth the effort

Record the actual words for anything significant. When this reaches a steering committee four weeks later, *"I'd have to ring the broker to find out, and they don't pick up on a Friday"* lands and survives. "Participant noted difficulty obtaining broker information" does not, and will be deprioritised by someone who never sat in the room.

### The scribe

One person facilitates, a different person records. A facilitator who is also typing will miss the hesitation, the second tab, and the sigh — which is most of section 3.

If you genuinely cannot get a second person, record the session with consent and accept that you will spend 30–45 minutes per session on review afterwards. Budget it. Do not plan to run the session solo and capture from memory; the normalisation problem applies to observers too, and by session four you will have stopped noticing the things that struck you in session one.

### Write it up the same day

Notes transcribed two days later are a summary of a summary. The same-day rule from the UAT plan applies here with more force, because observational detail decays faster than test results do.

## 6. Signal versus anecdote

The failure mode of this whole activity: a senior underwriter says something forcefully in session two, it gets written down, and three months later a team is building it. Nobody ever checked whether anyone else had the same problem.

### The frequency rule

| Observed in     | Treat as                                                         |
|-----------------|------------------------------------------------------------------|
| 1 of 6 sessions | Anecdote. Log it; do not action it.                              |
| 2 of 6          | Weak signal. Look for it deliberately in the remaining sessions. |
| 3+ of 6         | Finding. Classify, cost, prioritise.                             |
| Every session   | Systemic. Likely a spec error rather than an enhancement.        |

This is why classification confidence stays **provisional** until the session set is complete. Resist the urge to triage after session one; you have no denominator yet.

### Two exceptions that bypass the rule

**Anything touching a control or an obligation.** One underwriter finding a way around the authority check is not an anecdote. Frequency is irrelevant when the issue is whether something is possible, not whether it is common. Raise immediately, severity 1.

**Anything where the single observer is the right observer.** If the only person in the set with exception-approval authority finds the exception flow unworkable, that is 1 of 1 among people qualified to judge, not 1 of 6. Check your denominator is the right population before dismissing something.

### Weight by seniority — in both directions

| Raised by          | Weight up for                                                         | Weight down for                                          |
|--------------------|-----------------------------------------------------------------------|----------------------------------------------------------|
| Senior underwriter | Judgement, policy interpretation, edge cases, missing authority paths | First-use friction — they adapt fast and under-report it |
| Recent joiner      | Where the system fails to explain itself; missing context             | Anything that two weeks of training would fix            |

The common error is weighting the senior voice up on everything because they are senior. On learnability and self-explanation they are the *least* reliable witness in the room, because they already know the answers the system should be supplying.

### Separate first-use friction from durable friction

Some of what you see in session one is simply unfamiliarity and will disappear by session three. Some of it will not.

The test is the repeat session with the same underwriter on the same case type. If the hesitation is gone by session three, it was learning. If the external lookup is still happening in session three, it is structural — and that is a finding worth building for.

This is the main reason to run two to three sessions per person rather than one each with more people. A broad single pass tells you what is confusing on first contact, which is the least durable thing you can learn.

## 7. Enhancement triage

The second half of the task is "capture feedback for system enhancements." Capturing is the easy part. What determines whether any of it gets built is what happens in the week after the sessions.

### Cost it, or it will not be prioritised

An enhancement competing against defects and remaining scope loses every time unless it carries a number. Underwriter friction is unusually easy to quantify, so do it.

The arithmetic: **seconds per occurrence × occurrences per case × cases per underwriter per year × underwriters.**

A 90-second lookup on a third of cases, across six underwriters each handling a few thousand referrals a year, runs into hundreds of hours annually. State it that way. "Underwriters find the policy lookup inconvenient" gets deferred; a quantified annual cost gets a decision — which may still be *no*, but it will be a decision rather than a drift.

Where time is not the right measure, use error rate, rework, or risk. An enhancement that reduces the chance of an authority breach does not need a time estimate; it needs the control reference.

### Enhancement record

| Field                 | Note                                            |
|-----------------------|-------------------------------------------------|
| Enhancement ID        | `ENH-###`                                       |
| Title and description | Phrased as the outcome needed, not the solution |
| Source observations   | The `UATF-###` rows behind it                   |
| Frequency             | N of M sessions, and which seniority levels     |
| Cost                  | Annualised, with the assumption stated          |
| Traces to             | FR, US, CTL                                     |
| Disposition           | See below                                       |
| Decided by, date      | Named                                           |

**Phrase the need, not the fix.** Underwriters will propose solutions — *"put a button there"* — and the solution is usually not the best one available. Record the underlying need (*"applicable policy text must be reachable without leaving the case"*) and let design solve it. Recording the button means you build the button.

### Dispositions

Every enhancement gets exactly one, decided by the product owner with the design authority, recorded with a name and a date.

| Disposition                     | Meaning                                                                    |
|---------------------------------|----------------------------------------------------------------------------|
| **Fix before go-live**          | Blocks or materially degrades the work. Goes into the release backlog now. |
| **Fix post-go-live, scheduled** | Real, costed, has a target release. Not "phase 2" with no phase 2.         |
| **Backlog, unscheduled**        | Logged honestly as unlikely. Tell the underwriter this.                    |
| **Reject**                      | With a stated reason, communicated back                                    |
| **Reclassify**                  | On review it is a defect, spec error, training gap or process change       |

### The rule that keeps the backlog honest

An enhancement deferred to a phase that does not exist is a rejection wearing better clothes. If there is no funded phase 2 with a date, say "backlog, unscheduled" and mean it.

Underwriters notice this faster than anyone. A group told their feedback is "in phase 2" twice will stop giving you feedback, and you will have spent 100 person-days of scarce business time to train them out of participating.

### Closing the loop

Within two weeks of the last session, every participant gets a short note: what you captured from them, how it was classified, what is being fixed before go-live, and what is not and why.

This is not courtesy. It is what makes the next round of sessions — regression, phase 2, the next programme — produce anything. Participants who never hear an outcome give you compliance, not insight.

## 8. Synthesis and reporting

### Daily, during the session block

Short. Sessions run, results recorded same day, and one line to the UAT lead: cases executed, pass/fail, blockers, and anything severity 1 raised immediately rather than held for the report.

A control or authority finding does not wait for the weekly synthesis. It goes the same hour.

### After the session block

One pass over the full observation set, in this order:

1.  **Group by what happened**, not by who said it. The same underlying problem arrives in three different vocabularies from three underwriters.

2.  **Apply the frequency rule.** Promote to finding, hold as weak signal, or close as anecdote.

3.  **Classify with confidence now that the denominator exists.** Provisional classifications from section 4 get resolved here.

4.  **Cost the enhancements.**

5.  **Check against the test results.** Where an observation contradicts a pass, investigate — a passed case with three external lookups is a case that passed its assertions and failed its intent.

That fifth step is where this activity earns its cost. It is the only mechanism that catches a system which satisfies every acceptance criterion and is still unusable.

### The report

Short, and structured for a reader who will not open the appendix.

| Section                 | Content                                                                   |
|-------------------------|---------------------------------------------------------------------------|
| Headline                | Can underwriters do their work in this system? One paragraph, no hedging. |
| Findings                | Grouped, frequency-stated, classified, costed. Most significant first.    |
| Must fix before go-live | With the reason each one blocks                                           |
| Enhancement backlog     | Dispositioned, costed, owner named                                        |
| Routed elsewhere        | Process changes and training gaps, with named recipients                  |
| Evidence                | Observation log, session recordings, external-lookup counts, time-on-task |

### Two numbers to lead with

**External lookups per case.** Target zero. The actual figure, with the reasons, is the clearest single statement of whether US-UWR-003 was delivered.

**Time on task, session 1 versus session 3.** If it did not fall, the system is not learnable and training will not fix it.

Both are concrete, both are hard to argue with, and both are invisible to anyone reading only pass/fail counts.

### Do not lead with a satisfaction score

Someone will ask for one. A five-point scale from six people has no statistical meaning and will be quoted as though it does — and a mediocre score on a system with no blocking findings reads worse than it is, while a polite score on a system with three structural problems reads better.

If a score is required, report it beneath the findings, never above them.

## 9. When a session goes wrong

### The environment breaks mid-session

Stop. Do not spend a scarce underwriter's afternoon watching someone debug.

Switch to the debrief questions from section 2 and run them against what they saw before it broke — that is still worth something. Then end early, apologise, and rebook. Log the lost time against the environment, not the schedule, because an environment that costs two sessions is a finding of its own.

### They cannot complete a case

First, resist helping for a full two minutes. The stuck time is data and most facilitators cut it short at thirty seconds.

Then: *"What would you normally do here?"* — record the answer, because it is often the most valuable sentence in the session. Then help, and note clearly in the log that you intervened and at what point. An observation where the facilitator helped is still usable as long as the help is recorded; one where it is not recorded is contaminated.

### They turn out to be the wrong participant

It happens: the person sent has not underwritten in three years, or does not hold the authority the cases need.

Run the session anyway — a rusty underwriter is a reasonable proxy for a recent joiner and you will learn something about learnability. But mark the whole session's observations with the mismatch, keep them out of the frequency denominator for authority cases, and rebook the right person. Do not quietly fold the results in.

### They tell you the system is fine when it clearly is not

The most common and most awkward one. Usually one of three things:

| Cause                                       | Response                                                                                          |
|---------------------------------------------|---------------------------------------------------------------------------------------------------|
| Politeness, or reading you as the author    | Separate the roles: *"I didn't build it and I want the problems, not reassurance"*                |
| Resignation — they expect nothing to change | Show them something that changed from an earlier session. Once.                                   |
| Genuine normalisation (section 3)           | Stop asking. Use the observation data — the lookups and the timings do not know how to be polite. |

If you have observed three external lookups and ninety seconds of hunting, and the participant says it was fine, write down both. The contradiction is the finding, and your notes should contain it rather than resolve it.

### A general rule for all four

Never argue with a participant about whether something is a problem. Record what they said, record what you saw, classify it later with a denominator. The room is for collecting, not for adjudicating.

## 10. The dry run you can do now

The one part of this document that needs no system. It needs one underwriter, two hours, the future-state process maps, and a printout.

### What it is

A paper walkthrough. You narrate a case; the underwriter tells you what they would do, what they would need to see, and where they would go looking. There is nothing to click, so you are testing the *design* rather than the build.

This is not a substitute for UAT. It is the cheapest available way to find out whether the design is wrong before anyone builds it, and it works precisely because there is nothing to build yet.

### What it catches

| Finds                                                       | Does not find                        |
|-------------------------------------------------------------|--------------------------------------|
| Missing information on the case — the US-UWR-003 question   | Anything about the actual interface  |
| Steps in the wrong order for how the work is reasoned about | Performance, latency, responsiveness |
| Decisions the design asks for before the data exists        | Real integration behaviour           |
| Vocabulary mismatches between the design and the business   | Anything the build gets wrong        |
| Authority and exception paths that do not match reality     | Whether it is actually usable        |

The first and third rows are where the value is. A design that asks an underwriter to decide something before the information arrives is a design flaw, and it is visible on paper.

### How to run it

1.  Print the L2 future-state map for underwriting, and the assembled case view as a content list — every field and block the design says will be present.

2.  Pick three real cases from the discovery file sample: a clean referral, one needing an exception, one where the valuation came in below assumption.

3.  Narrate case one. *"The case arrives in your queue with this referral reason. What do you do first?"*

4.  Each time they name something they need, check it against the content list. Present, absent, or present-but-elsewhere.

5.  When they reach a decision point, ask what they would need to be confident. Check that too.

6.  Repeat for the other two cases.

7.  Debrief with the six questions from section 2, adapted to the hypothetical.

Capture using the same instrument from section 5, marked as dry run so these observations stay separate from real UAT findings in the frequency analysis.

### Why it is worth doing this week

The underwriting design — US-UWR-003's assembled case view in particular — was authored without discovery and has never been shown to an underwriter. It is currently an assumption about what underwriters need, written by someone who is not one.

Two hours with one underwriter and a printout will tell you whether that assumption holds. If the content list is missing things they consider essential, you have found it now, while it costs an edit to a document, rather than in UAT where it costs a rebuild.

It also gives you one named, engaged underwriter before the phase starts — which makes securing the rest of the participant commitment considerably easier.
