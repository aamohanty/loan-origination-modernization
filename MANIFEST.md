# Manifest

Provenance of every file. All exports taken **7 December 2026**. `rev` is the source
revision at export — check it before assuming a file is current.

---

## Documents

| File | Source | rev | Notes |
| --- | --- | --- | --- |
| `docs/01-discovery/discovery-workshop-pack.md` | [Discovery Workshop Pack](https://claude.ai/artifact/FHwafCyBbDhpbVXwETKqox) | 23 | Method only. Never executed. |
| `docs/02-gap-analysis-future-state/gap-analysis-and-future-state-design.md` | [Gap Analysis & Future-State](https://claude.ai/artifact/Gi66qdP8Hh4oAd6aS9g3S3) | 21 | Target design. No BPMN model exists. |
| `docs/03-requirements/BRD.md` | [BRD & FRD](https://claude.ai/artifact/T8qgseR9s7gs9fjEGgru2E), tab *BRD* | 17 | Candidate status |
| `docs/03-requirements/FRD.md` | same doc, tab *FRD* | 13 | Candidate status. Highest DEC-03 exposure. |
| `docs/03-requirements/authoring-standards-and-governance.pdf` | same doc, tab *Standards & Governance* | 7 | PDF, not markdown — see GAPS.md §5 |
| `docs/03-requirements/authoring-standards-and-governance.txt` | extracted from the PDF above | — | Greppable companion. Tables are space-aligned, not pipe tables. |
| `docs/03-requirements/BRD-v1.0-AS-CIRCULATED.md` | uploaded file, not an export | — | **Contains four unsupported citations.** Committed unchanged on purpose. |
| `docs/04-user-stories/user-stories-acceptance-criteria-sizing.md` | [User Stories, AC & Sizing](https://claude.ai/artifact/FVfmysiKFKsxSe6KopSEAU) | 25 | 67 stories + 2 spikes. Sizing not valid for costing. |
| `docs/05-integration/integration-and-data-flow-map.md` | [Integration & Data Flow Map](https://claude.ai/artifact/8T4pymNcMbN5CQ4BXfhsjy) | 19 | **One embedded diagram was not carried by the export** — see below |
| `docs/05-integration/INT-DEC-hypothetical-resolution-NOT-A-DECISION-RECORD.md` | uploaded file | — | Hypothetical by its own text. Not a decision record. |
| `docs/06-uat/uat-plan-traceability-and-scenario-test-cases.md` | [UAT Plan, Traceability & Cases](https://claude.ai/artifact/N1r6S2vtZ1a3A7xWutuKGp) | 18 | **One embedded diagram was not carried by the export** |
| `docs/06-uat/user-acceptance-test-plan-CIRCULATION-DRAFT.md` | [UAT Plan (clean)](https://claude.ai/artifact/K5YRub8YwKkAufYAcehaLH) | 13 | Circulation version, instructions stripped |
| `docs/06-uat/uat-session-execution-and-enhancement-capture.md` | [UAT Session Execution](https://claude.ai/artifact/NUEkGeSNjUc4ArD9AkVsXr) | 12 | Converted via HTML → markdown |
| `docs/07-delivery-ceremonies/ceremony-facilitation-kit.md` | [Ceremony Facilitation Kit](https://claude.ai/artifact/5udQJD9DFFVqt4RbbGqPjQ) | 16 | |
| `docs/08-training-sop/training-sop-and-operational-documentation.md` | [Training, SOP & Ops Docs](https://claude.ai/artifact/L2iGNtQmm7MZbCsr2zR4nH) | 12 | A standard, not training material |
| `docs/09-readiness/implementation-readiness-report.md` | [Implementation Readiness Report](https://claude.ai/artifact/MW93oXLDp4i4VnVFQvfUUB) | 9 | Converted via docx → markdown; both diagrams recovered |

### Two diagrams did not survive export

The integration map and the UAT plan each contain an embedded diagram that the markdown
export replaced with a text placeholder. Those two diagrams **exist only in the source
documents**. The readiness report's two diagrams were recovered as PNGs and are in
`diagrams/`.

If `docs/` becomes the baseline (see `DOCS-GOVERNANCE.md`), those two diagrams have to be
re-created or captured first, or they are lost.

---

## Deliberately excluded

| Item | Reason |
| --- | --- |
| [UAT — Your Action List](https://claude.ai/artifact/JpJtL5nXrCHX62QHiZxdtq) | Its own byline reads *"Working notes, not for circulation."* Personal working notes do not belong in a shared programme repository. Retrieve it from the source if you want it here. |
| Pre-fix Postman collection | Defective — all twelve pre-request scripts silently skipped. Superseded by the copy committed in `tests/`. |

---

## Test assets

All copied from the artefacts produced 29 October 2026. Not exports.

| File | Note |
| --- | --- |
| `tests/credit-check/collections/credit-check-verification.postman_collection.json` | 10 requests, 76 assertions, 7 folders. Post-fix copy. |
| `tests/credit-check/schemas/credit-check-schemas.json` | **`PROVISIONAL`** — invented, never checked against a provider contract |
| `tests/credit-check/environments/credit-check-uat.postman_environment.json` | `bureauApiKey` deliberately blank |
| `tests/credit-check/run-verification.sh` | Refuses to run without `BASE_URL` and `BUREAU_API_KEY` |
| `tests/credit-check/harness/mock-bureau.js` | Schema-conformant mock. **Not a provider stand-in.** |
| `tests/credit-check/harness/mock-bureau-mutant.js` | Five injected violations, to prove the assertions bite |
| `tests/credit-check/harness/build-env.js` | Environment builder |
| `tests/credit-check/runs/newman-run-mock.json` | Clean run evidence, 76/76 |
| `tests/credit-check/runs/newman-run-mutant.json` | Mutation run evidence, 11 caught |
| `tests/credit-check/VERIFICATION-REPORT.md` | States plainly that provider verification was not performed |

---

## Diagrams

| File | Source |
| --- | --- |
| `diagrams/critical-path-two-tracks.png` | Readiness report §4 |
| `diagrams/rollout-five-stages-four-gates.png` | Readiness report §6 |

Neither is a process model. See `GAPS.md` §1.
