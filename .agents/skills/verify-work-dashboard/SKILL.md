---
name: verify-work-dashboard
description: "Drive the live Work Dashboard web app (React + Vite SPA for KFC schedule, AH tasks, finance, and exports) in Local Preview Mode to verify UI behavior, localStorage persistence, and capture proof artifacts. Use after UI/domain changes in work-dashboard or before claiming a feature works."
---

# Verify Work Dashboard

Project-local verification skill for **Work Dashboard** (`KFC & AH Tracker`), a React 19 + Vite 6 + Tailwind v4 SPA.

## Surface & Isolation

- **Primary surface:** Browser web UI (`#schedule`, `#finance`, `#settings`) with desktop sidebar and mobile bottom navigation.
- **Secondary surface:** Downloaded exports (`.ics` calendar file, `.json` backup, `.png` manager schedule image).
- **Isolation:** Launch Vite on a dedicated verification port (`4173`, `--strictPort`) with empty Supabase env vars so the app runs in **Local Preview Mode** (`LocalRepository` backed by `localStorage['work-dashboard-local-v1']`). Because `http://127.0.0.1:4173` is a distinct origin from default dev (`localhost:5173`), browser `localStorage` is isolated from normal development and zero requests are sent to Supabase Cloud.
- **Stand-in note:** Local Preview Mode verifies all UI, domain calculations, `localStorage` persistence, and client-side exports without touching production Supabase data. Cloud-only flows (`AuthGate` login, `SupabaseRepository` RLS/network writes, `calendar-ics` Edge Function feed) are **not** covered by Local Preview Mode and must be reported as unverified when only Local Preview Mode was run.

## Launch

Start an isolated Vite dev server in **Local Preview Mode** (note the single-space values `" "` — `src/lib/supabase.ts` trims them to `""`, which works identically on macOS/Linux and Windows PowerShell where `""` unsets the variable and lets `.env` leak through):

- **macOS / Linux:**
  ```sh
  VITE_SUPABASE_URL=" " VITE_SUPABASE_ANON_KEY=" " npx vite --host 127.0.0.1 --port 4173 --strictPort
  ```
- **Windows PowerShell:**
  ```powershell
  $env:VITE_SUPABASE_URL = " "; $env:VITE_SUPABASE_ANON_KEY = " "; npx.cmd vite --host 127.0.0.1 --port 4173 --strictPort
  ```

Run this as a background daemon task (e.g., `run_command` with `IsDaemon: true`) and keep its task ID / PID for cleanup.

**Ready signal:** Vite prints `Local: http://127.0.0.1:4173/` and navigating to `http://127.0.0.1:4173/` renders the `Work Dashboard` sidebar showing **`💾 Local Preview Mode`** (not the Supabase `AuthGate` login form and not the loading spinner).

## Doctor

Before driving any feature, perform this read-only check in the browser on `http://127.0.0.1:4173/`:

1. Page title / brand reads `Work Dashboard` (`KFC & AH Tracker`).
2. Sidebar mode badge shows `💾 Local Preview Mode` (if `AuthGate` appears, stop — `.env` leaked Supabase credentials; re-launch with the `" "` env override above).
3. Zero uncaught console errors or page errors on initial load.
4. Default workspace initializes cleanly (`0 ca`, default branches `CN1`–`CN5` visible in `#settings`).

To reset to a clean empty-data baseline between runs:
- **In Antigravity `browser` subagent** (sandbox blocks direct JS `evaluate`/`localStorage` calls): start Vite on a fresh port (`4174`, `4175`, ...) for a brand-new browser origin, or delete created test items via the UI.
- **In Playwright / CDP harnesses** (where console evaluation is available): run `localStorage.removeItem('work-dashboard-local-v1'); location.reload();`.

## Drive

Drive the live app through the **browser subagent** (or Playwright/CDP if available) against `http://127.0.0.1:4173/`:

- Prefer accessible names, button text, placeholders, and `data-*` attributes over CSS classes or coordinates:
  - Navigation tabs: buttons `Lịch` (`#schedule`), `Tài chính` (`#finance`), `Cài đặt` (`#settings`).
  - Schedule grid cells: `[data-grid-date="YYYY-MM-DD"][data-grid-shift="1|2|3"]`, week cards `[data-grid-week]`.
  - Modals close button: `aria-label="Đóng"`.
  - Month/year navigation: `aria-label="Tháng trước"`, `aria-label="Tháng sau"`, `aria-label="Chọn tháng"`, `aria-label="Chọn năm"`.
- Read [`features/README.md`](./features/README.md) first, then follow the matching feature file in `features/` step by step.

## Evidence

Store proof artifacts in a run-specific folder under `.verify-artifacts/<run-id>/` (gitignored in repo root) or copy screenshots from the browser subagent's artifact path there so proof survives teardown.

Proof standards:
- Exercise the real user path (click buttons, fill inputs, reload page) — never mutate `localStorage` directly to fake a UI action.
- Capture both **action** and **resulting persisted state** after a full `page.reload()` (screenshot showing `Work Dashboard`, `💾 Local Preview Mode`, and the re-rendered record; when running via Playwright/CDP, optionally pair with a read-only check of `localStorage.getItem('work-dashboard-local-v1')`).
- Record the feature ID, entry point used, mode (`Local Preview Mode`), and any unverified cloud paths in the verification report.

## UI Quality Gate (Impeccable Detector)

After UI changes, run the deterministic 62-rule Impeccable DOM detector against the live Local Preview Mode server (checks WCAG AA contrast, rendered font size, nested cards, heading hierarchy, etc., with zero LLM cost):

- **macOS / Linux:**
  ```sh
  for tab in schedule finance settings; do
    npx --yes impeccable detect --no-advisory "http://127.0.0.1:4173/#$tab"
  done
  ```
- **Windows PowerShell:**
  ```powershell
  foreach ($tab in @('schedule', 'finance', 'settings')) {
    npx.cmd --yes impeccable detect --no-advisory "http://127.0.0.1:4173/#$tab"
  }
  ```

Target **0 anti-patterns** across `#schedule`, `#finance`, and `#settings`.

## Cleanup

1. Terminate **only** the background Vite daemon task / PID started by this verification run (e.g., `manage_task(Action="kill", TaskId=...)`). Never kill processes globally by name (`pkill node` / `killall vite`).
2. Do **not** delete `.verify-artifacts/<run-id>/` during cleanup — confirm after teardown that proof files still exist on disk.
