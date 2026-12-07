# Exports (Manager PNG & ICS)

Exports let a user generate a Green/Red visual schedule image (`Xuất ảnh Lịch Xanh/Đỏ gửi quản lý`) to send to a manager and download an RFC 5545 `.ics` file (`Tải toàn bộ lịch KFC (.ics)`) for confirmed KFC shifts.

## Sub-features

- `export-manager-modal` opens `ManagerExportModal` from `#schedule` (`Xuất ảnh gửi sếp` / `Xuất ảnh`) and renders the preview canvas/table.
- `export-manager-png` downloads a `.png` file via `Tải PNG`.
- `export-ics` downloads a valid `.ics` file via `Tải toàn bộ lịch KFC (.ics)` in `#settings`.

## How to get to it (user POV)

- **Manager PNG:** In `#schedule`, click `Xuất ảnh gửi sếp` (desktop) or `Xuất ảnh` (mobile) to open `Xuất ảnh Lịch Xanh/Đỏ gửi quản lý`, then click `Tải PNG`.
- **ICS file:** In `#settings`, click `Tải toàn bộ lịch KFC (.ics)`.

## Driving it with browser subagent

Preconditions:

- App is running in `💾 Local Preview Mode` at `http://127.0.0.1:4173/` with at least one `KFC` shift assigned to a branch (create one via [`schedule-grid.md`](./schedule-grid.md)).

- **Open Manager Export modal.** On `#schedule`, click `Xuất ảnh gửi sếp` (or `Xuất ảnh`). Dialog with heading `Xuất ảnh Lịch Xanh/Đỏ gửi quản lý` and button `Tải PNG` appears.
- **Verify modal render & close.** Confirm the preview table shows the month's schedule without overlap or missing labels, then click `Tải PNG` (or close with `aria-label="Đóng"`).
- **Download ICS.** Switch to `Cài đặt` (`#settings`) and click `Tải toàn bộ lịch KFC (.ics)`. Verify a `.ics` file downloads containing `BEGIN:VCALENDAR` and `BEGIN:VEVENT` for the saved KFC shift.
- **Proof.** Capture a screenshot of the open `Xuất ảnh Lịch Xanh/Đỏ gửi quản lý` modal and record the downloaded `.ics` filename/size under `.verify-artifacts/<run-id>/`.

## Gotchas

- If zero `KFC` shifts with a branch code exist, the exported `.ics` file contains `BEGIN:VCALENDAR` with zero `VEVENT` blocks — always create at least one KFC shift first.
- `Xuất ảnh` renders client-side canvas/SVG; verify no broken fonts or clipped Vietnamese diacritics in the preview screenshot.
