import assert from 'node:assert/strict';
import test from 'node:test';
import { quote } from './quote.mjs';

test('rejects a non-boolean rate card flag', () => {
  assert.deepEqual(quote('10', 'mono', 'false'), { status: 'invalid_input', totalCents: null });
});

test('rejects non-text page counts', () => {
  for (const pages of [10, ['10']]) {
    assert.deepEqual(quote(pages, 'mono', true), { status: 'invalid_input', totalCents: null });
  }
});

for (const [id, pages, mode, ready, status, totalCents] of [
  ['T1', '10', 'mono', true, 'quoted', 120], ['T2', '4', 'color', true, 'quoted', 140],
  ['T3', '1', 'color', true, 'quoted', 35], ['T4', '100', 'mono', true, 'quoted', 1200],
  ['T5', '0', 'mono', true, 'invalid_input', null], ['T6', '1.5', 'color', true, 'invalid_input', null],
  ['T8', '10', 'mono', false, 'rate_unavailable', null],
]) {
  test(id, () => assert.deepEqual(quote(pages, mode, ready), { status, totalCents }));
}

test('T7 repeated checks produce the same quote', () => {
  for (let i = 0; i < 2; i++) {
    assert.deepEqual(quote('10', 'mono', true), { status: 'quoted', totalCents: 120 });
  }
});
