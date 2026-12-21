# 03 · Task Manager

Tạo CLI lưu JSON rồi tiến hóa thành TUI thực sự: keyboard, state, form.

Không auth, database, deadline bắt buộc hoặc clean architecture nặng. JSON hỏng phải bảo toàn.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · CLI command + domain

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-3-v0) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 6 tr. 119–131: pointer, mutation, nil; Ch. 7 tr. 143–152: type và receiver; Ch. 9 tr. 203–217: error, wrapping, Is/As; Ch. 10 tr. 223–240: package, visibility, internal.

[flag: FlagSet](https://pkg.go.dev/flag) · [os: ReadFile, WriteFile, Rename, CreateTemp](https://pkg.go.dev/os) · [errors: Is, As](https://pkg.go.dev/errors)

**Command loop**

```text
task shell
── SESSION
$ add Learn Go
Created #1
$ list
1    [ ] Learn Go
$ done 1
Completed #1
```

### Mini lab

- So sánh value/pointer receiver làm thay đổi task; dùng một method kiểm tra title.
- Thử FlagSet hoặc os.Args để parse add/list; test thiếu tham số.

### Tự triển khai

- Task gồm ID, title, done; add/list/done/delete; trước khi có persistence dùng interactive command loop hoặc test logic trong một process (không giả vờ lệnh riêng giữ dữ liệu).
- Tách command parsing khỏi logic; package/domain chỉ khi có lợi; báo lỗi ID/title/command sai.

### Giao diện và đầu ra

- CLI thuần, một dòng kết quả hoặc lỗi. Cobra hoãn; flag đủ.

### Nghiệm thu

- Add rồi list trong cùng process có task; done đúng ID; xóa ID sai không đổi state.
- Giải thích pointer receiver; không lãng quên lỗi.

## V0.2 · Lưu JSON

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-3-v1) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 13 tr. 319–324: I/O; 327–331: struct tags và JSON; Ch. 5 tr. 109–113: defer; Ch. 15 tr. 371–380: tests, temp fixture. Ch. 7 tr. 154–178, Ch. 15 tr. 397–402.

[os: ReadFile, WriteFile, Rename, CreateTemp](https://pkg.go.dev/os) · [encoding/json: Marshal, Unmarshal, Decoder](https://pkg.go.dev/encoding/json) · [errors: Is, As](https://pkg.go.dev/errors) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Sau restart**

```text
task
── Terminal
$ task add "Read docs"
Created #2
$ task list
1    [x] Learn Go
2    [ ] Read docs
```

**Lỗi dữ liệu**

```text
task
── Terminal
$ task list
× Invalid tasks.json
File unchanged. Exit status 1.
```

### Mini lab

- Marshal/unmarshal slice vào file tạm; thử JSON sai, file không tồn tại, quyền ghi lỗi.
- Dùng testing.TempDir tạo fixture; thử xử lý lỗi rename phù hợp Windows/Linux.
- So sánh nil interface và interface chứa con trỏ nil. Thử storage giả trả lỗi ghi.

### Tự triển khai

- Persist tasks và nextID; load ở mỗi lần chạy; missing file là danh sách trống, corrupted là lỗi; không ghi đè file hỏng.
- Ghi file tạm cùng thư mục và thay thế khi phù hợp OS; chỉ báo saved khi thành công; không hỗ trợ nhiều process ghi đồng thời.
- Tách nơi sử dụng storage bằng interface nhỏ. Kiểm tra ID trùng, nextID phải lớn hơn mọi ID hiện có.

### Giao diện và đầu ra

- CLI lệnh riêng: task add, task list, task done; dùng stderr/exit code lỗi; path lưu có thể cấu hình.

### Nghiệm thu

- Add và restart thấy dữ liệu; ID không tái sử dụng; JSON sai không bị ghi đè.
- Lỗi ghi hiển thị và không báo thành công; temp files được dọn.
- JSON đúng cú pháp nhưng ID trùng hoặc nextID sai phải báo lỗi và giữ nguyên byte cũ. Stub lỗi không làm thay đổi task.

## V0.3 · Event loop & list

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-3-v2) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 7 tr. 157–171: implicit interface, nil, type assertion/switch; Ch. 5 tr. 100–108: function values; ôn Ch. 10 tr. 240–251. Bubble Tea không nằm trong sách.

