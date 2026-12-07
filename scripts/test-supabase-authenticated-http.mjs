import assert from 'node:assert/strict';

const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const email = process.env.SMS_HTTP_TEST_EMAIL;
const password = process.env.SMS_HTTP_TEST_PASSWORD;
const ownSchoolId = process.env.SMS_HTTP_TEST_OWN_SCHOOL_ID;
const otherSchoolId = process.env.SMS_HTTP_TEST_OTHER_SCHOOL_ID;

for (const [name, value] of Object.entries({
  NEXT_PUBLIC_SUPABASE_URL: baseUrl,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: anonKey,
  SMS_HTTP_TEST_EMAIL: email,
  SMS_HTTP_TEST_PASSWORD: password,
  SMS_HTTP_TEST_OWN_SCHOOL_ID: ownSchoolId,
  SMS_HTTP_TEST_OTHER_SCHOOL_ID: otherSchoolId,
})) {
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
}

assert.notEqual(ownSchoolId, otherSchoolId, 'The two school fixture IDs must differ');

const apiUrl = baseUrl.replace(/\/+$/, '');
const headers = {
  apikey: anonKey,
  'content-type': 'application/json',
};

async function request(path, options = {}) {
  const response = await fetch(`${apiUrl}${path}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });
  const body = await response.text();
  let data;
  try {
    data = body ? JSON.parse(body) : null;
  } catch {
    data = body;
  }
  return { response, data };
}

async function main() {
  console.log('1. Password grant returns a real authenticated session...');
  const { response: loginResponse, data: session } = await request(
    '/auth/v1/token?grant_type=password',
    { method: 'POST', body: JSON.stringify({ email, password }) },
  );
  assert.equal(loginResponse.status, 200, `Auth HTTP ${loginResponse.status}`);
  assert.ok(session?.access_token, 'Auth response did not contain an access token');
  assert.ok(session?.user?.id, 'Auth response did not contain a user ID');
  console.log(`   PASS: authenticated user ${session.user.id}`);

  const authHeaders = { authorization: `Bearer ${session.access_token}` };

  console.log('2. Access token resolves to the same Auth user...');
  const { response: userResponse, data: user } = await request('/auth/v1/user', {
    headers: authHeaders,
  });
  assert.equal(userResponse.status, 200, `User HTTP ${userResponse.status}`);
  assert.equal(user?.id, session.user.id, 'Access token resolved to a different user');
  console.log('   PASS: token identity verified.');

  for (const table of ['school_cash_registers', 'school_payments']) {
    console.log(`3. Authenticated RLS reads for ${table}...`);
    const select = 'id,school_id';
    const ownPath = `/rest/v1/${table}?select=${select}&school_id=eq.${encodeURIComponent(ownSchoolId)}&limit=50`;
    const otherPath = `/rest/v1/${table}?select=${select}&school_id=eq.${encodeURIComponent(otherSchoolId)}&limit=50`;

    const { response: ownResponse, data: ownRows } = await request(ownPath, {
      headers: authHeaders,
    });
    assert.equal(ownResponse.status, 200, `${table} own-school HTTP ${ownResponse.status}: ${JSON.stringify(ownRows)}`);
    assert.ok(Array.isArray(ownRows), `${table} own-school response was not an array`);
    assert.ok(
      ownRows.every((row) => row.school_id === ownSchoolId),
      `${table} returned a row outside the requested school`,
    );

    const { response: otherResponse, data: otherRows } = await request(otherPath, {
      headers: authHeaders,
    });
    assert.equal(otherResponse.status, 200, `${table} cross-school HTTP ${otherResponse.status}: ${JSON.stringify(otherRows)}`);
    assert.ok(Array.isArray(otherRows), `${table} cross-school response was not an array`);
    assert.equal(otherRows.length, 0, `RLS LEAK: ${table} exposed rows from another school`);

    console.log(`   PASS: own-school rows=${ownRows.length}; other-school rows=0.`);
  }

  console.log('ALL AUTHENTICATED HTTP READ-ONLY TESTS PASSED.');
}

main().catch((error) => {
  console.error('AUTHENTICATED HTTP TEST FAILED:', error.message);
  process.exitCode = 1;
});
