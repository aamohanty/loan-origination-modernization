# Document governance — read before editing `docs/`

Consolidating into a repository created a problem it did not solve. This file states the
problem and the choice that closes it.

---

## The problem

Every file under `docs/` is a snapshot exported on 7 December 2026 from a living document
that **is still editable at its source**. Nothing stops both copies being edited.

The programme now has two baselines and no rule saying which one wins. That is worse than
one imperfect baseline, because people find the wrong version and cannot tell it is wrong.
A snapshot carries no warning that it has been superseded.

This has to be decided deliberately. It will not resolve itself, and the longer both copies
are live the more expensive reconciliation becomes.

---

## The three options

**A. The repository becomes the baseline.** The source documents are set to read-only or
archived. All future edits are commits, reviewed through pull requests. Changes to
requirements get a diff, an author, a date and a reviewer — which is what the authoring
standard asks for and what the programme has never had.

*Cost:* business stakeholders — underwriters, credit risk, compliance, operations — do not
use GitHub and will not review requirements there. Requirement review drops to whoever is
already in the repository, which is the wrong population. Expect either low review
participation or a parallel PDF-by-email process that reintroduces the second baseline.

**B. The source documents stay the baseline.** The repository holds `tests/`, `diagrams/`
and this governance set, and replaces `docs/` with an index of links. Nothing is
duplicated.

*Cost:* no version history for requirements, no diffs, no change control that a regulator
would recognise. Which is the state the programme is in today, and is one of the reasons
nobody can tell which version of the BRD was signed.

**C. Split by reader.** Business-facing documents — BRD, discovery, UAT plan, training
standard — live where the business reviews them, which the stated tech stack says is
Confluence. Technical artefacts — FRD, integration design, schemas, test suite, diagrams —
live here, under version control, next to the code when there is code.

*Cost:* the split has to be policed, and cross-references between the halves have to be
maintained. The boundary is already defined in the authoring standard (the BRD/FRD
boundary), so it is not an arbitrary line.

---

## Recommendation

**Option C.** The reason is in the authoring standard already: the BRD and the FRD have
different readers, different approvers and different change triggers. They should not share
a storage and review mechanism just because they were written by the same person.

Putting a BRD in GitHub optimises for the people who will not approve it.

If Option C is rejected, **Option A is better than the status quo** — version control over
a requirements baseline is worth more to a regulated lending programme than convenient
review, and a baseline nobody can diff is a baseline nobody can defend.

**Option B is only acceptable with a written change-control process attached.** Without one
it is not governance, it is where the programme already is.

---

## Until the choice is made

1. Treat `docs/` as **read-only**. Make edits at the source document, then re-export.
2. Re-export in full rather than editing a snapshot. Partial edits make the two copies
   diverge in ways a diff cannot distinguish from a real change.
3. `MANIFEST.md` records the source revision of every file. Check it before assuming a file
   is current.
4. `tests/`, `diagrams/`, and the root-level governance files have no second copy. Edit
   those here.

---

## One thing this repository already caught

Two copies of the credit-check Postman collection were in circulation. They differed: one
had every `event.listen` set to `prerequisite` instead of `prerequest`, so all twelve
pre-request scripts were silently skipped while the suite reported green. Anyone who picked
the wrong file would have run a suite that validated nothing and said so in green text.

A single canonical copy under version control is the mechanism that prevents that. That
argument applies to the test assets without qualification. Whether it applies to the BRD is
the question above.
