// Generates the Postman environment from the schema file.
// Schemas travel as JSON strings so CI can swap them per provider.
const fs = require('fs');
const path = require('path');

const schemas = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];

const env = {
  id: 'credit-check-uat-env',
  name: 'Credit Check — UAT (provisional schemas)',
  _postman_variable_scope: 'environment',
  values: [
    { key: 'baseUrl', value: process.env.BASE_URL || 'http://127.0.0.1:4010', type: 'default', enabled: true },
    { key: 'bureauApiKey', value: '', type: 'secret', enabled: true },
    { key: 'schemaRequest',  value: JSON.stringify(schemas.creditCheckRequest),  type: 'default', enabled: true },
    { key: 'schemaResponse', value: JSON.stringify(schemas.creditCheckResponse), type: 'default', enabled: true },
    { key: 'schemaError',    value: JSON.stringify(schemas.errorResponse),       type: 'default', enabled: true }
  ]
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(env, null, 2));
console.log('wrote', out, '-', env.values.length, 'variables');
console.log('NOTE: bureauApiKey is intentionally blank. Supply it at run time with --env-var, never in the committed file.');
