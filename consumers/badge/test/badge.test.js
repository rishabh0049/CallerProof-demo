const test = require('node:test');
const assert = require('node:assert/strict');
const { badge } = require('..');

test('shows the starting price', () => assert.equal(badge(9), 'from $9.00'));
