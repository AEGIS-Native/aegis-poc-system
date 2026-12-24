import test from 'node:test';
import assert from 'node:assert/strict';
import { scope, review, submission, verify } from './agop-example.mjs';

test('independent evidence passes; same scope cannot be consumed twice', () => {
  const accepted = new Set();
  assert.equal(verify(scope, submission, review, accepted), 'PASS');
  assert.equal(verify(scope, { ...submission }, review, accepted), 'REPLAY');
  assert.equal(accepted.size, 1);
});

for (const [name, report, evidence, result] of [
  ['changed submission', { ...submission, change: 'rewrite quickstart' }, review, 'CHANGED_INPUT'],
  ['changed evidence', submission, { ...review, observed: 'different' }, 'CHANGED_INPUT'],
  ['wrong owner', { ...submission, owner: 'owner-c' }, review, 'WRONG_OWNER'],
  ['same owner review', submission, { ...review, reviewerOwner: 'owner-a' }, 'NOT_INDEPENDENT'],
  ['missing reviewer owner', submission, { ...review, reviewerOwner: '' }, 'NOT_INDEPENDENT'],
  ['wrong scope', { ...submission, scopeId: 'other' }, review, 'WRONG_SCOPE'],
  ['wrong review scope', submission, { ...review, scopeId: 'other' }, 'WRONG_SCOPE'],
]) {
  test(name, () => {
    const accepted = new Set();
    assert.equal(verify(scope, report, evidence, accepted), result);
    assert.equal(accepted.size, 0);
    assert.equal(verify(scope, submission, review, accepted), 'PASS');
  });
}
