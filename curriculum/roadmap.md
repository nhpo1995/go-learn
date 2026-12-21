# Lộ trình học qua dự án

Mở [hồ sơ](../LEARNING_PROGRESS.md) trước khi chọn phiên bản. [V4 tương tác](../go-lab-roadmap-v4.html) có mockup và checklist. Bấm tên dự án bên dưới để đọc đề bài trong repo. Các stage đi theo sản phẩm. Tám phase cũ dùng để đối chiếu năng lực DevTree và giữ lịch sử.

| Stage | Đề bài | Chương dùng khi làm | Chương cần rà soát | Phase liên quan |
|---|---|---|---|---|
| 00 | [Hello CLI](../phases/projects/00-hello.md) | 1, 2, 4, 5, 9 | 1 | 01 |
| 01 | [Developer Utility CLI](../phases/projects/01-utility.md) | 2, 4, 5, 9, 10, 13 | 2, 4 | 01 |
| 02 | [Expense Tracker](../phases/projects/02-expense.md) | 3–6, 9, 15 | 3 | 01 |
| 03 | [Task Manager](../phases/projects/03-task.md) | 5–7, 9, 10, 13, 15 | 5, 6, 7 | 01, 03, 06 |
| 04 | [DevTree · Disk Analyzer](../phases/projects/04-devtree.md) | 3–9, 13, 15 | 8, 9 | 01–04, 06 |
| 05 | [API Monitor](../phases/projects/05-monitor.md) | 5, 12–15 | — | 05 |
| 06 | [Task Management API](../phases/projects/06-api.md) | 7, 9, 10, 12–15 | 13 | 05, 08 |
| 07 | [Live DevTree](../phases/projects/07-live.md) | 6, 12–15 | 12, 14 | 05, 06 |
| 08 | [Git Worktree Manager](../phases/projects/08-git.md) | 7, 9–15 | — | 03, 04, 06 |
| 09 | [Developer Workspace Manager](../phases/projects/09-workspace.md) | 7, 9, 12–15 | — | 07 |
| 10 | [Product Release](../phases/projects/10-release.md) | 10, 11, 15, 16 | 10, 11, 15, 16 | 08 |

## Cách học

1. Xem mockup và chọn một ca nghiệm thu. Đọc phần sách tương ứng, học cơ chế và thử mini lab trước khi tự code. Mỗi phiên 15–25 phút có thể chỉ đủ một ý.
2. Dùng lại bài đã làm. Stage 03 → 06 giữ domain Task. Stage 04 → 07 giữ cây và scanner. Stage 05 → 08 dùng lại cách giới hạn tác vụ. Stage 09 tích hợp 07 và 08, stage 10 đóng gói sản phẩm stage 09.
3. Khi tới cột rà soát, mở [từng đề mục và bài tập](../phases/projects/coverage.md). Tách mục sách chưa gặp thành lượt học riêng có ví dụ, biến thể tự thử và bằng chứng. Nội dung cần kiến thức sau ghi chờ và quay lại trước khi kết thúc stage 10.
4. Hai phần tự chọn là TUI client stage 06 và tạo worktree stage 08. Dùng repo thử có sẵn cho stage 09. Các lab chương 16 là bắt buộc trong chương trình, chạy riêng khỏi sản phẩm. Không tự đóng chương nếu thiếu môi trường.
5. Lưu lab trong `practice/` và mã sản phẩm trong `projects/`. Đánh giá theo [rubric](assessment-rubric.md). Chỉ cập nhật phase cũ khi đủ bằng chứng tương ứng trong [DevTree](../phases/devtree.md).
