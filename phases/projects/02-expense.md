# 02 · Expense Tracker

Thực hành slice, map, struct qua quản lý chi tiêu có thống kê.

RAM; số nguyên int64 VND dương (giới hạn ví dụ 1..1e12 mỗi khoản và kiểm tra tràn tổng); không cần database.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Thêm và liệt kê

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-2-v0) · Dự kiến 120 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 3 tr. 37–51 (array, slice, append, len/cap, make, copy), 52–55 (byte/rune), 61–64 (struct); Ch. 4 tr. 76–82 (range).

[bufio: Scanner](https://pkg.go.dev/bufio#Scanner) · [strconv: Atoi, ParseInt](https://pkg.go.dev/strconv) · [strings: TrimSpace, Contains](https://pkg.go.dev/strings)

**Danh sách**

```text
expense
── EXPENSES
ID    DESCRIPTION    VND
01    Ăn trưa    50,000
02    Di chuyển    20,000
1 Add · 2 List · 0 Exit
```

### Mini lab

- Thử append và quan sát len/cap; thử slice nil; tạo hai struct Expense với ID khác nhau.
- Duyệt slice và thử nhập mô tả nhiều từ.

### Tự triển khai

- Mỗi khoản: id (tăng dần), description, amount VND, category (Food/Travel/Other).
- Menu add/list/exit; từ chối mô tả trống, số không dương hoặc ngoài biên; in danh sách.

### Giao diện và đầu ra

- fmt.Printf căn cột số; lưu ý tiếng Việt/Unicode không luôn bằng độ rộng terminal; giới hạn mô tả ở bản sau.

### Nghiệm thu

- Thêm 50.000 Food và 20.000 Travel → 2 ID khác nhau; nhập 0/abc không thêm.
- List rỗng báo chưa có dữ liệu.

## V0.2 · Sửa, xóa, tìm kiếm

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-2-v1) · Dự kiến 120 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 3 tr. 46–50: subslice, copy; Ch. 5 tr. 114–115: call by value; Ch. 6 tr. 125–131 đọc chọn lọc về thay đổi tham số và slice; Ch. 9 tr. 203–205. Ch. 3 tr. 39–50, Ch. 6 tr. 131–135.

[slices: SortFunc, Delete](https://pkg.go.dev/slices) · [strings: TrimSpace, Contains](https://pkg.go.dev/strings) · [errors: Is, As](https://pkg.go.dev/errors)

**Sửa khoản chi**

```text
expense
── EDIT #02
Mô tả    Di chuyển
Old amount    20,000
New amount:    30,000
Saved.
```

**Xác nhận**

```text
expense
── DELETE #01
Ăn trưa    50,000 VND
Xóa khoản này?    [y/N]
```

### Mini lab

- Thử tìm ID bằng index; thay đổi bản sao struct so với phần tử slice thật; thử xóa ở đầu/cuối.
- Tạo hai slice chung backing array. Dự đoán ghi qua append khi còn chỗ và khi cap bằng len, kiểm tra cả hai.

### Tự triển khai

- Find/edit/delete theo ID, không dùng index hiển thị làm ID; ID không tái sử dụng.
- Tìm mô tả không phân biệt hoa thường; nếu ID không có, báo lỗi không đổi dữ liệu.
- Trả kết quả lọc độc lập, sắp theo amount giảm dần rồi ID tăng.

### Giao diện và đầu ra

- Menu có form nhập số ID, xem thông tin hiện tại trước khi sửa; confirm y/n trước khi xóa.

### Nghiệm thu

- Xóa #1, #2 vẫn có ID #2; thêm mới là #3.
- ID không tồn tại/amount sai không làm thay đổi dữ liệu; hủy xóa giữ nguyên.
- Hai khoản cùng số tiền xếp theo ID. Sửa kết quả tìm kiếm không đổi dữ liệu gốc.

## V1.0 · Bảng và thống kê

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-2-v2) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 3 tr. 56–60: map, comma-ok, delete, map as set; Ch. 4 tr. 76–82: range; Ch. 15 tr. 371–373, 380–382: test cơ bản và table tests.

[slices: SortFunc, Delete](https://pkg.go.dev/slices) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss) · [Lip Gloss v2: bảng tĩnh](https://pkg.go.dev/charm.land/lipgloss/v2/table)

**Thành phẩm**

```text
EXPENSE TRACKER • v1.0
── TRANSACTIONS
ID    CATEGORY    VND
01    Food    50,000
02    Travel    30,000
── SUMMARY
Food    62.5%
63%
Travel    37.5%
37%
TOTAL    80,000 VND
1 Add  ·  2 Edit  ·  3 Delete  ·  4 Search  ·  0 Exit
```

**Rỗng**

```text
EXPENSE TRACKER
── TRANSACTIONS
Chưa có khoản chi.
TOTAL    0 VND
1 Add
```

### Mini lab

- Tính tổng theo danh mục bằng map; thử key thiếu; sort tên danh mục để output ổn định.
- Viết test cho tổng rỗng và tổng hai khoản.

### Tự triển khai

- Tổng theo category, tổng toàn bộ, khoản cao nhất; sắp xếp bảng theo ID; kiểm tra overflow.
- Dùng bảng tĩnh và card thống kê; render danh sách rỗng, lỗi và kết quả; chưa event loop.

### Giao diện và đầu ra

- Lip Gloss/table: Header, Rows, StyleFunc theo docs; style cột số căn phải, header dim; JoinHorizontal/JoinVertical cho card; xử lý terminal hẹp bằng bố cục dọc. Không cần Bubbles table.
- Ở ≥ 80 cột, bảng transaction bên trái (~60%) và summary bên phải (~40%); nếu hẹp thì xếp dọc.

### Nghiệm thu

- 50k Food + 30k Travel → 80k, xóa Food → 30k.
- Map không quyết định thứ tự hiển thị; kiểm thử số âm, tổng vượt giới hạn, danh sách rỗng.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
