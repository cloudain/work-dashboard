# Finance & AH Tasks

Finance (`#finance`) shows annual/monthly income summaries across KFC, hospital salary, and AH tasks, and lets the user create, update, and delete AH tasks with persisted totals.

## Sub-features

- `finance-open` switches to `#finance` and renders the yearly overview (`Bảng tổng hợp thu nhập năm ...`) and monthly reconciliation section.
- `ah-task-create` adds a new AH task via `Thêm Task AH` / `Lưu Task AH`.
- `ah-task-persist` keeps the created AH task and updated total after reloading `#finance`.
- `finance-month-nav` switches months via `aria-label="Tháng trước"` / `aria-label="Tháng sau"` (rolling over across years) or `aria-label="Chọn tháng"` / `aria-label="Chọn năm"`.

## How to get to it (user POV)

- Click the `Tài chính` button in the sidebar or mobile bottom bar, or navigate directly to `http://127.0.0.1:4173/#finance`.

## Driving it with browser subagent

Preconditions:

- App is running in `💾 Local Preview Mode` at `http://127.0.0.1:4173/` with clean `localStorage`.
- Doctor check passes with zero console errors.

- **Navigate to Finance.** Click button `Tài chính`. URL hash updates to `#finance` and headings `Bảng tổng hợp thu nhập năm ...` and `Cơ cấu nguồn thu ...` appear.
- **Open AH Task form.** Click `Thêm Task AH`. Inputs with placeholders `Ví dụ: Systematic Review Viêm mũi dị ứng...`, `1500000`, and `Ghi chú thêm...` appear.
- **Create AH Task.** Fill title `"Verify AH Review"`, amount `"1500000"`, note `"Automated verify check"`, and click `Lưu Task AH`. The task `"Verify AH Review"` appears in the AH task list with formatted `1.500.000` VND amount.
- **Confirm persistence.** Reload `http://127.0.0.1:4173/#finance`. `"Verify AH Review"` (`1.500.000đ • Automated verify check`, status `Đang làm`) remains visible in `Tất cả (1)` (and if using Playwright/CDP, `JSON.parse(localStorage.getItem('work-dashboard-local-v1')).ahTasks` contains the matching record).
- **Proof.** Capture a screenshot of the reloaded `#finance` page showing `"Verify AH Review"` and `💾 Local Preview Mode`; save under `.verify-artifacts/<run-id>/finance-ah-tasks.png`.

## Gotchas

- AH revenue is counted on a **cash basis** (`Doanh thu AH được tính vào tháng thực nhận tiền`): a newly created task defaults to status `Đang làm` and does **not** add to `Tổng ngoài giờ` until its status is switched to `Đã nhận`.
- Monthly income breakdown defaults to the current year-month; verify the newly created AH task's date/month matches the active month when checking monthly totals.
- Recharts charts may log resize warnings if viewport width is `0`; always drive with a standard desktop viewport (`>= 1024x768`).
