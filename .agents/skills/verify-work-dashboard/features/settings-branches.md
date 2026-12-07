# Settings, Branches & Backup

Settings (`#settings`) lets a user configure default shift/procedure rates and monthly income goals, manage clinic branches (`CN1`–`CN5`), and export/restore full workspace backups in JSON.

## Sub-features

- `settings-rates` updates default rates or monthly income goal and saves via `Lưu cài đặt`.
- `settings-branches` lists default branches and supports adding/editing a branch via `Thêm chi nhánh` / `Lưu chi nhánh`.
- `settings-backup` triggers `Xuất Backup JSON` and supports `Khôi phục từ JSON`.

## How to get to it (user POV)

- Click the `Cài đặt` button in the sidebar or mobile bottom bar, or navigate directly to `http://127.0.0.1:4173/#settings`.

## Driving it with browser subagent

Preconditions:

- App is running in `💾 Local Preview Mode` at `http://127.0.0.1:4173/` with clean `localStorage`.
- Doctor check passes with zero console errors.

- **Navigate to Settings.** Click button `Cài đặt`. URL hash updates to `#settings` and heading `Đơn giá mặc định & Mục tiêu` appears.
- **Update monthly goal.** Fill the monthly income goal input (`placeholder="Ví dụ: 10000000"`) with `"25000000"` and click `Lưu cài đặt`.
- **Confirm persistence.** Reload `http://127.0.0.1:4173/#settings`. The monthly goal input retains `25000000` and `JSON.parse(localStorage.getItem('work-dashboard-local-v1')).settings.monthlyIncomeGoal === 25000000`.
- **Inspect branches.** Confirm default branches (`CN1`–`CN5`) render in the branch management list alongside `Thêm chi nhánh`.
- **Proof.** Capture a screenshot of the reloaded `#settings` screen showing the saved goal and `💾 Local Preview Mode`; save under `.verify-artifacts/<run-id>/settings.png`.

## Gotchas

- `Xuất Backup JSON` triggers a browser file download; verify the download event/file contents rather than only clicking the button.
- In Local Preview Mode, cloud calendar feed URL (`getCalendarFeedUrl`) is disabled because `VITE_SUPABASE_URL` is empty — that is expected, not a bug.
