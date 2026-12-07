// Mock credit bureau — a SELF-CONSISTENCY HARNESS, not a provider.
// It returns responses that conform to the provisional schemas so the
// collection's assertions can be proven to fire. It proves nothing about
// any real bureau. Do not reuse it as a stand-in for a sandbox.
const http = require('http');
const { URL } = require('url');

const PORT = process.env.PORT || 4010;
const store = new Map();          // clientReference -> stored result
let providerSeq = 1000;

const iso = (ms) => new Date(Date.now() - ms).toISOString().replace('Z', '+00:00');

const baseResult = (clientReference, searchType, status) => ({
  clientReference,
  providerReference: 'BRF-' + (providerSeq++),
  searchType,
  status,
  retrievedAt: iso(1500)           // slightly in the past: age must be > 0
});

const completed = (clientReference, searchType) => Object.assign(
  baseResult(clientReference, searchType, 'COMPLETED'),
  {
    score: { value: 712, model: 'MOCKSCORE-v3', band: 'B' },
    attributes: { totalBalanceMinorUnits: 845000, openAccounts: 4, worstArrears12m: 0 },
    tradelines: [
      { accountType: 'CREDIT_CARD', status: 'OPEN', openedAt: '2021-03',
        closedAt: null, balanceMinorUnits: 245000, currency: 'USD',
        creditLimitMinorUnits: 500000, paymentHistory: ['0','0','0'], arrearsCount: 0 },
      { accountType: 'PERSONAL_LOAN', status: 'CLOSED', openedAt: '2018-07',
        closedAt: '2022-07', balanceMinorUnits: null, currency: null,
        creditLimitMinorUnits: null, paymentHistory: [], arrearsCount: 0 }
    ],
    enquiries: [
      { enquiredAt: '2025-02-11T09:14:00+00:00', searchType: 'hard', enquirerType: 'LENDER' },
      { enquiredAt: '2025-08-02T16:40:00+00:00', searchType: 'soft', enquirerType: 'LENDER' }
    ],
    publicRecords: [],
    flags: []
  }
);

const thinFile = (clientReference, searchType) => Object.assign(
  baseResult(clientReference, searchType, 'THIN_FILE'),
  { score: null, attributes: {}, tradelines: [], enquiries: [], publicRecords: [], flags: [] }
);

const send = (res, code, body, headers = {}) => {
  const payload = JSON.stringify(body);
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json' }, headers));
  res.end(payload);
};

const err = (res, code, errorCode, message, retryable, clientReference) =>
  send(res, code, Object.assign({ errorCode, message, retryable },
    clientReference ? { clientReference } : {}));

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');

  if (url.pathname === '/health') return send(res, 200, { status: 'ok' });

  const auth = req.headers['authorization'] || '';

  if (url.pathname === '/credit-checks' && req.method === 'GET') {
    const ref = url.searchParams.get('clientReference');
    const hit = store.get(ref);
    if (hit) return send(res, 200, hit, { 'X-Consistency-Window': '300' });
    // Unknown reference is a business result, not an error.
    return send(res, 200, Object.assign(baseResult(ref || 'unknown', 'hard', 'NOT_FOUND'),
      { score: null, attributes: {}, enquiries: [] }), { 'X-Consistency-Window': '300' });
  }

  if (url.pathname === '/credit-checks' && req.method === 'POST') {
    let raw = '';
    req.on('data', c => raw += c);
    req.on('end', () => {
      // Auth failure must not echo subject PII.
      if (auth.includes('invalid-credential-for-test')) {
        return err(res, 401, 'UNAUTHORISED', 'Credential rejected', false);
      }
      let body;
      try { body = JSON.parse(raw); }
      catch { return err(res, 400, 'MALFORMED', 'Body is not valid JSON', false); }

      if (!body.searchType) {
        return err(res, 400, 'SEARCH_TYPE_REQUIRED',
          'searchType must be set explicitly; the provider will not assume one',
          false, body.clientReference);
      }
      if (!body.consentReference) {
        return err(res, 422, 'CONSENT_REQUIRED',
          'No consent reference supplied for this purpose', false, body.clientReference);
      }

      const ref = body.clientReference;

      // Idempotency: the same clientReference never produces a second search.
      if (store.has(ref)) return send(res, 200, store.get(ref));

      const result = /PTY-THIN/.test(ref)
        ? thinFile(ref, body.searchType)
        : completed(ref, body.searchType);

      if (body.searchType === 'soft') {
        // A soft search must not appear as a same-day hard enquiry.
        result.enquiries = result.enquiries.filter(e => e.searchType !== 'hard');
      }
      store.set(ref, result);
      return send(res, 200, result);
    });
    return;
  }

  return err(res, 404, 'NOT_FOUND', 'No such route', false);
}).listen(PORT, '127.0.0.1', () => console.log('mock bureau on 127.0.0.1:' + PORT));
