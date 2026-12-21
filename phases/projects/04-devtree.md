# 04 · DevTree · Disk Analyzer

Tạo công cụ phân tích dung lượng cho Windows/Ubuntu của bạn.

Read-only, tính kích thước logic file thường, không follow symlink; chưa xử lý hardlink/allocated blocks.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

Bắt đầu với [cây mẫu Phase 01](../phase-01-go-foundation/project/README.md).

## V0.0 · Cây tĩnh và tìm kiếm

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-4-v0) · Dự kiến 210 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 3 tr. 37–64, Ch. 5 tr. 114–115, Ch. 6 tr. 119–135, Ch. 7 tr. 143–164, Ch. 8 tr. 181–202, Ch. 9 tr. 203–218.

[slices: SortFunc, Delete](https://pkg.go.dev/slices) · [errors: Is, As](https://pkg.go.dev/errors) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Kết quả**

```text
DevTree · Disk Analyzer · 0.0
── tree demo
demo/
  src/
    main.go
  README.md
```

**Ca biên**

```text
DevTree · Disk Analyzer · 0.0
── search main.go
demo/src/main.go
demo/test/main.go
```

### Mini lab

- Vẽ thứ tự DFS và BFS cho demo/src/main.go và demo/README.md. Đếm node thăm và kích thước hàng đợi.
- Lọc Expense và Entry bằng hàm cụ thể rồi generic. Thử constraint comparable với slice, giải thích lỗi.

### Tự triển khai

- Làm Static Directory Tree của Phase 01. Thụt hai dấu cách, giữ thứ tự con. Tách render khỏi tìm kiếm.
- Tìm tất cả tên khớp bằng DFS và BFS. Giải thích thời gian theo số node và bộ nhớ theo chiều sâu hoặc chiều rộng.

### Giao diện và đầu ra

- In một mục mỗi dòng, lỗi kèm đường dẫn cha.

### Nghiệm thu

- Cây mẫu đúng 4 dòng, empty/ đúng 1 dòng, tên rỗng báo lỗi có nguyên nhân. Render lại không đổi.
- Thêm demo/test/main.go. Hai cách trả cùng hai đường dẫn, tìm tên vắng trả rỗng.

## V0.1 · Quét một tầng

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-4-v1) · Dự kiến 90 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 13 tr. 319–324: io.Reader/Writer và I/O; Ch. 9 tr. 203–217; Ch. 15 tr. 371–376. Lưu ý os.ReadDir/FileInfo học từ docs, không có chương scanner riêng.

[os: ReadFile, WriteFile, Rename, CreateTemp](https://pkg.go.dev/os) · [io/fs: DirEntry, FileInfo](https://pkg.go.dev/io/fs) · [filepath: WalkDir, Join, Rel](https://pkg.go.dev/path/filepath) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Một tầng**

```text
disk scan ./fixture
── FILES
FILE    SIZE
a.txt    100 B
b.txt    200 B
TOTAL    300 B
```

### Mini lab

- Tạo fixture thư mục gồm file 100B/200B và folder con; đọc ReadDir/Info, phân biệt regular file và directory.
- Chạy qua process riêng, thu riêng stdout, stderr và exit code.

### Tự triển khai

- disk scan PATH; liệt kê tên và size file thường ở tầng đầu, tổng byte; kiểm tra path tồn tại.
- Không tính folder con ở bản này; báo lỗi truy cập; không sửa file.
- Thêm --help, từ chối flag sai. Cho phép chuyển hướng stdout sang file ngoài fixture.

### Giao diện và đầu ra

- CLI bảng 2 cột; fmt và Lip Gloss table đã học.

### Nghiệm thu

- 100B+200B=300B; thư mục con không tính; thư mục rỗng 0.
- Path không tồn tại báo lỗi rõ; fixture không thay đổi.
- --help thoát 0. Flag sai thoát khác 0, stdout rỗng, stderr có tên flag. Path có dấu cách đọc được.

## V0.2 · Quét cây thư mục

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-4-v2) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 5 tr. 93–99; Ch. 3 tr. 56–64: map/struct; Ch. 15 tr. 373–380. Thuật toán DFS / WalkDir và skip symlink tra ngoài sách.

