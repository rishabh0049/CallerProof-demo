const test = require('node:test');
const assert = require('node:assert/strict');
const { csvRow } = require('..');

test('keeps one row to two columns', () => {
  assert.equal(csvRow('server', 1234.5).split(',').length, 2);
});
