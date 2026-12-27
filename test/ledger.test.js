'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { Ledger, toCents, isValidDate } = require('../src/ledger');

test('toCents rounds safely', () => {
  assert.strictEqual(toCents('10.10'), 1010);
  assert.strictEqual(toCents(0.29), 29);
});

test('toCents rejects bad amounts', () => {
  assert.throws(() => toCents('abc'));
  assert.throws(() => toCents(0));
  assert.throws(() => toCents(-5));
});

test('isValidDate checks real calendar dates', () => {
  assert.ok(isValidDate('2026-12-31'));
  assert.ok(!isValidDate('2026-02-30'));
  assert.ok(!isValidDate('12/31/2026'));
});

test('add assigns increasing ids', () => {
  const l = new Ledger();
  const a = l.add('expense', 5, 'food', '2026-12-01');
  const b = l.add('expense', 6, 'food', '2026-12-02');
  assert.strictEqual(b.id, a.id + 1);
});

test('add rejects unknown category and bad type', () => {
  const l = new Ledger();
  assert.throws(() => l.add('expense', 5, 'yachts', '2026-12-01'), /Unknown category/);
  assert.throws(() => l.add('gift', 5, 'food', '2026-12-01'), /Type must be/);
});

test('balance counts income minus expenses', () => {
  const l = new Ledger();
  l.add('income', 100, 'income', '2026-12-01');
  l.add('expense', 30.5, 'food', '2026-12-02');
  assert.strictEqual(l.balanceCents(), 6950);
});

test('remove deletes an entry and errors on missing id', () => {
  const l = new Ledger();
  const e = l.add('expense', 5, 'food', '2026-12-01');
  l.remove(e.id);
  assert.strictEqual(l.entries.length, 0);
  assert.throws(() => l.remove(99), /No entry/);
});

test('filterByMonth only returns that month', () => {
  const l = new Ledger();
  l.add('expense', 5, 'food', '2026-11-30');
  l.add('expense', 5, 'food', '2026-12-01');
  assert.strictEqual(l.filterByMonth('2026-12').length, 1);
});
