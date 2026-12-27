'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { load, save } = require('../src/storage');
const { Ledger } = require('../src/ledger');

function tmpFile() {
  return path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'budget-')), 'b.json');
}

test('load returns empty ledger when file is missing', () => {
  assert.strictEqual(load(tmpFile()).entries.length, 0);
});

test('save then load round-trips entries', () => {
  const f = tmpFile();
  const l = new Ledger();
  l.add('expense', 12.34, 'food', '2026-12-03', 'tea');
  save(f, l);
  const again = load(f);
  assert.strictEqual(again.entries.length, 1);
  assert.strictEqual(again.entries[0].cents, 1234);
  assert.strictEqual(again.nextId, 2);
});

test('load rejects invalid JSON', () => {
  const f = tmpFile();
  fs.writeFileSync(f, '{not json');
  assert.throws(() => load(f), /not valid JSON/);
});

test('load rejects wrong shape', () => {
  const f = tmpFile();
  fs.writeFileSync(f, '{"foo": 1}');
  assert.throws(() => load(f), /missing entries/);
});
