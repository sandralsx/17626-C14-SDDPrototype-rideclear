import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../frontend/store.js';
import { parseTime, editorValues, startDraft, editDraft, chooseCandidate, draftReview, submission } from '../frontend/domain.js';

// A4-CR-1 / FR-020: draft-aware concurrent editing. Two store instances on one storage
// stand in for two same-origin tabs; the browser walkthrough covers the real UI.
function memoryStorage() {
  const map = new Map(); return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
}
function serialLocks() {
  let tail = Promise.resolve();
  return { request: (_n, action) => { const next = tail.then(action); tail = next.catch(() => {}); return next; } };
}
const FIXTURES = {
  F1: { leg: 'outbound', draft: { eta: '09:15', status: 'en-route', acceptedChange: false }, peer: { eta: '09:18', status: 'en-route' } },
  F2: { leg: 'return', draft: { eta: '17:25', status: 'en-route', acceptedChange: true }, peer: { eta: '17:40', status: 'en-route' } },
  F3: { leg: 'return', draft: { eta: '17:25', status: 'en-route', acceptedChange: false }, peer: { eta: '', status: 'scheduled' } },
  F4: { leg: 'return', draft: { eta: '17:20', status: 'scheduled', acceptedChange: false }, peer: { eta: '17:15', status: 'en-route' } },
  F5: { leg: 'return', draft: { eta: '', status: 'en-route', acceptedChange: true }, peer: { eta: '17:20', status: 'en-route' } }
};
const trip = (s, leg) => s.trips.find(t => t.id === leg);
const save = (store, sub, leg) => store.commit(sub.revision, { type: 'updateTrip', tripId: leg, eta: parseTime(sub.values.eta), status: sub.values.status, acceptedChange: sub.values.acceptedChange });

async function setup(name) {
  const f = FIXTURES[name]; const storage = memoryStorage(); const locks = serialLocks();
  const a = createStore({ storage, locks }); const b = createStore({ storage, locks });
  const fresh = () => createStore({ storage, locks }).read();
  const start = a.read();
  const draft = startDraft(f.draft, start.revision, editorValues(trip(start, f.leg)));
  await b.commit(start.revision, { type: 'updateTrip', tripId: f.leg, eta: parseTime(f.peer.eta), status: f.peer.status, acceptedChange: false });
  return { f, a, b, fresh, draft, afterPeer: fresh() };
}

test('FR-020 review exposes draft and latest saved facts without writing (AC-1, F1-F5)', async () => {
  for (const name of Object.keys(FIXTURES)) {
    const { f, fresh, draft, afterPeer } = await setup(name);
    const r = draftReview(draft, trip(afterPeer, f.leg), afterPeer.revision);
    assert.equal(r.stale, true, name);
    assert.equal(r.savedFrom, 0); assert.equal(r.latestRevision, 1);
    assert.equal(r.draft.eta, parseTime(f.draft.eta), name);
    assert.equal(r.draft.status, f.draft.status);
    assert.equal(r.draft.acceptedChange, f.draft.acceptedChange);
    assert.equal(r.latest.eta, parseTime(f.peer.eta), name);
    assert.equal(r.latest.status, f.peer.status);
    assert.equal(r.legChanged, true);
    assert.equal(r.choice, null); assert.equal(r.choiceCurrent, false);
    assert.deepEqual(r.formValues, f.draft, `${name}: the form still shows the draft`);
    assert.deepEqual(fresh(), afterPeer, `${name}: inspection wrote nothing`);
  }
});

test('FR-020 unavailable ETA stays null on both sides, never zero', async () => {
  const f3 = await setup('F3'); const f5 = await setup('F5');
  assert.equal(draftReview(f3.draft, trip(f3.afterPeer, 'return'), 1).latest.eta, null);
  assert.equal(draftReview(f5.draft, trip(f5.afterPeer, 'return'), 1).draft.eta, null);
});

test('FR-020 a stale draft cannot be submitted before an explicit choice', async () => {
  const { draft } = await setup('F1');
  assert.equal(submission(draft, 1), null);
  assert.deepEqual(submission(draft, 0), { values: FIXTURES.F1.draft, revision: 0 }, 'not stale: normal save');
});

test('FR-020 preview latest and return to the exact draft without re-entry (AC-3)', async () => {
  for (const name of Object.keys(FIXTURES)) {
    const { f, fresh, draft, afterPeer } = await setup(name); const t = trip(afterPeer, f.leg);
    const latest = chooseCandidate(draft, 'latest', t, afterPeer.revision);
    assert.deepEqual(draftReview(latest, t, 1).formValues, { eta: f.peer.eta, status: f.peer.status, acceptedChange: false }, `${name}: acceptance not invented`);
    assert.deepEqual(latest.original, f.draft, `${name}: original untouched by preview`);
    const back = chooseCandidate(latest, 'keep', t, afterPeer.revision);
    assert.deepEqual(draftReview(back, t, 1).formValues, f.draft, `${name}: draft recovered exactly`);
    assert.deepEqual(fresh(), afterPeer, `${name}: no write or notice before final decision`);
  }
});

