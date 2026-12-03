import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../frontend/store.js';
import { draftCandidate, reviewDraft, parseTime, timeInput } from '../frontend/domain.js';

const fixtures = [
  { id: 'F1', leg: 'outbound', draft: ['09:15', 'en-route', false], peer: ['09:18', 'en-route'], peerNotices: [], keptNotices: [] },
  { id: 'F2', leg: 'return', draft: ['17:25', 'en-route', true], peer: ['17:40', 'en-route'], peerNotices: ['delay'], keptNotices: ['delay', 'recovery'] },
  { id: 'F3', leg: 'return', draft: ['17:25', 'en-route', false], peer: ['', 'scheduled'], peerNotices: ['unavailable'], keptNotices: ['unavailable'] },
  { id: 'F4', leg: 'return', draft: ['17:20', 'scheduled', false], peer: ['17:15', 'en-route'], peerNotices: [], keptNotices: [] },
  { id: 'F5', leg: 'return', draft: ['', 'en-route', true], peer: ['17:20', 'en-route'], peerNotices: [], keptNotices: ['unavailable'] }
];
const kinds = state => state.notices.map(n => n.kind);
const tripOf = (state, leg) => state.trips.find(t => t.id === leg);
const formValues = ([eta, status, acceptedChange]) => ({ eta, status, acceptedChange });

function twoTabs() {
  const map = new Map();
  const storage = { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
  let tail = Promise.resolve();
  const locks = { request: (_name, action) => { const next = tail.then(action); tail = next.catch(() => {}); return next; } };
  return { a: createStore({ storage, locks }), b: createStore({ storage, locks }), latest: () => createStore({ storage, locks }).read() };
}
function save(store, leg, draft) {
  const { eta, status, acceptedChange } = draftCandidate(draft);
  return store.commit(draft.revision, { type: 'updateTrip', tripId: leg, eta: parseTime(eta), status, acceptedChange });
}
/** Tab A holds an unsaved draft from revision 0 while tab B saves the peer values. */
async function conflict(fixture) {
  const tabs = twoTabs();
  const draft = { revision: 0, values: formValues(fixture.draft) };
  await save(tabs.b, fixture.leg, { revision: 0, values: formValues([...fixture.peer, false]) });
  return { ...tabs, draft };
}
const review = (draft, choice, state, leg) => reviewDraft(draft, choice, tripOf(state, leg), state.revision);

for (const fixture of fixtures) {
  test(`${fixture.id} keeps and saves the reviewed draft without re-entry`, async () => {
    const { a, latest, draft } = await conflict(fixture);
    const before = latest();
    await assert.rejects(save(a, fixture.leg, draft), { code: 'STALE_REVISION' });
    const kept = review(draft, 'draft', before, fixture.leg);
    assert.deepEqual(latest(), before);
    await save(a, fixture.leg, kept);
    const trip = tripOf(latest(), fixture.leg); const previous = tripOf(before, fixture.leg);
    assert.deepEqual([timeInput(trip.eta), trip.status], fixture.draft.slice(0, 2));
    assert.deepEqual([trip.windowStart, trip.windowEnd], [previous.windowStart, previous.windowEnd]);
    assert.deepEqual(kinds(latest()), fixture.keptNotices);
  });

  test(`${fixture.id} previews reversibly and adopts the latest values as a no-op`, async () => {
    const { a, latest, draft } = await conflict(fixture);
    const before = latest(); const original = structuredClone(draft);
    const preview = review(draft, 'latest', before, fixture.leg);
    assert.deepEqual(draftCandidate(preview), formValues([...fixture.peer, false]));
    assert.deepEqual(draftCandidate(review(preview, 'draft', before, fixture.leg)), original.values);
    assert.deepEqual(draft, original);
    await save(a, fixture.leg, preview);
    assert.deepEqual(latest(), before);
    assert.deepEqual(kinds(latest()), fixture.peerNotices);
  });
}

test('F2 race: a further peer update blocks the reviewed draft until a fresh review', async () => {
  const { a, b, latest, draft } = await conflict(fixtures[1]);
  const kept = review(draft, 'draft', latest(), 'return');
  await save(b, 'return', { revision: 1, values: formValues(['17:50', 'en-route', false]) });
  await assert.rejects(save(a, 'return', kept), { code: 'STALE_REVISION' });
  assert.equal(tripOf(latest(), 'return').eta, parseTime('17:50'));
  assert.deepEqual(draftCandidate(kept), draft.values);
  await save(a, 'return', review(kept, 'draft', latest(), 'return'));
  assert.equal(tripOf(latest(), 'return').eta, parseTime('17:25'));
  assert.deepEqual(kinds(latest()), ['delay', 'delay', 'recovery']);
});

test('a further update during a preview keeps the candidate and the original draft', async () => {
  const { a, b, latest, draft } = await conflict(fixtures[1]);
  const preview = review(draft, 'latest', latest(), 'return');
  await save(b, 'return', { revision: 1, values: formValues(['17:50', 'en-route', false]) });
  await assert.rejects(save(a, 'return', preview), { code: 'STALE_REVISION' });
  assert.equal(draftCandidate(preview).eta, '17:40');
  assert.deepEqual(preview.values, draft.values);
  assert.equal(draftCandidate(review(preview, 'latest', latest(), 'return')).eta, '17:50');
});
