# Quickstart: Validate Draft-Aware Concurrent Editing

This guide applies once the feature is implemented.

## Automated checks

Requires Node.js 22 or later. There is nothing to install.

```sh
npm test
npm run build
```

Expected: every existing and new test passes, and the build reports five assets.

## Two-tab check

1. Run `npm run dev` and open `http://127.0.0.1:4173` in two tabs of one Chrome profile.
2. Set the window to 1280×900 and confirm that the footer says "Same-browser shared demo".
3. In one tab, open **Demo controls & sample scenarios** and select **Reset normal trips**.
4. Select **Dispatch view** in both tabs.

For a quick check, use F2:

1. In tab A, select Return. Enter 17:25, "On the way" and tick acceptance. Do not save.
2. In tab B, select Return. Enter 17:40 and "On the way", then save.
3. In tab A, the comparison shows 5:25 PM and 5:40 PM without another click.
4. Select **Use latest saved values**, then **Keep my draft**. The form returns to 17:25 with acceptance ticked.
5. In tab B, save 17:50. In tab A, select **Save pickup update**. The save is rejected and the draft is kept.
6. Select **Keep my draft** and save again. Tab B shows 5:25 PM, and the notices are delay, delay and recovery.

## Full acceptance run

Follow the [Verification Protocol](spec.md#verification-protocol) for F1–F5, the race check and the keyboard-only runs. Check labels, focus and messages against the [UI contract](contracts/dispatch-editor-ui.md).

Also check once:

- The rider view and the other forms behave as before.
- The comparison is readable in a narrow window.
