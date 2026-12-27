'use strict';

const { normalizeCategory } = require('./categories');

// Money is stored as integer cents to avoid floating point errors.
function toCents(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error('Amount must be a positive number');
  }
  return Math.round(n * 100);
}

function isValidDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + 'T00:00:00Z');
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

class Ledger {
  constructor(entries) {
    this.entries = entries ? entries.slice() : [];
    this.nextId = this.entries.reduce((m, e) => Math.max(m, e.id), 0) + 1;
  }

  add(type, amount, category, date, note) {
    if (type !== 'income' && type !== 'expense') {
      throw new Error('Type must be income or expense');
    }
    if (!isValidDate(date)) {
      throw new Error('Date must be a real date in YYYY-MM-DD format');
    }
    const entry = {
      id: this.nextId++,
      type: type,
      cents: toCents(amount),
      category: type === 'income' ? 'income' : normalizeCategory(category),
      date: date,
      note: note || ''
    };
    this.entries.push(entry);
    return entry;
  }

  remove(id) {
    const i = this.entries.findIndex(function (e) { return e.id === id; });
    if (i === -1) throw new Error('No entry with id ' + id);
    return this.entries.splice(i, 1)[0];
  }

  filterByMonth(month) {
    return this.entries.filter(function (e) { return e.date.slice(0, 7) === month; });
  }

  balanceCents(entries) {
    const list = entries || this.entries;
    return list.reduce(function (sum, e) {
      return sum + (e.type === 'income' ? e.cents : -e.cents);
    }, 0);
  }
}

module.exports = { Ledger, toCents, isValidDate };
