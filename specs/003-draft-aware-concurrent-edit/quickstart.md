# Quickstart: checking draft-aware editing

## Run

```text
node --test
node scripts/build.mjs
node scripts/serve.mjs      # then open http://127.0.0.1:4173 in two tabs of one Chrome profile
```

Confirm the footer says **Same-browser shared demo** in both tabs. Use a 1280×900 window when available and record the real size.

## One fixture (repeat for F1–F5 from spec.md)

1. In both tabs open **Demo controls & sample scenarios → Reset normal trips**, then **Dispatch view** and the fixture's leg.
2. Note the revision in the footer and the communication record count.
3. Tab A: type the draft ETA/status/acceptance. Do not save.
4. Tab B: type the peer ETA/status, leave acceptance unchecked, **Save pickup update**.
5. Tab A: the comparison appears. Read the four facts. Check nothing was saved and no notice was added (footer revision and record count only moved by B's save).
6. **Keep path**: **Keep my draft** → **Save pickup update**. Read the saved values in tab B.
7. **Adopt path** (fresh reset): **Use latest saved values** → **Restore my original draft** (original values return) → **Use latest saved values** → **Save pickup update**. If the candidate equals the saved record, expect the "nothing new was saved" message and no revision change.

## Race check (F2)

After step 5, in tab A choose **Keep my draft**. In tab B save ETA 17:50. In tab A press **Save pickup update**: expect rejection or the comparison to reappear with 17:50, the draft still 17:25 / On the way / accepted, and no new notice. Choose again, then save.

## Keyboard only (F1, F5)

Repeat steps 5–7 using Tab, Shift+Tab, Enter and Space only. Focus must stay on a visible named control after every choice.
