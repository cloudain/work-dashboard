# Work Dashboard verification map

This directory is the maintained source for verifying user-facing behavior of **Work Dashboard** (`KFC & AH Tracker`). Read this index before driving the app, then follow the matching feature file.

## Baseline preconditions

- Start the isolated Vite server in Local Preview Mode at `http://127.0.0.1:4173/` per [`SKILL.md`](../SKILL.md).
- Confirm the Doctor check passes (`💾 Local Preview Mode` visible, zero console errors).
- Use a fresh origin port (`4173`, `4174`, ...) or delete test items via UI when running through the Antigravity `browser` subagent; use `localStorage.removeItem('work-dashboard-local-v1')` + reload when running Playwright/CDP.
- Never drive a user's active `localhost:5173` session or a Cloud Mode (`☁️ Đồng bộ Supabase`) instance unless explicitly authorized.

## Driving conventions

- Prefer accessible button names, labels, placeholders, and `data-grid-*` attributes over fragile layout classes.
- Confirm every mutation by reloading the page (`page.reload()`) and verifying the saved record re-renders in the UI (and optionally inspect `localStorage.getItem('work-dashboard-local-v1')` when using Playwright/CDP).
- Keep proof artifacts under `.verify-artifacts/<run-id>/` and never delete them during cleanup.

## Proof and skip reporting

- UI proof includes at least one screenshot showing the app identity (`Work Dashboard`), `💾 Local Preview Mode`, and the resulting user-visible state after reload.
- Mutation proof pairs visible UI confirmation with a read-only check of stored `work-dashboard-local-v1` JSON.
- Explicitly report Cloud Mode (`AuthGate`, Supabase sync, Edge Function `.ics` feed) as unverified when only Local Preview Mode was exercised.

## Features

- [Schedule Grid & Shift Editing](./schedule-grid.md) covers `#schedule` shift creation/editing, procedure counts, undo toast, and reload persistence.
- [Finance & AH Tasks](./finance-ah-tasks.md) covers `#finance` monthly income summary and adding/editing/deleting AH tasks.
- [Settings, Branches & Backup](./settings-branches.md) covers `#settings` default rates, income goal, branch management, and JSON backup/restore.
- [Exports (Manager PNG & ICS)](./exports.md) covers exporting the Green/Red manager schedule image and RFC 5545 `.ics` file.
