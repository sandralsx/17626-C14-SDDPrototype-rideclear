# Verification quickstart (current)

Requires Node ≥22 as declared. In this workspace the tests ran on
`C:\Software\nodejs\node.exe` v20.16.0 because the default `node` is v14.

```text
node --test
node scripts/build.mjs
node scripts/serve.mjs      # http://127.0.0.1:4173
```

Inherited V2 checks: load the elapsed ETA and late delivery fixtures; acknowledge
with Tab/Return; confirm focus stays on "Update acknowledged". See
[V2 quickstart](../002-truthful-updates/quickstart.md).

## A4-CR-1 walkthrough (AC-1..3)

1. Open two tabs on the same origin. Confirm the footer shows "Same-browser shared
   demo". In tab A open Demo controls and reset or load Normal.
2. Tab A: Dispatch view, select the fixture leg, enter the draft (do not save).
   Tab B: Dispatch view, same leg, enter the peer ETA/status with acceptance
   unchecked, Save.
3. Tab A: the warning and comparison appear. Read the four facts, then check the
   draft fields, revision and communication count.
4. Keep path: "Keep my draft" → Save. Adopt path (after a reset): "Use latest saved
   values" → Save. Reversibility: "Use latest saved values" → "Keep my draft"; the
   original fields reappear.
5. Race (F2): after A sees the comparison and chooses, B saves 17:50. A's Save is
   rejected; choose again, then Save.
6. Repeat F1/F5 keyboard-only (Tab, Shift+Tab, Enter, Space).

Fixtures F1–F5 and counting rules: [spec.md](spec.md) "A4 acceptance criteria".
Record actual results as engineering verification, separate from student evaluation.
