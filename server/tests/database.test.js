import 'dotenv/config';
import mongoose from 'mongoose';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mongoRepository } from '../src/model.js';

test('MongoDB repository persists, updates and deletes a real document', async () => {
  if (!process.env.MONGODB_URI) throw new Error('Configure MONGODB_URI in server/.env before running this test.');
  let id;
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    const marker = 'DB test ' + randomUUID();
    const created = await mongoRepository.create({
      company: marker, role: 'Temporary test record', status: 'Applied',
      appliedDate: '2026-12-20', location: '', notes: ''
    });
    id = created._id.toString();
    assert.ok((await mongoRepository.list()).some(item => item._id.toString() === id && item.company === marker));
    const updated = await mongoRepository.update(id, { status: 'Interview' });
    assert.equal(updated.status, 'Interview');
    assert.ok(await mongoRepository.remove(id));
    assert.ok(!(await mongoRepository.list()).some(item => item._id.toString() === id));
    id = undefined;
  } finally {
    try { if (id && mongoose.connection.readyState === 1) await mongoRepository.remove(id); }
    finally { await mongoose.disconnect(); }
  }
});
