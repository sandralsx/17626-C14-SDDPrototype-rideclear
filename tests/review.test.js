import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, applyCommand, parseTime } from '../frontend/domain.js';
import { createDraft, editDraft, needsReview, comparison, keepDraft, adoptLatest, restoreOriginal } from '../frontend/review.js';

// A4-CR-1 fixtures (specs/003-draft-aware-concurrent-edit/spec.md).
const FIXTURES = {
  F1: { leg: 'outbound', draft: { eta: '09:15', status: 'en-route', acceptedChange: false }, peer: { eta: '09:18', status: 'en-route' }, changed: { eta: true, status: false } },
  F2: { leg: 'return', draft: { eta: '17:25', status: 'en-route', acceptedChange: true }, peer: { eta: '17:40', status: 'en-route' }, changed: { eta: true, status: true } },
  F3: { leg: 'return', draft: { eta: '17:25', status: 'en-route', acceptedChange: false }, peer: { eta: '', status: 'scheduled' }, changed: { eta: true, status: false } },
  F4: { leg: 'return', draft: { eta: '17:20', status: 'scheduled', acceptedChange: false }, peer: { eta: '17:15', status: 'en-route' }, changed: { eta: false, status: true } },
  F5: { leg: 'return', draft: { eta: '', status: 'en-route', acceptedChange: true }, peer: { eta: '17:20', status: 'en-route' }, changed: { eta: true, status: true } }
};
const tripOf = (state, leg) => state.trips.find(t => t.id === leg);

/** Tab A drafts at revision 0; tab B saves the peer values with acceptance unchecked (revision 1). */
function setup(f) {
  const initial = createInitialState();
  const draft = createDraft(tripOf(initial, f.leg), initial.revision, f.draft);
  const peer = applyCommand(initial, { type: 'updateTrip', tripId: f.leg, eta: parseTime(f.peer.eta), status: f.peer.status, acceptedChange: false });
  peer.revision = initial.revision + 1;
  return { draft, peer, trip: tripOf(peer, f.leg) };
}

for (const [name, f] of Object.entries(FIXTURES)) {
  test(`${name}: comparison exposes the four facts, saved revision and as-of (FR-020)`, () => {
    const { draft, peer, trip } = setup(f);
    assert.equal(needsReview(draft, peer.revision), true);
    const c = comparison(draft, trip, peer.revision);
    assert.equal(c.draft.eta, f.draft.eta);
    assert.equal(c.draft.status, f.draft.status);
    assert.equal(c.draft.acceptedChange, f.draft.acceptedChange);
    assert.equal(c.saved.eta, f.peer.eta);
    assert.equal(c.saved.status, f.peer.status);
    assert.equal(c.saved.revision, 1);
    assert.equal(c.saved.updatedAt, trip.updatedAt);
    assert.deepEqual(c.changed, f.changed);
  });

  test(`${name}: inspection is pure — no draft change, no state change (FR-021)`, () => {
    const { draft, peer, trip } = setup(f);
    const draftBefore = structuredClone(draft); const stateBefore = structuredClone(peer);
    needsReview(draft, peer.revision); comparison(draft, trip, peer.revision);
    assert.deepEqual(draft, draftBefore);
    assert.deepEqual(peer, stateBefore);
  });

  test(`${name}: keep draft retains all three values and reviews the saved revision (FR-022/023)`, () => {
    const { draft, peer, trip } = setup(f);
    const kept = keepDraft(draft, trip, peer.revision);
    assert.deepEqual(kept.values, f.draft);
    assert.equal(kept.revision, peer.revision);
    assert.equal(kept.choice, 'draft');
    assert.equal(needsReview(kept, peer.revision), false);
    assert.deepEqual(kept.original, { revision: 0, values: f.draft, base: draft.base });
    assert.deepEqual(kept.base, { eta: f.peer.eta, status: f.peer.status });
  });

  test(`${name}: adopt latest previews saved values without inventing acceptance; restore is exact (FR-023/024)`, () => {
    const { draft, peer, trip } = setup(f);
    const adopted = adoptLatest(draft, trip, peer.revision);
    assert.deepEqual(adopted.values, { eta: f.peer.eta, status: f.peer.status, acceptedChange: false });
    assert.equal(adopted.revision, peer.revision);
    assert.equal(adopted.choice, 'latest');
    const restored = restoreOriginal(adopted);
    assert.deepEqual(restored.values, f.draft);
    assert.equal(restored.revision, 0);
    assert.deepEqual(restored.base, draft.base);
    assert.equal(restored.original, null);
    assert.equal(needsReview(restored, peer.revision), true);
    assert.deepEqual(draft, setup(f).draft, 'the original draft object is never mutated');
  });

  test(`${name}: saving adopted values that equal the saved record is a no-op (AS-34)`, () => {
    const { draft, peer, trip } = setup(f);
    const adopted = adoptLatest(draft, trip, peer.revision);
    const next = applyCommand(peer, { type: 'updateTrip', tripId: f.leg, eta: parseTime(adopted.values.eta), status: adopted.values.status, acceptedChange: adopted.values.acceptedChange });
    assert.equal(next, peer);
  });
}

test('a further peer update invalidates a reviewed draft but keeps candidate and original (AS-30)', () => {
  const { draft, peer, trip } = setup(FIXTURES.F2);
  const kept = keepDraft(draft, trip, peer.revision);
  const later = applyCommand(peer, { type: 'updateTrip', tripId: 'return', eta: 1070, status: 'en-route', acceptedChange: false });
  later.revision = peer.revision + 1;
  assert.equal(needsReview(kept, later.revision), true);
  const c = comparison(kept, tripOf(later, 'return'), later.revision);
  assert.equal(c.saved.eta, '17:50');
  assert.equal(c.draft.eta, '17:25');
  assert.deepEqual(c.changed, { eta: true, status: false }, 'changes are measured against the reviewed values');
  assert.equal(c.reviewedBefore, true);
  const rekept = keepDraft(kept, tripOf(later, 'return'), later.revision);
  assert.equal(rekept.revision, later.revision);
  assert.deepEqual(rekept.original, kept.original, 'the first original draft is kept across re-reviews');
  assert.deepEqual(restoreOriginal(rekept).values, FIXTURES.F2.draft);
});

test('typing keeps review metadata; restore without an original is a no-op', () => {
  const { draft, peer, trip } = setup(FIXTURES.F1);
  const kept = keepDraft(draft, trip, peer.revision);
  const edited = editDraft(kept, { eta: '09:16', status: 'en-route', acceptedChange: false });
  assert.equal(edited.revision, kept.revision);
  assert.equal(edited.choice, 'draft');
  assert.deepEqual(edited.original, kept.original);
  assert.deepEqual(edited.base, kept.base);
  assert.equal(restoreOriginal(draft), draft);
  assert.equal(needsReview(undefined, 3), false);
});
