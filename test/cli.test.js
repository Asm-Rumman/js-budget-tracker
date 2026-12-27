'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const CLI = path.join(__dirname, '..', 'src', 'cli.js');

function runCli(args, file) {
  return spawnSync('node', [CLI].concat(args), { env: Object.assign({}, process.env, { BUDGET_FILE: file }), encoding: 'utf8' });
}

test('cli adds, lists and reports', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'cli-')), 'b.json');
  assert.match(runCli(['add-income', '500', '2026-12-01', 'pay'], file).stdout, /Added #1/);
  assert.match(runCli(['add-expense', '20', 'food', '2026-12-02', 'rice'], file).stdout, /Added #2/);
  assert.match(runCli(['list'], file).stdout, /rice/);
  assert.match(runCli(['report', '2026-12'], file).stdout, /Balance:\s+480.00/);
});

test('cli exits 1 with a message on bad input', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'cli-')), 'b.json');
  const r = runCli(['add-expense', '20', 'castles', '2026-12-02'], file);
  assert.strictEqual(r.status, 1);
  assert.match(r.stderr, /Unknown category/);
});
