# 08 · Git Worktree Manager

Build một công cụ dùng hằng ngày cho workflow nhiều worktree/AI của bạn.

Chỉ repo thử riêng trước; read-only MVP, tạo worktree sau xác nhận là tùy chọn; không remove/force/exec shell input.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Đọc worktree

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-8-v0) · Dự kiến 120 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 10 tr. 234–238: tổ chức module; Ch. 9 tr. 210–217: wrapping; Ch. 14 tr. 358–368: timeout. os/exec không có mục riêng, đọc docs. Ch. 15 tr. 386–393.

[os/exec: CommandContext](https://pkg.go.dev/os/exec) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [Git worktree: porcelain, add](https://git-scm.com/docs/git-worktree) · [strings: TrimSpace, Contains](https://pkg.go.dev/strings) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [Fuzzing](https://go.dev/doc/security/fuzz/)

**Danh sách**

```text
wt list --repo ./demo
── WORKTREES
BRANCH    PATH    HEAD
main    ./demo    a12bc3
feature    ../demo-feature    f22ad1
```

### Mini lab

- Chạy git worktree list --porcelain -z trên repo test; quan sát record và NUL delimiter, detached HEAD.
- Dùng exec.CommandContext với args riêng và Dir/ -C; mock parser bằng fixture chứa path có dấu cách.
- Fuzz parser với record thiếu NUL, path Unicode, record bị cắt và field chưa biết.

### Tự triển khai

- wt list --repo PATH; parse worktree path, HEAD, branch hoặc detached; hỗ trợ locked/prunable như trạng thái đọc.
- Git exit lỗi báo kèm context, không shell concat, timeout hữu hạn.
- Lưu fixture regression cho lỗi parse.

### Giao diện và đầu ra

- CLI bảng path/branch/head, trạng thái detached/locked; đường dài wrap hoặc cắt.

### Nghiệm thu

- 2 worktree hiện đúng; path có space và detached HEAD parse chuẩn; repo sai báo lỗi.
- Không mutation Git.
- Input hỏng trả lỗi hoặc kết quả được đánh dấu thiếu, không panic. Fixture đúng giữ nguyên path.

## V0.2 · Status & background refresh

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-8-v1) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 12 tr. 289–309, 313–317; Ch. 14 tr. 358–368; Ch. 15 tr. 380–382, 406–408.

[Git status: porcelain -z](https://git-scm.com/docs/git-status) · [os/exec: CommandContext](https://pkg.go.dev/os/exec) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [sync: WaitGroup, Mutex](https://pkg.go.dev/sync) · [Go race detector](https://go.dev/doc/articles/race_detector) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Status**

```text
wt status
── WORKTREES
BRANCH    STATUS    FILES
main    CLEAN    0
feature    DIRTY    3
── FEATURE
M    main.go
??    notes.md
A    test.go
```

### Mini lab

- Parse git status --porcelain=v1 -z fixture: modified, staged, untracked và rename (hai path); giữ dữ liệu raw nếu chưa parse hỗ trợ đầy đủ.
- Tái dùng 3-worker pool từ API Monitor để refresh; thử Git error tại một worktree.

### Tự triển khai

- Hiển thị clean/dirty, nhóm staged/unstaged/untracked, số file thay đổi; lỗi từng worktree độc lập, timeout.
- Refresh theo yêu cầu; dữ liệu kết quả có timestamp; không tự update repo.

### Giao diện và đầu ra

- CLI status table + detail selected path; chuẩn bị model data cho TUI.

### Nghiệm thu

- Thêm file untracked → dirty; commit rồi clean nếu không còn thay đổi.
- Rename không đếm nhầm, git lỗi không làm mất kết quả khác; không quá 3 subprocess đồng thời.

## V0.3 · TUI nhiều panel

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-8-v2) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 7 tr. 157–170, Ch. 12–14 phần đã học. Không cần thêm chương sách mới.