[Bubble Tea: tutorial cơ bản](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/basics) · [Bubble Tea: phân biệt v1 và v2](https://github.com/charmbracelet/bubbletea/blob/main/UPGRADE_GUIDE_V2.md) · [Bubble Tea: danh mục ví dụ](https://github.com/charmbracelet/bubbletea/tree/main/examples) · [Bubbles v2: list](https://pkg.go.dev/charm.land/bubbles/v2/list) · [Bubbles v2: key](https://pkg.go.dev/charm.land/bubbles/v2/key) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss)

**TUI đầu tiên**

```text
TASK LAB • v0.3
── TASKS
✓    Learn Go
>❯ ○    Read docs
○    Review Spring
── STATUS
Done    1/3
33%
↑↓ move · space toggle · q quit
```

### Mini lab

- Đọc tutorial basics; viết demo counter: ↑ tăng, ↓ giảm, q thoát. Nói rõ model, message, Update và View.
- Làm list 3 item: focus, cursor, chọn, đổi chiều; thử data rỗng. Dùng v2 nhất quán.

### Tự triển khai

- TUI mở list từ JSON; ↑↓/j/k di chuyển; Space toggle; q thoát; lưu thay đổi thành công mới cập nhật trạng thái hoặc rollback khi lỗi.
- Model giữ tasks, cursor/filter, status; Update xử lý message, View render. Tách logic task tái sử dụng CLI.

### Giao diện và đầu ra

- Bubble Tea v2: tea.Model, Init, Update(tea.Msg), View() tea.View, tea.KeyPressMsg, tea.Quit. Bubbles list: item/delegate, selected item, update; key binding. Lip Gloss header/selected row.
- Màn hình list 1 panel; hàng đang chọn có dấu ❯ và màu, số task xong ở cuối.

### Nghiệm thu

- Cursor không vượt biên; list rỗng không panic; Space chỉ đổi đúng item.
- Restart giữ trạng thái; q thoát; lỗi ghi hiển thị.

## V1.0 · Form, filter & delete

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-3-v3) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 7 tr. 145–150, 157–170; Ch. 9 tr. 210–217; Ch. 15 tr. 380–382. GUI bổ sung từ tài liệu chính thức.

[Bubbles v2: textinput](https://pkg.go.dev/charm.land/bubbles/v2/textinput) · [Bubbles v2: list](https://pkg.go.dev/charm.land/bubbles/v2/list) · [Bubbles v2: key](https://pkg.go.dev/charm.land/bubbles/v2/key) · [Bubbles v2: help](https://pkg.go.dev/charm.land/bubbles/v2/help) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss) · [Bubble Tea: danh mục ví dụ](https://github.com/charmbracelet/bubbletea/tree/main/examples) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Danh sách**

```text
TASK LAB • v1.0
── ALL  /  TODO  /  DONE
✓    Learn Go
>❯ ○    Build a TUI
○    Review Spring
── DETAIL
Title    Build a TUI
Status    TODO
Completion    1 / 3
33%
a add · space toggle · f filter · x delete · q quit
```

**Thêm task**

```text
TASK LAB • ADD
── NEW TASK
Title
> Read Bubble Tea docs▌
Enter Save    Esc Cancel
Focus: title
```

**Xóa**

```text
TASK LAB • CONFIRM
── DELETE TASK
Delete Build a TUI?
>Cancel    Delete
←→ choose · Enter confirm · Esc cancel
```

### Mini lab

- Demo textinput Focus/Blur, Update, View; Enter commit, Esc cancel; tạo mini state machine list/form/confirm.
- Học list filter hoặc tự filter, giữ ID ổn định; không dùng cursor làm ID.
- Gửi chuỗi message không mở terminal.

### Tự triển khai

- a thêm task bằng form; Enter lưu, Esc hủy; x xác nhận xóa; Tab đổi focus trong form nếu nhiều trường; f lọc All/Todo/Done.
- Hiển thị số hoàn thành, empty, error; help footer phím tắt; dữ liệu lưu JSON.
- Tách thay đổi trạng thái khỏi render và lưu file.

### Giao diện và đầu ra

- Bubbles textinput, list, key/help; Lip Gloss panel, trạng thái focus, JoinVertical; Bubble Tea model screen enum và message routing. Khi form đang focus, q phải nhập được ký tự q, không thoát.
- Desktop 80×24: list ~60%, detail ~40%; form/confirm là screen riêng; nếu terminal hẹp hiển thị 1 panel.

### Nghiệm thu

- Esc không tạo; title trống báo lỗi; x rồi cancel không xóa.
- Filter không toggle nhầm ID; mở lại giữ dữ liệu; test logic độc lập với render.
- Lọc Todo, di chuyển, Esc rồi xóa có xác nhận. Kiểm tra ID còn lại và cursor sau từng bước.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
