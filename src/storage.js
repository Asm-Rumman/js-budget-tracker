'use strict';

const fs = require('fs');
const { Ledger } = require('./ledger');

function load(file) {
  if (!fs.existsSync(file)) return new Ledger();
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    throw new Error('Could not read ' + file + ': file is not valid JSON');
  }
  if (!Array.isArray(data.entries)) {
    throw new Error('Could not read ' + file + ': missing entries list');
  }
  return new Ledger(data.entries);
}

function save(file, ledger) {
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify({ entries: ledger.entries }, null, 2));
  fs.renameSync(tmp, file); // write then rename so a crash cannot corrupt the file
}

module.exports = { load, save };
