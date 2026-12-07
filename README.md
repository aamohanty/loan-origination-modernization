# Loan Origination & Approval System Modernization

Consolidated programme repository. Business analysis artefacts, integration design, test
assets and the implementation readiness assessment for the core banking loan origination
modernization programme.

**Owner:** Adarsh Mohanty, Lead Business Systems Analyst
**Consolidated:** 7 December 2026
**Programme status:** Not ready to implement. See [`docs/09-readiness/`](docs/09-readiness/implementation-readiness-report.md).

---

## Read this before using anything here

This repository contains **design artefacts, not delivery artefacts**. There is no
application code, no selected platform, and no executed test run against a real system.
The volume of documentation should not be read as delivery progress.

Four programme decisions (DEC-01 to DEC-04) have been open since 1 October 2026 and gate
everything downstream. They are recorded in [`DECISION-LOG.md`](DECISION-LOG.md).

---

## Coverage against the consolidation request

The task was to consolidate *BRDs, process flows, test matrices and training decks*. Two
of those four categories have no artefacts to consolidate, because they were never
produced.

| Asked for | In this repository | Status |
| --- | --- | --- |
| **BRDs** | BRD, FRD, the as-circulated v1.0 baseline, and the authoring standard | **Complete** |
| **Process flows** | Two rendered diagrams (critical path, rollout staging). The future-state process design exists as prose and tables. | **Not met** — no BPMN 2.0 models exist, in Lucidchart or anywhere else |
| **Test matrices** | UAT plan, traceability design, scenario cases, and an executable API verification suite | **Partial** — ~45 of ~280 cases written, 0 executed; API suite verified against a mock only |
| **Training decks** | A documentation standard and one exemplar SOP | **Not met** — no training deck or course material has been authored |

[`GAPS.md`](GAPS.md) sets out what is missing and what producing it would take.

---

## Layout

```
docs/
  01-discovery/              Workshop method. Never executed.
  02-gap-analysis-future-state/  Target design. Unvalidated against a documented current state.
  03-requirements/           BRD, FRD, as-circulated v1.0, authoring standard
  04-user-stories/           67 stories + 2 spikes. Sizing is not valid for costing.
  05-integration/            Interface and data-flow design; INT-DEC assumptions
  06-uat/                    UAT plan, traceability, scenario cases, session execution kit
  07-delivery-ceremonies/    Refinement, planning and defect triage facilitation
  08-training-sop/           SOP standard and exemplar
  09-readiness/              Implementation readiness assessment (27 Nov 2026)
diagrams/                    Rendered diagrams referenced from the docs
tests/credit-check/          Postman collection, schemas, harness, run evidence
```

---

## The only executable asset

`tests/credit-check/` is the one part of this repository that runs.

```bash
cd tests/credit-check
BASE_URL=https://<provider-sandbox> BUREAU_API_KEY=<key> ./run-verification.sh
```

It refuses to run without a key. **It has never been run against a credit bureau.** The
schemas in `schemas/credit-check-schemas.json` are marked `PROVISIONAL` and have not been
checked against any provider contract. Read `tests/credit-check/VERIFICATION-REPORT.md`
before quoting any result from it.

Two copies of the collection were in circulation. The copy committed here is the one
carrying the D-1 and D-2 fixes (`prerequest` event names, and `retrievedAt` equality
assertions). The earlier copy silently skipped all twelve pre-request scripts while
reporting green, and was discarded rather than committed.

---

## Known defect in the requirements baseline

`docs/03-requirements/BRD-v1.0-AS-CIRCULATED.md` cites four source references that do not
exist — at lines 148, 154, 159 and 183. It is committed unchanged so the defect is on the
record and the correction is diffable. Do not rely on that file until it is reissued. This
is risk R-09 in the readiness report.

---

## Provenance and the two-baseline problem

Every file under `docs/` is an **export taken on 7 December 2026** from a living document
that is still editable elsewhere. Until the programme decides which copy is authoritative,
edits made in one place will not appear in the other.

Read [`DOCS-GOVERNANCE.md`](DOCS-GOVERNANCE.md) before editing anything under `docs/`.
[`MANIFEST.md`](MANIFEST.md) records the source and revision of each file.
