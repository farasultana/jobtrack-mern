import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

const valid = { company: 'Example Co', role: 'Software Developer Intern', location: 'Hyderabad', status: 'Applied', appliedDate: '2026-12-20', notes: 'Prepare for interview' };
const missingId = '000000000000000000000099';
let records;
let counter;
let server;
let baseUrl;
let failList = false;
// The in-memory repository is used only by tests to isolate HTTP behavior.
const repository = {
  async list() {
    if (failList) throw new Error('Simulated database failure');
    return records;
  },
  async create(data) {
    const id = (++counter).toString(16).padStart(24, '0');
    const item = { _id: id, ...data, createdAt: new Date().toISOString() };
    records.push(item);
    return item;
  },
  async update(id, data) {
    const index = records.findIndex(item => item._id === id);
    if (index === -1) return null;
    records[index] = { ...records[index], ...data };
    return records[index];
  },
  async remove(id) {
    const index = records.findIndex(item => item._id === id);
    if (index === -1) return null;
    return records.splice(index, 1)[0];
  }
};

before(async () => {
  await new Promise(resolve => { server = createApp(repository).listen(0, '127.0.0.1', resolve); });
  baseUrl = 'http://127.0.0.1:' + server.address().port;
});

after(async () => { await new Promise(resolve => server.close(resolve)); });

beforeEach(() => { records = []; counter = 0; failList = false; });

async function call(method, path, body) {
  const response = await fetch(baseUrl + path, {
    method, headers: { 'Content-Type': 'application/json' },
    ...(body !== undefined && { body: JSON.stringify(body) })
  });
  return { status: response.status, data: await response.json() };
}

test('health and empty list', async () => {
  assert.deepEqual(await call('GET', '/api/health'), { status: 200, data: { status: 'ok' } });
  assert.deepEqual(await call('GET', '/api/applications'), { status: 200, data: [] });
});

test('create, read, update and delete', async () => {
  const created = await call('POST', '/api/applications', valid);
  assert.equal(created.status, 201);
  assert.equal(created.data.company, valid.company);
  const id = created.data._id;
  const list = await call('GET', '/api/applications');
  assert.equal(list.data.length, 1);
  assert.equal(list.data[0]._id, id);
  const updated = await call('PUT', '/api/applications/' + id, { ...valid, status: 'Interview' });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.status, 'Interview');
  assert.equal((await call('GET', '/api/applications')).data[0].status, 'Interview');
  assert.equal((await call('DELETE', '/api/applications/' + id)).status, 200);
  assert.deepEqual((await call('GET', '/api/applications')).data, []);
});

test('rejects missing or whitespace-only company and role', async () => {
  const result = await call('POST', '/api/applications', { ...valid, company: ' ', role: '' });
  assert.equal(result.status, 400);
  assert.ok(result.data.errors.company);
  assert.ok(result.data.errors.role);
});

test('rejects invalid date, status and oversized notes', async () => {
  const result = await call('POST', '/api/applications', {
    ...valid, status: 'Unknown', appliedDate: '2026-02-30', notes: 'x'.repeat(501)
  });
  assert.equal(result.status, 400);
  assert.ok(result.data.errors.status);
  assert.ok(result.data.errors.appliedDate);
  assert.ok(result.data.errors.notes);
});

test('rejects non-string fields and ignores unrecognized fields', async () => {
  const invalid = await call('POST', '/api/applications', { ...valid, company: { name: 'Example' } });
  assert.equal(invalid.status, 400);
  const validExtra = await call('POST', '/api/applications', { ...valid, company: '  Example Co  ', admin: true });
  assert.equal(validExtra.status, 201);
  assert.equal(validExtra.data.company, 'Example Co');
  assert.equal(validExtra.data.admin, undefined);
});

test('invalid ID returns 400, missing record returns 404', async () => {
  assert.equal((await call('DELETE', '/api/applications/bad-id')).status, 400);
  assert.equal((await call('DELETE', '/api/applications/' + missingId)).status, 404);
  assert.equal((await call('PUT', '/api/applications/' + missingId, valid)).status, 404);
});

test('malformed JSON returns 400', async () => {
  const response = await fetch(baseUrl + '/api/applications', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{'
  });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).message, 'Invalid JSON body.');
});

test('unexpected repository failure returns generic 500', async () => {
  failList = true;
  const response = await call('GET', '/api/applications');
  assert.equal(response.status, 500);
  assert.equal(response.data.message, 'Something went wrong. Please try again.');
});

test('unknown API path returns 404', async () => {
  assert.equal((await call('GET', '/api/unknown')).status, 404);
});
