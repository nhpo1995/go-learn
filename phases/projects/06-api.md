# 06 · Task Management API

Dùng lại Task của stage 03, tách HTTP khỏi logic và thử nhiều storage.

Chỉ bind 127.0.0.1. Dữ liệu thử riêng, không triển khai public.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · HTTP contract

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-6-v0) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 7 tr. 157–178, Ch. 12 tr. 313–317, Ch. 13 tr. 327–347, Ch. 15 tr. 402–405.

[net/http: Client, Request, ServeMux](https://pkg.go.dev/net/http) · [httptest: NewServer, NewRecorder](https://pkg.go.dev/net/http/httptest) · [encoding/json: Marshal, Unmarshal, Decoder](https://pkg.go.dev/encoding/json) · [sync: WaitGroup, Mutex](https://pkg.go.dev/sync)

**Kết quả**

```text
Task Management API · 0.1
── POST /tasks
{"projectID":1,"title":"Build"}
201 Created
id=1   done=false   version=1
```

**Ca biên**

```text
Task Management API · 0.1
── PATCH /tasks/1
{"title":" "}
× 400 invalid_title
```

### Mini lab

- Dùng httptest cho GET /health và JSON sai. Thử hai request cùng tạo task trong RAM.
- Đối chiếu PATCH bỏ qua done với gửi done=false.

### Tự triển khai

- Tái dùng ID/title/done. Thêm projectID và version khởi tạo 1. Dùng project mẫu #1. POST và GET /tasks, GET/PATCH/DELETE /tasks/{id}.
- Bảo vệ RAM store. Giới hạn body 64 KiB, từ chối title trắng, ID sai, JSON thừa. Ghi log method, path, status và duration qua middleware.

### Giao diện và đầu ra

- Trả JSON trừ 204. Log bỏ body, lỗi có mã và tên trường.

### Nghiệm thu

- POST hợp lệ 201, đọc và sửa 200, xóa 204 rồi đọc 404. Sai JSON 400, body quá lớn 413.
- Hai POST đồng thời có ID riêng. PATCH chỉ đổi title giữ nguyên done. Chạy race test khi hỗ trợ.

## V0.2 · SQLite và truy vấn

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-6-v1) · Dự kiến 270 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 10 tr. 234–251, Ch. 14 tr. 349–368, Ch. 15 tr. 373–382, 397–406.

[database/sql: QueryContext, ExecContext](https://pkg.go.dev/database/sql) · [SQLite driver pure Go: modernc.org/sqlite](https://pkg.go.dev/modernc.org/sqlite) · [Go tutorial: database/sql (ví dụ MySQL; áp dụng tương tự SQLite)](https://go.dev/doc/tutorial/database-access) · [httptest: NewServer, NewRecorder](https://pkg.go.dev/net/http/httptest) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context)

**Kết quả**

```text
Task Management API · 0.2
── GET /tasks?projectID=1&page=2&pageSize=2
200 OK
page 2   total 3
#3  Ship
```

**Ca biên**

```text
Task Management API · 0.2
── GET /tasks?page=0
× 400 invalid_page
```

### Mini lab

- Dùng DB tạm, chạy migration hai lần. Thử title có dấu nháy, đóng rows và kiểm tra lỗi khi duyệt.
- Tạo 3 task rồi so sánh trang 1 và 2 với pageSize=2.

### Tự triển khai

- Tạo projects và tasks quan hệ 1–n, kiểm tra project tồn tại. Thêm POST /projects. Thay RAM bằng SQLite qua interface của nơi gọi.
- Truy vấn tham số hóa kèm context. Lọc projectID, done, sắp ID tăng trước phân trang, page≥1 và pageSize 1..100.

### Giao diện và đầu ra

- Hiện page, total sau lọc và items. Giữ nguyên contract stage trước.

### Nghiệm thu

- Cùng bộ test chạy với RAM và DB tạm. Restart giữ title O’Reilly và trạng thái. Không tồn tại trả 404.
- ID 1,2,3 → [1,2] và [3]. page=0 trả 400. Trang vượt cuối trả items rỗng. Migration lặp không mất dữ liệu.

## V0.3 · Transaction và xung đột

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-6-v2) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 9 tr. 208–218, Ch. 13 tr. 337–347, Ch. 14 tr. 358–368, Ch. 15 tr. 402–408.

[Transactions](https://go.dev/doc/database/execute-transactions) · [database/sql: QueryContext, ExecContext](https://pkg.go.dev/database/sql) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [os/signal](https://pkg.go.dev/os/signal)

**Kết quả**

```text
Task Management API · 0.3
── PATCH #1 · client A
200 · version 2
```

**Ca biên**

```text
Task Management API · 0.3
── PATCH #1 · client B
× 409 conflict
reload before editing
```

### Mini lab

- Giả lập lỗi sau lần ghi đầu, đọc lại bằng kết nối khác sau rollback.
- Hai client đọc version 1 rồi gửi hai lần sửa khác nhau.

### Tự triển khai

- Thêm POST /tasks/move chuyển cả nhóm sang project khác trong một transaction. Với PATCH yêu cầu version, update có điều kiện và tăng version.
- Truyền context xuống SQL. Dừng nhận request khi shutdown, chờ tối đa 3s rồi hủy tác vụ còn lại.

### Giao diện và đầu ra

- Phân biệt conflict, missing và lỗi nội bộ. Chỉ báo thành công sau commit.

### Nghiệm thu

- Chuyển [1,999] thất bại → task 1 còn ở project cũ. [1,2] hợp lệ → cả hai đổi và tăng version.
- Hai PATCH v1 → một 200 v2, một 409. Hủy giữa transaction không ghi dở. Shutdown không treo.

## V1.0 · TUI client (tùy chọn)

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-6-v3) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 13 tr. 336–337, Ch. 14 tr. 358–368.

[Bubble Tea: tutorial Commands](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/commands) · [Bubbles v2: textinput](https://pkg.go.dev/charm.land/bubbles/v2/textinput) · [Bubbles v2: list](https://pkg.go.dev/charm.land/bubbles/v2/list) · [net/http: Client, Request, ServeMux](https://pkg.go.dev/net/http)

**Kết quả**

```text
Task Management API · 1.0
── Tasks · online
> #1  Build    Todo
  #2  Test    Done
a add   e edit   r reload
```

**Ca biên**

```text
Task Management API · 1.0
── Draft preserved
× conflict
r reload
```

### Mini lab

- Thử Cmd khi server tắt và khi server chậm.
- Đổi focus trong form rồi gửi Esc.

### Tự triển khai

- Dùng lại danh sách stage 03, tải qua HTTP. Cho thêm, sửa, lọc và xóa có xác nhận.
- Chống gửi trùng, giữ bản nháp khi conflict, cho tải lại.

### Giao diện và đầu ra

- Hiện loading, retry và lỗi ngay trong form.

### Nghiệm thu

- Server tắt → retry sau restart tải lại được. Esc không gửi PATCH.
- Nhấn lưu hai lần chỉ có một request. 409 giữ nội dung nhập.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
