# Gaps

What the consolidation request named that this repository cannot contain, because it does
not exist. Recorded here so that the absence is explicit rather than inferred from an
empty folder.

As at 7 December 2026.

---

## 1. Process flows — nothing in BPMN 2.0 exists

**Requested:** future-state process workflows in Lucidchart, BPMN 2.0 notation.

**What exists:** `docs/02-gap-analysis-future-state/` describes the target process in prose
and tables — the L0–L3 decomposition, the decision points, the authority model and the
exception paths. It is a design, written out in words.

**What does not exist:** any BPMN 2.0 model, in Lucidchart or any other tool. No `.bpmn`
file, no XML, no diagram export, no Lucidchart document. Nothing was ever drawn.

The two PNGs in `diagrams/` are a dependency chain and a rollout staging diagram from the
readiness report. They are not process models and do not substitute for one.

**To close:** the future-state design has to be modelled by someone with Lucidchart access,
then validated against a documented current state — which also does not exist, because
discovery was never executed. Modelling is 2–3 weeks once discovery is complete.

---

## 2. Training decks — none have been authored

**Requested:** end-user training materials.

**What exists:** `docs/08-training-sop/` is a documentation *standard* — how SOPs should be
structured, how the admin guide is organised, what the training runway requires — plus one
exemplar SOP written as a pattern.

**What does not exist:** any deck, slide, course outline, exercise, quick reference card or
e-learning module. No training environment has been requested. No trainer has been named.

**To close:** training material is written against real screens. There are no screens,
because no platform has been selected (DEC-03). Authoring cannot begin until build is
substantially complete. The runway is 8–11 weeks after content freeze and that freeze falls
after UAT — see readiness report risk R-10.

---

## 3. Test matrices — design complete, content ~16%

**Requested:** test matrices.

**What exists:** the UAT plan, the traceability matrix design, the four case-derivation
rules, and roughly 45 scenario cases written out as the pattern. Plus the Postman
verification suite — 76 assertions, which do run.

**What does not exist:** roughly 235 of the ~280 estimated cases. Nothing has been
executed. The Postman suite has only ever run against a mock written for the purpose.

The largest missing block — 120–160 decisioning cases — is blocked on the business rules
catalogue, which does not exist because discovery was never executed. The remaining
~75–115 cases (authority, integration, migration, reporting) are **not** blocked and could
be written now.

---

## 4. Supporting absences

These were not named in the consolidation request but are missing and would be looked for
in a repository like this one.

| Missing | Consequence |
| --- | --- |
| Business rules catalogue | Largest UAT category cannot be written; FRD decisioning requirements have no source |
| Documented current state | No requirement in the BRD or FRD traces to an observed fact |
| Architecture / platform decision record | No target architecture, no non-functional baseline, no sizing |
| Bureau provider specification | The credit-check schemas are invented and marked `PROVISIONAL` |
| Test environments B-2 and B-3 | UAT entry criteria cannot be met; first raised 16 October |
| Migration and cutover design | No treatment for applications in flight at cutover |
| Monitoring, support model, incident path | No operational readiness beyond a runbook structure |
| Named delivery team | No scrum master, product owner, QA lead, training lead or design authority |

---

## 5. One document is mirrored as PDF rather than markdown

`docs/03-requirements/authoring-standards-and-governance.pdf` — the authoring standard
for the BRD and FRD — is held as PDF plus an extracted plain-text companion, rather than
as markdown like the rest. The content is complete; only the format differs, so its tables
do not diff cleanly. The markdown original can be exported from the source document in one
step if a diffable copy is wanted.
