# Credit Check API — Verification Report

**Date:** 29 October 2026
**Interface:** INT-01, credit bureau
**Prepared by:** Adarsh Mohanty
**Status:** Harness verified. **Provider verification NOT performed.**

---

## 1. What was actually executed

The collection was executed twice, against a local mock, using Newman 6.2.3.

| Run | Target | Assertions | Failed |
| --- | --- | --- | --- |
| Clean | Schema-conformant mock | 76 | 0 |
| Mutant | Mock with five injected violations | 76 | 11 |

**No credit bureau was contacted. No credential was used. No credit file was touched. No footprint was created.**

## 2. What this proves

That the collection and the schemas are internally coherent and that the assertions fire on violation. Specifically, the mutation run confirmed each of these is caught rather than passed over:

| Injected violation | Caught by |
| --- | --- |
| Soft search answered as a hard search | `searchType echoed back as soft`; response schema |
| Soft search creating a same-day hard enquiry | `This search does not appear as a hard enquiry in its own history` |
| Missing `searchType` silently defaulted to hard | `Rejected with 4xx`; `Response did not silently perform a hard search` |
| `flags` block dropped at the adapter | `Flags block present` |
| Money as a float with no currency | `Monetary values are integer minor units with a currency` |
| Resubmission creating a second search | `Same providerReference returned`; `retrievedAt unchanged` |

## 3. What this does NOT prove

Nothing about any real credit bureau. The schemas are modelled on common bureau API shapes and have **not** been checked against a provider contract. Field names, enum values, status vocabulary and error codes are all assumed.

A green run against the real sandbox would still not prove the footprint behaviour — that requires inspecting the credit file (section 6).

## 4. Defects found and fixed during harness verification

Both were in the collection itself. Both would have wasted a sandbox session and, in the second case, consumed real bureau calls before anyone noticed.

**D-1 — Pre-request scripts never executed.** Every `event.listen` was set to `prerequisite`; the valid value is `prerequest`. All 12 pre-request scripts were silently skipped, including the collection-level script that builds the composite `clientReference`. Consequence: `{{clientReference}}` went to the wire unresolved, and folder 01's entire request-schema validation did nothing while reporting nothing. Silent no-ops are the worst failure mode in a test suite — it reported green on work it had not done.

**D-2 — `retrievedAt` assertions were too weak to catch a duplicate search.** Folders 06 and 07 asserted only that `retrievedAt` was in the past, which is true of a brand-new timestamp. A genuine second bureau call would have passed. Now both compare against the value captured in folder 02. This was found only by the mutation run, not by the clean run — a green suite would have shipped with a hole in exactly the assertion that protects against duplicate footprints.

## 5. Blocking dependency

This verification cannot proceed against a provider. **Blocker B-2 — a bureau test account permitting footprint inspection — remains unprovisioned.** It has now been flagged on 16 October, 23 October, and here. Lead time is weeks. UAT entry criterion E-05 depends on it, and UAT-INT-003 cannot pass without it.

INT-DEC-03 (does the provider support query-by-reference after an ambiguous timeout?) is also still unanswered. Folder 06 is written on the assumption that it does. If the answer is no, folder 06 is replaced by an assertion that no retry occurs and the application is referred.

## 6. To complete verification once the sandbox exists

1. Replace the three schemas in `schemas/credit-check-schemas.json` with the provider's real specification. Until then, every schema assertion is checking an invention.
2. Re-point `baseUrl` and supply `BUREAU_API_KEY` at run time.
3. Run `./run-verification.sh`.
4. **Inspect the credit file**, twice:
   - after folder 03 — expected: no footprint;
   - after folders 02, 06 and 07 — expected: exactly one hard enquiry.
5. Record the provider's stated consistency window for `NOT_FOUND`. Without it, `NOT_FOUND` is not authoritative and the case must be referred, not retried.
6. Commit the run reports alongside this document.

Step 4 is the only one that proves the thing that matters. The other five are preparation for it.

## 7. Files

| File | Purpose |
| --- | --- |
| `credit-check-verification.postman_collection.json` | 10 requests, 76 assertions, 7 folders |
| `credit-check-uat.postman_environment.json` | Environment; `bureauApiKey` deliberately blank |
| `schemas/credit-check-schemas.json` | Request, response, error schemas — **provisional** |
| `run-verification.sh` | Runner; refuses to run without a key |
| `newman-run-mock.json` | Clean run evidence, 76/76 |
| `newman-run-mutant.json` | Mutation run evidence, 11 caught |
| `harness/mock-bureau.js` | Schema-conformant mock |
| `harness/mock-bureau-mutant.js` | Mock with five injected violations |

The two mock files are a test harness, not a provider stand-in. Do not let them become the thing the integration is tested against.
