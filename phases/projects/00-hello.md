# 00 · Hello CLI

Tự tạo và build chương trình Go từ thư mục trống.

Dùng lại practice/hello và lab riêng của bài 1.3. Kiểm tra phần còn thiếu trước khi sang nhập liệu.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

Bài 1.3 dùng [lab Makefile hiện có](../phase-01-go-foundation/labs/README.md). Giữ kết quả 1.1–1.2 và điểm dừng trong [hồ sơ](../../LEARNING_PROGRESS.md).

## V0.1 · Chạy và build

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-0-v0) · Dự kiến 45 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 1 tr. 1–7. Dùng lại bằng chứng bài 1.1–1.2.

[Go tutorial: bắt đầu](https://go.dev/doc/tutorial/getting-started) · [fmt: Printf, Fscan](https://pkg.go.dev/fmt)

**Kết quả**

```text
PowerShell · hello
── Terminal
$ go build -o hello.exe .
$ .\hello.exe
Hello, World!
```

### Mini lab

- Đối chiếu module, main và log trong practice/hello với kết quả build. Thay một đối số Printf, phân biệt lỗi vet với lỗi cú pháp.

### Tự triển khai

- Dùng lại chương trình đã viết. Kiểm tra tên module và package main.
- Chạy go fmt ./..., go vet ./...; build executable; chạy ngoài IDE.

### Giao diện và đầu ra

- Chỉ dùng stdout: fmt.Println và Printf; không dùng UI library.

### Nghiệm thu

- Chạy trên Windows .\hello.exe hoặc Linux ./hello.
- Giải thích module và package main. So sánh stdout của go run và executable.

## V0.2 · Bài 1.3 · Makefile

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-0-v1) · Dự kiến 75 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 1 tr. 8–15, Makefiles tr. 12–13. Giữ quyết định bỏ Playground đã ghi.

[GNU-Make](https://www.gnu.org/software/make/manual/html_node/Rules.html) · [go-build](https://pkg.go.dev/cmd/go)

**Kết quả**

```text
Hello CLI · 0.2
── make build
fmt → vet
× missing argument
build skipped · exit ≠ 0
```

**Ca biên**

```text
Hello CLI · 0.2
── make clean
binary absent
main.go  go.mod  Makefile
```

**Sau khi sửa**

```text
Hello CLI · 0.2
── make build
fmt → vet → build
exit 0
```

### Mini lab

- Trong practice/labs/makefile-1-3, đối chiếu make -n build với phụ thuộc thực. Dự đoán có chạy build nếu vet lỗi.
- Tái hiện lỗi thiếu đối số Printf. Lưu mã thoát ngay sau make build, sửa rồi chạy lại.

### Tự triển khai

- Đọc phạm vi tương thích Go và cách kiểm tra phiên bản. Đối chiếu bài tập tr. 14–15.
- Phân biệt clear và clean. Tự thêm target clean trong bản sao.

### Giao diện và đầu ra

- PowerShell hiển thị lệnh đã chạy, chẩn đoán và mã thoát. Không dùng binary cũ để kết luận.

### Nghiệm thu

- Lần lỗi trả mã khác 0, không chạy go build. Sau sửa mã 0, chạy được file mới.
- Sau clean mất binary, còn mã nguồn và go.mod. Build lại thành công.

## V1.0 · Nhận đầu vào

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-0-v2) · Dự kiến 45 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 2 tr. 17–19, 25–33: zero value, string, khai báo; Ch. 4 tr. 71–75: điều kiện/vòng lặp; Ch. 5 tr. 93–99: hàm và nhiều giá trị trả về; Ch. 9 tr. 203–205: kiểm tra lỗi.

[fmt: Printf, Fscan](https://pkg.go.dev/fmt) · [bufio: Scanner](https://pkg.go.dev/bufio#Scanner) · [strings: TrimSpace, Contains](https://pkg.go.dev/strings)

**Tên hợp lệ**

```text
hello
── Nhập liệu
Tên:    NHP
Xin chào, NHP!
```

**Nhập sai**

```text
hello
── Nhập liệu
Tên:
Tên không được rỗng.
Tên:    ▌
```

### Mini lab

- Đọc một dòng có khoảng trắng; thử dòng rỗng và EOF; quan sát kết quả trả về của Scanner.

### Tự triển khai

- Nhận tên; TrimSpace; nếu rỗng yêu cầu nhập lại; EOF thoát lịch sự.
- In lời chào, không hard-code tên; tách hàm tạo lời chào để kiểm tra.

### Giao diện và đầu ra

- CLI prompt bằng text; một dòng hướng dẫn nhập, một dòng kết quả.

### Nghiệm thu

- NHP → lời chào NHP; tên có khoảng trắng vẫn giữ.
- Tên rỗng/mất stdin không treo; build lại được.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
