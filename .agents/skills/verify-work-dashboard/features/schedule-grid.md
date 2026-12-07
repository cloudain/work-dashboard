# Schedule Grid & Shift Editing

Schedule Grid (`#schedule`) lets a user inspect weekly/monthly shifts, assign a shift status (`KFC` with branch, `BV`, `Tự học`, `Nghỉ`), adjust procedure counts/notes, undo batch edits, and retain changes across reloads.

## Sub-features

- `schedule-load` renders the current month grid with `Hôm nay`, month navigation (`Tháng trước` / `Tháng sau`), and shift cells.
- `schedule-edit-slot` opens `ShiftEditorModal` on a shift cell and saves a `KFC` shift with branch and note.
- `schedule-persist` retains saved shift slots after a full page reload.
- `schedule-month-nav` switches months cleanly via `Tháng trước`, `Tháng sau`, and `Hôm nay`.

## How to get to it (user POV)

- Open `http://127.0.0.1:4173/` (defaults to `#schedule`) or click the `Lịch` tab in the sidebar / bottom bar.
- Click a shift slot cell (`[data-grid-date][data-grid-shift]`) to open the shift editor modal.

## Driving it with browser subagent

Preconditions:

- App is running in `💾 Local Preview Mode` at `http://127.0.0.1:4173/#schedule` with clean `localStorage`.
- Doctor check passes with zero console errors.

- **Inspect grid.** Confirm `[data-grid-date][data-grid-shift]` cells and month controls (`Tháng trước`, `Hôm nay`, `Tháng sau`) are visible.
- **Open shift editor.** Click a shift slot cell (for example the first `[data-grid-shift="1"]` cell in the visible month). A modal opens with heading `<date> — Ca 1` and close button `aria-label="Đóng"`.
- **Assign KFC shift & note.** Select status `KFC` (branch `CN1` or `CN2`), fill the note input (`placeholder="Ví dụ: Đổi ca với BS..., trực cọc..."`) with `"Verify shift test"`, and click the primary save button (`Lưu`). The modal closes and the cell displays the assigned branch badge.
- **Confirm persistence.** Reload `http://127.0.0.1:4173/#schedule`. The edited cell still shows the branch badge and `JSON.parse(localStorage.getItem('work-dashboard-local-v1')).slots` contains an entry with `note === "Verify shift test"`.
- **Proof.** Capture a screenshot of the reloaded `#schedule` view showing `Work Dashboard`, `💾 Local Preview Mode`, and the persisted shift cell; save under `.verify-artifacts/<run-id>/schedule-grid.png`.

## Gotchas

- On narrow mobile viewports (`< 640px`), the schedule switches to mobile day/week layout (`localStorage` key `MOBILE_LAYOUT_STORAGE_KEY`); test desktop width (`>= 1024px`) for the standard grid unless specifically verifying mobile touch layout.
- Shift cells have drag/paint interactions; a simple click opens the editor only when `Chế độ xoá nhanh` and paint mode are off.
- Saving a shift without selecting a branch when status is `KFC` will not export to `.ics` — verify a branch code (`CN1`–`CN5`) is shown on the cell.
