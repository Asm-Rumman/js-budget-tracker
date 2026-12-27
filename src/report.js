'use strict';

function formatMoney(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, '0');
  return sign + whole.toLocaleString('en-US') + '.' + frac;
}

function totalsByCategory(entries) {
  const totals = {};
  entries.filter(function (e) { return e.type === 'expense'; }).forEach(function (e) {
    totals[e.category] = (totals[e.category] || 0) + e.cents;
  });
  return totals;
}

function monthlyReport(ledger, month) {
  const entries = ledger.filterByMonth(month);
  const income = entries.filter(function (e) { return e.type === 'income'; })
    .reduce(function (s, e) { return s + e.cents; }, 0);
  const expense = entries.filter(function (e) { return e.type === 'expense'; })
    .reduce(function (s, e) { return s + e.cents; }, 0);
  const byCat = totalsByCategory(entries);
  const lines = ['Report for ' + month, '-----------------'];
  lines.push('Income:   ' + formatMoney(income));
  lines.push('Expenses: ' + formatMoney(expense));
  lines.push('Balance:  ' + formatMoney(income - expense));
  const cats = Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; });
  if (cats.length) {
    lines.push('', 'Spending by category:');
    cats.forEach(function (c) {
      const pct = expense ? Math.round((byCat[c] / expense) * 100) : 0;
      lines.push('  ' + c.padEnd(10) + formatMoney(byCat[c]).padStart(10) + '  ' + pct + '%');
    });
  }
  return lines.join('\n');
}

function listEntries(entries) {
  if (!entries.length) return 'No entries.';
  return entries.map(function (e) {
    const sign = e.type === 'income' ? '+' : '-';
    return '#' + e.id + ' ' + e.date + ' ' + sign + formatMoney(e.cents) + ' ' + e.category + (e.note ? ' (' + e.note + ')' : '');
  }).join('\n');
}

module.exports = { formatMoney, totalsByCategory, monthlyReport, listEntries };
