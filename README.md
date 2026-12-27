# js-budget-tracker

A command line budget tracker written in plain Node.js (no dependencies). Record income and expenses, list them, and print a monthly report with spending by category. Data is kept in a local JSON file.

This is a learning project written to practise modular JavaScript, the built-in node:test runner and file storage.

## Problem it solves

Many people only need a simple way to see where the month's money went. Spreadsheets work, but a tiny CLI that validates input and totals categories is faster for quick daily entries.

## Features

- Add income and expenses with a date and optional note.
- Fixed categories (food, transport, rent, utilities, education, health, savings, other) so reports stay consistent.
- Money stored as integer cents, so totals never suffer floating point drift.
- Strict validation: positive amounts, real calendar dates, known categories.
- Monthly report: income, expenses, balance and a category breakdown with percentages.
- Safe saving: data is written to a temporary file and renamed.

## Tech stack

Node.js 18+ (CommonJS modules, fs, node:test). No npm packages.

## Project structure

~~~
js-budget-tracker/
  src/
    categories.js   allowed categories and validation
    ledger.js       Ledger class, cents conversion, date check
    report.js       money formatting, monthly report, list output
    storage.js      load and save JSON safely
    cli.js          command line entry point
  test/
    ledger.test.js
    report.test.js
    storage.test.js
    cli.test.js
  data/sample.json  sample entries used by the report tests
  package.json
~~~

## Setup

~~~
git clone https://github.com/Asm-Rumman/js-budget-tracker.git
cd js-budget-tracker
node --version      # needs 18 or newer
~~~

## Usage

~~~
node src/cli.js add-income 1200 2026-12-01 stipend
node src/cli.js add-expense 82.50 food 2026-12-05 groceries
node src/cli.js list 2026-12
node src/cli.js report 2026-12
node src/cli.js remove 2
~~~

Set BUDGET_FILE to use another data file; the default is my-budget.json in the current folder. You can try the sample data with: BUDGET_FILE=data/sample.json node src/cli.js report 2026-12

Example report (described): it prints a heading "Report for 2026-12", then Income, Expenses and Balance lines (for the sample data: 1,200.00, 578.25 and 621.75), then a "Spending by category" list sorted from largest to smallest, with each category's amount and share of total spending.

## Running the tests

~~~
npm test
~~~

## Limitations and next steps

- Single user, single file; no editing of an existing entry (remove and re-add).
- One currency, no symbol.
- Possible additions: budgets per category with warnings, CSV export, recurring entries.
