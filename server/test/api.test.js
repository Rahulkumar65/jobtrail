import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

// These cases are rejected before any database query, so MongoDB is not needed.
let server, base;
before(() => new Promise((done) => {
  server = app.listen(0, () => {
    base = `http://localhost:${server.address().port}/api`;
    done();
  });
}));
after(() => server.close());

const cases = [
  ['unknown status filter', '/applications?status=nope', {}, 400],
  ['malformed id', '/applications/123', { method: 'DELETE' }, 400],
  ['unknown route', '/missing', {}, 404],
  ['malformed JSON', '/applications',
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' }, 400],
];
for (const [name, path, options, status] of cases) {
  test(name, async () => {
    const res = await fetch(base + path, options);
    assert.equal(res.status, status);
    assert.ok((await res.json()).error);
  });
}

test('POST without company and role is rejected', async () => {
  // Mongoose validates before writing, so this also fails without a database.
  const res = await fetch(`${base}/applications`, { method: 'POST' });
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /required/);
});
