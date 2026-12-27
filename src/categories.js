'use strict';

// Fixed list of categories keeps reports consistent.
const CATEGORIES = ['food', 'transport', 'rent', 'utilities', 'education', 'health', 'savings', 'other'];

function isValidCategory(name) {
  return CATEGORIES.indexOf(String(name).toLowerCase()) !== -1;
}

function normalizeCategory(name) {
  const n = String(name || 'other').trim().toLowerCase();
  if (!isValidCategory(n)) {
    throw new Error('Unknown category: ' + name + '. Use one of: ' + CATEGORIES.join(', '));
  }
  return n;
}

module.exports = { CATEGORIES, isValidCategory, normalizeCategory };
