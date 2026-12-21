# 09 · Developer Workspace Manager

Kết hợp Git, cây sống và phiên terminal trong một workspace.

Chạy trên hệ điều hành đích đã chọn. Windows dùng ConPTY, Unix dùng PTY. Chỉ thử với thư mục sandbox.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Workspace và subprocess

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-9-v0) · Dự kiến 210 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 9 tr. 210–217, Ch. 13 tr. 319–324, Ch. 14 tr. 358–368.

[os/exec: CommandContext](https://pkg.go.dev/os/exec) · [io: Reader, Writer, Discard](https://pkg.go.dev/io) · [os/signal](https://pkg.go.dev/os/signal) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context)

**Kết quả**

```text
Developer Workspace Manager · 0.1
── Repos / Files
> demo    src/
main    README.md
e editor   t terminal
```

**Ca biên**

```text
Developer Workspace Manager · 0.1
── Editor
× executable missing
workspace active
```

### Mini lab

- Dùng process thử in stdout và stderr lớn đồng thời, thoát mã 7. Đọc cả hai luồng đến EOF.
- Truyền path có khoảng trắng qua đối số riêng. Hủy process đang đợi.

### Tự triển khai

- Chọn worktree để mở cây stage 07. Khi đổi root hủy tác vụ cũ và bỏ kết quả trễ.
- Mở editor cấu hình sẵn theo yêu cầu, truyền argv riêng. Thu exit code và giới hạn log hiển thị.

### Giao diện và đầu ra

- Repo, nhánh, cây và trạng thái process cùng chỉ về một root.

### Nghiệm thu

- Đổi A → B trong lúc quét A chỉ hiển thị B. Lỗi editor không đóng app.
- Process thử không kẹt pipe, ghi đúng mã 7 và phân biệt stderr. Hủy xong thu hồi process.

## V0.2 · Phiên terminal

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-9-v1) · Dự kiến 360 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 13 tr. 319–324, Ch. 14 tr. 358–368. Đọc tài liệu PTY đúng nền tảng trước khi triển khai.

[ConPTY](https://learn.microsoft.com/en-us/windows/console/creating-a-pseudoconsole-session) · [PTY-Unix](https://pkg.go.dev/github.com/creack/pty) · [Terminal-sequences](https://learn.microsoft.com/en-us/windows/console/console-virtual-terminal-sequences) · [io: Reader, Writer, Discard](https://pkg.go.dev/io)

**Kết quả**

```text
Developer Workspace Manager · 0.2
── Files / Terminal
src/    PS C:\demo>
README.md    echo ready
    ready
```

**Ca biên**

```text
Developer Workspace Manager · 0.2
── session ended
exit 0
focus: files
```

### Mini lab

- So sánh pipe và terminal tương tác bằng lệnh xem thư mục hiện tại. Thử thay đổi số cột.
- Thử đóng shell trước rồi đóng giao diện trước. Theo dõi handle và goroutine đọc.

### Tự triển khai

- Khởi tạo một shell tại root đã chọn. Dùng thành phần mô phỏng terminal phù hợp để hiển thị ký tự, cursor và màu.
- Truyền input chỉ khi terminal có focus. Đồng bộ resize, đóng phiên và thu hồi tài nguyên.

### Giao diện và đầu ra

- Phân biệt phím gửi shell với phím chuyển focus. Luôn có đường quay lại cây.

### Nghiệm thu

- Đường dẫn có dấu cách mở đúng cwd. Resize 100×30 → 60×20, shell nhận kích thước vùng terminal mới.
- Gõ q ở shell không thoát app. Exit trả focus về cây. Mở/đóng 5 lần không còn process phiên cũ.

## V1.0 · Tích hợp và phục hồi

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-9-v2) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 7 tr. 154–178, Ch. 12 tr. 299–317, Ch. 15 tr. 397–408.

[Bubble Tea: tutorial Commands](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/commands) · [Bubbles v2: key](https://pkg.go.dev/charm.land/bubbles/v2/key) · [Bubbles v2: viewport](https://pkg.go.dev/charm.land/bubbles/v2/viewport) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Kết quả**

```text
Developer Workspace Manager · 1.0
── Workspace · demo
Repos    Files    Terminal
> demo    src/    PS demo>
 tools    main.go    git status
```

**Ca biên**

```text
Developer Workspace Manager · 1.0
── Switch workspace?
 Close session in demo?
> Cancel    Close and switch
```

### Mini lab

- Phát message refresh và resize xen kẽ khi terminal có focus.
- Xóa worktree thử khỏi cấu hình trong lúc còn phiên mở.

### Tự triển khai

- Ghép ba vùng repo, cây và terminal. Khi đổi root yêu cầu đóng phiên hiện tại hoặc hủy chuyển.
- Khôi phục root hợp lệ gần nhất từ cấu hình. Khi thoát dừng watcher, tiến trình và worker theo thứ tự.

### Giao diện và đầu ra

- Tab chuyển vùng ngoài shell, có phím thoát focus riêng. Dưới 80 cột dùng một vùng mỗi lần.

### Nghiệm thu

- Cancel đổi root giữ nguyên shell và cây. Xác nhận mới chuyển, không đưa input sang shell cũ.
- Mất root vẫn chọn được repo khác. Kiểm tra 120×35 và 40×20, thoát lúc refresh không treo.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