test('FR-020 edits during a latest preview never overwrite the original draft', async () => {
  const { draft, afterPeer } = await setup('F2'); const t = trip(afterPeer, 'return');
  const latest = chooseCandidate(draft, 'latest', t, 1);
  const edited = editDraft(latest, { eta: '17:40', status: 'en-route', acceptedChange: true });
  assert.equal(edited.candidate.acceptedChange, true, 'explicit operator action');
  assert.deepEqual(edited.original, FIXTURES.F2.draft);
  const kept = editDraft(chooseCandidate(edited, 'keep', t, 1), { eta: '17:26', status: 'en-route', acceptedChange: true });
  assert.equal(kept.original.eta, '17:26');
});

test('FR-020 keep draft saves the reviewed draft with existing notice rules (AC-2, F1-F5)', async () => {
  const expected = {
    F1: { eta: 555, status: 'en-route', kinds: [] },
    F2: { eta: 1045, status: 'en-route', kinds: ['delay', 'recovery'] },
    F3: { eta: 1045, status: 'en-route', kinds: ['unavailable'] },
    F4: { eta: 1040, status: 'scheduled', kinds: [] },
    F5: { eta: null, status: 'en-route', kinds: ['unavailable'] }
  };
  for (const name of Object.keys(FIXTURES)) {
    const { f, a, fresh, draft, afterPeer } = await setup(name); const t = trip(afterPeer, f.leg);
    const sub = submission(chooseCandidate(draft, 'keep', t, afterPeer.revision), afterPeer.revision);
    assert.deepEqual(sub.values, f.draft); assert.equal(sub.revision, 1);
    await save(a, sub, f.leg);
    const peerView = fresh(); const saved = trip(peerView, f.leg);
    assert.equal(peerView.revision, 2, name);
    assert.equal(saved.eta, expected[name].eta, name); assert.equal(saved.status, expected[name].status, name);
    assert.deepEqual(peerView.notices.map(n => n.kind), expected[name].kinds, name);
    assert.deepEqual([saved.windowStart, saved.windowEnd], [t.windowStart, t.windowEnd], `${name}: window immutable`);
  }
});

test('FR-020 adopting latest values equal to the record is a no-op (AC-3, F1-F5)', async () => {
  for (const name of Object.keys(FIXTURES)) {
    const { f, a, fresh, draft, afterPeer } = await setup(name); const t = trip(afterPeer, f.leg);
    const sub = submission(chooseCandidate(draft, 'latest', t, 1), 1);
    const result = await save(a, sub, f.leg);
    assert.equal(result.revision, 1, `${name}: no revision bump`);
    assert.deepEqual(fresh(), afterPeer, `${name}: no new notice or as-of time`);
    assert.equal(trip(result, f.leg).eta, parseTime(f.peer.eta)); assert.equal(trip(result, f.leg).status, f.peer.status);
  }
});

test('FR-020 race: a further peer update invalidates the reviewed choice (AC-2 race, F2)', async () => {
  const { a, b, fresh, draft, afterPeer } = await setup('F2');
  const chosen = chooseCandidate(draft, 'keep', trip(afterPeer, 'return'), afterPeer.revision);
  await b.commit(1, { type: 'updateTrip', tripId: 'return', eta: parseTime('17:50'), status: 'en-route', acceptedChange: false });
  const beforeAttempt = fresh();
  const r = draftReview(chosen, trip(beforeAttempt, 'return'), beforeAttempt.revision);
  assert.equal(r.choiceCurrent, false, 'old choice no longer current');
  assert.equal(r.latest.eta, parseTime('17:50'));
  const old = submission(chosen, beforeAttempt.revision);
  assert.equal(old.revision, 1, 'obsolete choice still names its reviewed revision');
  await assert.rejects(save(a, old, 'return'), err => err.code === 'STALE_REVISION');
  assert.deepEqual(fresh(), beforeAttempt, 'no write using an unreviewed revision; no notice');
  assert.deepEqual(chosen.original, FIXTURES.F2.draft, 'draft not lost');
  const again = chooseCandidate(chosen, 'keep', trip(beforeAttempt, 'return'), beforeAttempt.revision);
  await save(a, submission(again, beforeAttempt.revision), 'return');
  const final = fresh();
  assert.equal(final.revision, 3); assert.equal(trip(final, 'return').eta, parseTime('17:25'));
  assert.deepEqual(final.notices.map(n => n.kind), ['delay', 'delay', 'recovery'], 'one notice per material save, none duplicated');
});

test('FR-020 a peer change to the other leg is identified as not changing this leg', async () => {
  const storage = memoryStorage(); const locks = serialLocks();
  const a = createStore({ storage, locks }); const start = a.read();
  const draft = startDraft({ eta: '17:25', status: 'en-route', acceptedChange: false }, 0, editorValues(trip(start, 'return')));
  await createStore({ storage, locks }).commit(0, { type: 'updateTrip', tripId: 'outbound', eta: 560, status: 'en-route' });
  const now = createStore({ storage, locks }).read();
  const r = draftReview(draft, trip(now, 'return'), now.revision);
  assert.equal(r.stale, true); assert.equal(r.legChanged, false);
  assert.equal(submission(draft, now.revision), null, 'an explicit choice is still required');
});