[filepath: WalkDir, Join, Rel](https://pkg.go.dev/path/filepath) · [io/fs: DirEntry, FileInfo](https://pkg.go.dev/io/fs) · [slices: SortFunc, Delete](https://pkg.go.dev/slices) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [container/heap](https://pkg.go.dev/container/heap)

**Tổng hợp**

```text
disk scan ~/cache --top 3
── DIRECTORIES
PATH    SIZE    SHARE
cache    2 MiB    67%
67%
logs    1 MiB    33%
33%
TOTAL    3 MiB
```

### Mini lab

- Duyệt cây nhỏ bằng WalkDir; in path và depth; thử lỗi và symlink trên OS hỗ trợ, không follow.
- Sắp xếp các kết quả bằng slices.SortFunc; kiểm tra tổng fixture biết trước.
- Bỏ một file giữa đọc danh sách và lấy metadata bằng fixture có điểm chờ.

### Tự triển khai

- Tính size subtree; nhóm theo thư mục con trực tiếp; --top N; format B/KiB/MiB/GiB; đánh dấu partial khi có lỗi truy cập.
- Nếu là symlink bỏ qua; root symlink từ chối; không loop; danh sách lỗi không chặn phần còn lại nếu có thể.
- Thêm chế độ top file dùng min-heap giới hạn N. So sánh với sort toàn bộ, hòa thì ưu tiên path tăng.

### Giao diện và đầu ra

- Bảng tĩnh cột tên/size/share; vẽ bar ký tự theo tỷ lệ; cảnh báo partial.

### Nghiệm thu

- Fixture cache 200B/logs 100B → tổng 300B; top1 cache.
- Symlink không tăng tổng, kể cả vòng lặp; file bị deny đánh dấu partial.
- Hai thuật toán khớp với N=1 và N lớn hơn số file. N=0 báo lỗi. File biến mất báo partial kèm path.

## V1.0 · Navigation & responsive panels

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-4-v3) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 7 tr. 157–170: message/interface; Ch. 15 tr. 380–382: test. Kỹ thuật layout không nằm trong sách.

[Bubble Tea: tutorial cơ bản](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/basics) · [Bubble Tea: danh mục ví dụ](https://github.com/charmbracelet/bubbletea/tree/main/examples) · [Bubbles v2: table](https://pkg.go.dev/charm.land/bubbles/v2/table) · [Bubbles v2: viewport](https://pkg.go.dev/charm.land/bubbles/v2/viewport) · [Bubbles v2: key](https://pkg.go.dev/charm.land/bubbles/v2/key) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss)

**Dashboard**

```text
DISK LAB • ~/demo
── DIRECTORIES   3 MiB
>❯ cache    2 MiB
67%
 logs    1 MiB
33%
── DETAIL · cache
Path    /demo/cache
Files    12
Size    2 MiB
Share    67%
Read-only
↑↓ select · Enter open · Backspace parent · Tab focus · q quit
```

**Thư mục con**

```text
DISK LAB • ~/demo/cache
── FILES
>❯ index.bin    1.5 MiB
 data.bin    0.5 MiB
── DETAIL
Type    Regular file
Logical size    1.5 MiB
Backspace parent
```

**Partial scan**

```text
DISK LAB
── SUMMARY
Partially scanned
Total known    2 MiB
Denied    private/
q quit
```

### Mini lab

- Demo 2 panel sử dụng JoinHorizontal; nhận WindowSizeMsg; width nhỏ xếp dọc; đo width/height hiển thị.
- Demo viewport scroll danh sách 100 dòng, table row selection, giữ cursor theo path.

### Tự triển khai

- Panel trái thư mục, phải thông tin size/path/file count/warnings; Enter drill down; Backspace lên cha; Tab focus; ↑↓ chọn/scroll.
- Scan trước khi vào UI hoặc dùng Cmd (giai đoạn 5 mở rộng non-blocking); resize, empty/error states; cảnh báo logical size.

### Giao diện và đầu ra

- Bubble Tea WindowSizeMsg và modes; Bubbles table (interactive row), viewport (detail scroll); Lip Gloss JoinHorizontal/Vertical, Width/Height; khung focus sáng. Tránh đo chiều rộng Unicode bằng len.
- 80×24: danh sách 45%, detail 55%, footer 1 dòng; viewport trong detail, chiều cao phụ thuộc terminal.

### Nghiệm thu

- 80×24 hiển thị 2 panel, 40×20 tự xếp dọc hoặc yêu cầu resize; không panic.
- Enter/backspace không rời root, cursor ổn định; lỗi scan có warning.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
