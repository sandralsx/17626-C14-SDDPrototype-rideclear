/**
 * A4-CR-1 draft review (specs/003-draft-aware-concurrent-edit).
 * Pure tab-memory transitions for the dispatch editor draft. Nothing here reads or writes the store,
 * creates notices or asserts driver acceptance; saving still goes through store.commit's revision guard.
 */
import { timeInput } from './domain.js';

const saved = trip => ({ eta: timeInput(trip.eta), status: trip.status });
const copyValues = values => ({ eta: values.eta, status: values.status, acceptedChange: values.acceptedChange === true });
const keepOriginal = draft => draft.original ?? { revision: draft.revision, values: copyValues(draft.values), base: { ...draft.base } };

/** First edit: remember the saved values the draft started from, for changed-field labels. */
export function createDraft(trip, revision, values) {
  return { revision, values: copyValues(values), base: saved(trip), original: null, choice: null };
}
/** Typing replaces only the candidate values; review metadata survives. */
export function editDraft(draft, values) {
  return { ...draft, values: copyValues(values) };
}
/** The saved revision moved since the draft started or was last reviewed. */
export const needsReview = (draft, revision) => Boolean(draft) && draft.revision !== revision;

/** The four facts plus saved revision/as-of and which saved fields differ from the draft's base. */
export function comparison(draft, trip, revision) {
  const latest = saved(trip);
  return {
    draft: copyValues(draft.values),
    saved: { ...latest, updatedAt: trip.updatedAt, revision },
    changed: { eta: latest.eta !== draft.base.eta, status: latest.status !== draft.base.status },
    reviewedBefore: draft.original !== null
  };
}

/** Whole-form choice: continue with the draft, reviewed against the shown saved revision. */
export function keepDraft(draft, trip, revision) {
  return { revision, values: copyValues(draft.values), base: saved(trip), original: keepOriginal(draft), choice: 'draft' };
}
/** Whole-form choice: preview the latest saved values. Driver acceptance is never carried over. */
export function adoptLatest(draft, trip, revision) {
  return { revision, values: { ...saved(trip), acceptedChange: false }, base: saved(trip), original: keepOriginal(draft), choice: 'latest' };
}
/** Return the exact original draft and its revision, so the comparison is shown again. */
export function restoreOriginal(draft) {
  if (!draft.original) return draft;
  const { revision, values, base } = draft.original;
  return { revision, values: copyValues(values), base: { ...base }, original: null, choice: null };
}
