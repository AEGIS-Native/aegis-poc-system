// Offline example. The scope and reviewer record are trusted inputs to this demo.
export const scope = Object.freeze({
  id: 'docs-001', owner: 'owner-a', expected: 'add quickstart',
});
export const review = Object.freeze({
  scopeId: 'docs-001', reviewerOwner: 'owner-b', observed: 'add quickstart',
});
export const submission = Object.freeze({
  scopeId: 'docs-001', owner: 'owner-a', change: 'add quickstart',
});

// The caller owns the local set. Only a passing contribution consumes a scope.
export function verify(agreed, report, evidence, acceptedScopes) {
  if (report.scopeId !== agreed.id || evidence.scopeId !== agreed.id) return 'WRONG_SCOPE';
  if (report.owner !== agreed.owner) return 'WRONG_OWNER';
  if (!evidence.reviewerOwner || evidence.reviewerOwner === agreed.owner) return 'NOT_INDEPENDENT';
  if (report.change !== agreed.expected || evidence.observed !== report.change) return 'CHANGED_INPUT';
  if (acceptedScopes.has(agreed.id)) return 'REPLAY';
  acceptedScopes.add(agreed.id);
  return 'PASS';
}
