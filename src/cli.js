#!/usr/bin/env node
'use strict';

const { load, save } = require('./storage');
const { monthlyReport, listEntries, formatMoney } = require('./report');
const { CATEGORIES } = require('./categories');

const FILE = process.env.BUDGET_FILE || 'my-budget.json';

const HELP = [
  'Usage:',
  '  node src/cli.js add-expense <amount> <category> <YYYY-MM-DD> [note]',
  '  node src/cli.js add-income <amount> <YYYY-MM-DD> [note]',
  '  node src/cli.js list [YYYY-MM]',
  '  node src/cli.js report <YYYY-MM>',
  '  node src/cli.js remove <id>',
  '  node src/cli.js categories',
  '',
  'Set BUDGET_FILE to use a different data file (default my-budget.json).'
].join('\n');

function run(argv, out) {
  const cmd = argv[0];
  const ledger = load(FILE);
  switch (cmd) {
    case 'add-expense': {
      const e = ledger.add('expense', argv[1], argv[2], argv[3], argv.slice(4).join(' '));
      save(FILE, ledger);
      out('Added #' + e.id + ': ' + formatMoney(e.cents) + ' ' + e.category);
      break;
    }
    case 'add-income': {
      const e = ledger.add('income', argv[1], 'income', argv[2], argv.slice(3).join(' '));
      save(FILE, ledger);
      out('Added #' + e.id + ': +' + formatMoney(e.cents));
      break;
    }
    case 'list':
      out(listEntries(argv[1] ? ledger.filterByMonth(argv[1]) : ledger.entries));
      break;
    case 'report':
      if (!/^\d{4}-\d{2}$/.test(argv[1] || '')) throw new Error('Give a month like 2026-12');
      out(monthlyReport(ledger, argv[1]));
      break;
    case 'remove':
      ledger.remove(Number(argv[1]));
      save(FILE, ledger);
      out('Removed #' + argv[1]);
      break;
    case 'categories':
      out(CATEGORIES.join(', '));
      break;
    default:
      out(HELP);
  }
}

if (require.main === module) {
  try {
    run(process.argv.slice(2), console.log);
  } catch (err) {
    console.error('Error: ' + err.message);
    process.exit(1);
  }
}

module.exports = { run };