[Bubble Tea: tutorial cơ bản](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/basics) · [Bubble Tea: tutorial Commands](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/commands) · [Bubble Tea: danh mục ví dụ](https://github.com/charmbracelet/bubbletea/tree/main/examples) · [Bubbles v2: list](https://pkg.go.dev/charm.land/bubbles/v2/list) · [Bubbles v2: table](https://pkg.go.dev/charm.land/bubbles/v2/table) · [Bubbles v2: viewport](https://pkg.go.dev/charm.land/bubbles/v2/viewport) · [Bubbles v2: key](https://pkg.go.dev/charm.land/bubbles/v2/key) · [Bubbles v2: help](https://pkg.go.dev/charm.land/bubbles/v2/help) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss) · [Ví dụ composable views](https://github.com/charmbracelet/bubbletea/tree/main/examples/composable-views)

**Dashboard**

```text
WORKTREE LAB • demo
── WORKTREES
>❯ main    clean
 feature/ticket-42    3 changes
 fix/report    clean
── DETAIL · main
Path    /dev/demo
HEAD    a12bc3
Branch    main
No changes
Tab focus · ↑↓ navigate · r refresh · q quit
```

**Worktree thay đổi**

```text
WORKTREE LAB • feature/ticket-42
── WORKTREES
 main    clean
>❯ feature/ticket-42    dirty
── CHANGED FILES
M    src/main.go
A    src/main_test.go
??    notes.md
── DETAIL
Branch    feature/ticket-42
Staged    1
Unstaged    1
Untracked    1
Tab focus · r refresh
```

**Đang refresh**

```text
WORKTREE LAB
── STATUS
⠋ Refreshing 3 worktrees
33%
Previous result retained
q cancel
```

### Mini lab

- Demo 3 panels; Tab đổi focus, border focus, phím riêng cho mỗi panel; thử 40 cột và 80 cột.
- Tạo Cmd refresh returning result; giữ selection theo canonical worktree path nếu sort/refresh.
- Nạp hai repo trùng tên ở hai đường dẫn khác nhau.

### Tự triển khai

- Panel worktrees, changed files, info/detail; ↑↓ chọn; Tab focus, r refresh, q quit; loading/empty/error; resize; selected worktree detail.
- Read-only, không stage/commit/reset; không hiển thị trạng thái AI giả (chỉ Git state).
- Đọc danh sách repo từ JSON, lọc theo repo hoặc branch. Giới hạn 3 process trên toàn bộ repo.

### Giao diện và đầu ra

- Bubble Tea Msg/Cmd + WindowSizeMsg; Bubbles list/table/viewport/key/help; Lip Gloss layout/primitives và màu; event routing theo focus. Tái sử dụng kỹ thuật giai đoạn 3–5.
- 80×24: worktree ~35%, detail ~65%, changed-file list có thể là panel dưới; khi hẹp dùng screen chuyển bằng Tab.

### Nghiệm thu

- Tab luân chuyển focus; r không block UI/không chồng refresh; giữ selection khi refresh.
- Thử 80×24 và 40×20, repo không worktree bổ sung, detached/locked.
- Repo A lỗi vẫn thấy repo B. Xóa filter giữ đúng worktree theo path, không theo index.

## V1.0 · Form tạo worktree (tùy chọn)

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-8-v3) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 9 tr. 203–217; Ch. 11 tr. 281–284: build info/cross-build; Ch. 15 tr. 373–380: fixtures. Git và Huh ngoài sách.

[Huh: form Input, Confirm, validation](https://github.com/charmbracelet/huh) · [Git worktree: porcelain, add](https://git-scm.com/docs/git-worktree) · [os/exec: CommandContext](https://pkg.go.dev/os/exec) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [Cobra: command tree (tùy chọn)](https://github.com/spf13/cobra)

**Tạo mới**

```text
WORKTREE LAB • NEW
── CREATE WORKTREE
Branch    feature/ticket-43▌
Path    ../demo-ticket43
Base    main
── COMMAND PREVIEW
git worktree add -b feature/ticket-43 ../demo-ticket43 main
>Cancel    Create
Tab field · Enter confirm · Esc cancel
```

**Kết quả**

```text
WORKTREE LAB
── WORKTREES
 main    clean
 feature/ticket-42    dirty
>❯ feature/ticket-43    clean
── STATUS
Created successfully
Path    ../demo-ticket43
r refresh · q quit
```

### Mini lab

- Demo Huh Input/Confirm với validate branch/path, hoặc tự làm form Bubbles; đọc worktree add, xác minh lệnh trên repo test.
- Test Cancel không gọi Git; validate path không tồn tại, branch mới không trùng, không dùng -f/-B.

### Tự triển khai

- n mở form tạo branch mới/path; preview args; chọn Create/Cancel mặc định Cancel; xác nhận mới gọi Git; reload sau success, show lỗi/stderr.
- Build binary và README hướng dẫn chạy. Không hỗ trợ xóa/force ở MVP; Cobra tùy chọn nếu nhiều subcommand.

### Giao diện và đầu ra

- Huh form, Input, Confirm, validation, integration với v2 nếu phù hợp; hoặc Bubbles textinput+modal. Focus rõ, Enter confirm, Esc cancel, loading state. Không cần popup nổi thật.
- Form một cột, preview lệnh bên dưới, Cancel mặc định; chuyển về dashboard sau khi thao tác thành công.

### Nghiệm thu

- Cancel không mutate; branch/path trùng báo lỗi; path chứa space chạy đúng; lệnh dùng args riêng.
- Thử trên repo sandbox; tạo hợp lệ nhìn thấy trong dashboard; build chạy ngoài IDE.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
