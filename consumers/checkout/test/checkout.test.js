const test = require('node:test');
const assert = require('node:assert/strict');
const checkout = require('..');

test('charges a small order', () => assert.equal(checkout.charge(15), 15));
test('labels a large order', () => assert.ok(checkout.label(2500).startsWith('$')));
