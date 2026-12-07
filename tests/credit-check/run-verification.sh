#!/usr/bin/env bash
# Credit check integration verification runner.
#
# Usage:
#   BASE_URL=https://sandbox.provider.example \
#   BUREAU_API_KEY=... \
#   ./run-verification.sh
#
# The API key is passed at run time and never committed. If BUREAU_API_KEY is
# unset the run is refused rather than silently executing unauthenticated.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COLLECTION="$HERE/credit-check-verification.postman_collection.json"
ENVIRONMENT="$HERE/credit-check-uat.postman_environment.json"
OUTDIR="${OUTDIR:-$HERE/runs}"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"

: "${BASE_URL:?BASE_URL must be set (bureau sandbox base URL)}"
: "${BUREAU_API_KEY:?BUREAU_API_KEY must be set; pass it at run time, never commit it}"

command -v newman >/dev/null 2>&1 || { echo "newman not found: npm install -g newman"; exit 1; }

mkdir -p "$OUTDIR"

echo "Collection : $COLLECTION"
echo "Target     : $BASE_URL"
echo "Run id     : $STAMP"
echo

# --bail is deliberately NOT used: a failure in folder 02 should not hide
# whether the control assertions in 05 and 07 would also have failed.
newman run "$COLLECTION" \
  -e "$ENVIRONMENT" \
  --env-var "baseUrl=$BASE_URL" \
  --env-var "bureauApiKey=$BUREAU_API_KEY" \
  --reporters cli,json,junit \
  --reporter-json-export "$OUTDIR/run-$STAMP.json" \
  --reporter-junit-export "$OUTDIR/run-$STAMP.xml" \
  --timeout-request 15000 \
  --suppress-exit-code

echo
echo "Reports written to $OUTDIR/run-$STAMP.{json,xml}"
cat <<'MANUAL'

MANUAL STEPS — the run does not and cannot prove these on its own:

  1. Inspect the bureau test account file for the soft-search subject.
     Expected: NO footprint from folder 03.
  2. Inspect the file for the hard-search subject.
     Expected: EXACTLY ONE hard enquiry, after folders 02, 06 and 07 combined.
  3. Confirm the provider's stated consistency window for NOT_FOUND.
     Without it, NOT_FOUND is not authoritative and the case must be referred,
     never retried.

Record all three in the verification report before signing anything off.
MANUAL
