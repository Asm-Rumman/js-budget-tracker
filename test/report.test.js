'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { Ledger } = require('../src/ledger');
const { formatMoney, totalsByCategory, monthlyReport, listEntries } = require('../src/report');

function sampleLedger() {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'sample.json'), 'utf8'));
  return new Ledger(data.entries);
}

test('formatMoney handles cents and thousands', () => {
  assert.strictEqual(formatMoney(5), '0.05');
  assert.strictEqual(formatMoney(123456), '1,234.56');
  assert.strictEqual(formatMoney(-250), '-2.50');
});

test('totalsByCategory sums expenses only', () => {
  const t = totalsByCategory(sampleLedger().entries);
  assert.strictEqual(t.food, 9825);
  assert.strictEqual(t.rent, 45000);
  assert.strictEqual(t.income, undefined);
});

test('monthlyReport shows income, expenses and balance', () => {
  const r = monthlyReport(sampleLedger(), '2026-12');
  assert.match(r, /Income:\s+1,200.00/);
  assert.match(r, /Expenses: 578.25/);
  assert.match(r, /Balance:\s+621.75/);
  assert.match(r, /rent/);
});

test('monthlyReport for empty month has zero totals and no category block', () => {
  const r = monthlyReport(sampleLedger(), '2025-01');
  assert.match(r, /Balance:\s+0.00/);
  assert.ok(!/Spending by category/.test(r));
});

test('listEntries formats lines and empty list', () => {
  assert.strictEqual(listEntries([]), 'No entries.');
  assert.match(listEntries(sampleLedger().entries), /#1 2026-12-01 \+1,200.00 income \(stipend\)/);
});
