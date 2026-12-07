# Decision and blocker log

Ages are as at **7 December 2026**. The readiness report in `docs/09-readiness/` was
written on 27 November and quotes eight weeks; ten days have passed since.

---

## Open decisions

| Ref | Decision | Owner | Raised | Open for | Gates |
| --- | --- | --- | --- | --- | --- |
| **DEC-01** | Regulatory jurisdiction and applicable consumer-credit regime | Chief Compliance Officer | 1 Oct 2026 | **67 days** | Compliance requirements; UAT exit criterion X-02 |
| **DEC-02** | Straight-through-processing target for Phase 1 | Head of Credit Risk | 1 Oct 2026 | **67 days** | Size of the decisioning build — the largest estimate variable |
| **DEC-03** | Platform position: configure a package, build custom, or hybrid | Sponsor and CIO | 1 Oct 2026 | **67 days** | Procurement, staffing, architecture, sizing, build. Everything. |
| **DEC-04** | Phase 1 scope boundary, by product and channel | Business Sponsor | 1 Oct 2026 | **67 days** | Build scope; journey variant count; rollout definition |
| **INT-DEC-03** | Does the bureau support query-by-reference after an ambiguous timeout? | Head of Architecture | 16 Oct 2026 | **52 days** | Folder 06 of the credit-check suite is written assuming *yes* |

DEC-03 is the master blocker. Every week it stays open moves the earliest credible Phase 1
go-live by one week, with no later stage able to absorb it.

---

## Open blockers

| Ref | Blocker | Owner | First raised | Age | Blocks |
| --- | --- | --- | --- | --- | --- |
| **B-1** | Business rules catalogue does not exist | Credit Policy | 16 Oct 2026 | 52 days | 120–160 decisioning test cases; FRD decisioning requirements |
| **B-2** | Bureau test account permitting footprint inspection | Architecture | 16 Oct 2026 | 52 days | Soft-search and ambiguous-timeout verification; UAT entry criterion E-05 |
| **B-3** | Core banking environment with failure injection | Architecture | 16 Oct 2026 | 52 days | The entire integration-failure test category (4 P1 cases) |

B-2 and B-3 have been raised on five occasions and have never been submitted as formal
provisioning requests. **B-3 does not depend on any open decision** — it is built against
the core banking platform in production today.

---

## Overdue actions

| Ref | Action | Owner | Target | Overdue by |
| --- | --- | --- | --- | --- |
| **A-02** | Rule-authoring capability staffed | Head of Credit Operations | 1 Nov 2026 | **36 days** |

---

## Unassigned roles

No individual is named against any of these. Gate G-A in the readiness report cannot be
passed until they are.

- Scrum master
- Product owner
- QA lead
- Training lead
- Design authority (settles expected-result disputes)
- Owner for each of the eleven risks in the readiness register

---

## Not a decision record

`docs/05-integration/INT-DEC-hypothetical-resolution-NOT-A-DECISION-RECORD.md` resolves
INT-DEC-01, 02 and 03 — **hypothetically**. Its own text states three times that the
answers are assumed for demonstration and have not been validated against any platform or
provider. It is retained as an input to the integration design. It does not close
INT-DEC-03 and must not be cited as though it does.
