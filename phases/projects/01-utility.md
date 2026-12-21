# 01 · Developer Utility CLI

Đổi đơn vị và thời gian từ dữ liệu terminal, dùng lại formatter trong DevTree.

Dùng UTC, đơn vị nhị phân và số byte nguyên không âm.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Byte và KiB

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-1-v0) · Dự kiến 90 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 2 tr. 17–36, Ch. 4 tr. 67–76, Ch. 5 tr. 93–99, Ch. 9 tr. 203–205.

[strconv](https://pkg.go.dev/strconv) · [bufio: Scanner](https://pkg.go.dev/bufio#Scanner) · [fmt: Printf, Fscan](https://pkg.go.dev/fmt)

**Kết quả**

```text
Developer Utility CLI · 0.1
── size
1536
1.50 KiB
```

**Ca biên**

```text
Developer Utility CLI · 0.1
── size
-1
× invalid size
```

### Mini lab

- Thử 1023, 1024, 1536 và so sánh chia nguyên với chuyển kiểu trước khi chia.
- Đổi := thành = trong block con. Dự đoán giá trị sau block rồi kiểm tra.

### Tự triển khai

- Đọc từng dòng, báo lỗi số âm, chữ hoặc vượt uint64. EOF kết thúc.
- Tách hàm định dạng. Chọn B/KiB/MiB/GiB theo ngưỡng, giữ hai số lẻ từ KiB.

### Giao diện và đầu ra

- Mỗi kết quả một dòng, lỗi sang stderr.

### Nghiệm thu

- 0 → 0 B, 1023 → 1023 B, 1536 → 1.50 KiB, 1048576 → 1.00 MiB.
- -1 và abc cho lỗi, dòng hợp lệ tiếp theo vẫn chạy. EOF không lặp.

## V1.0 · Menu và thời gian

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-1-v1) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 4 tr. 72–92, Ch. 5 tr. 100–117, Ch. 10 tr. 223–227, 240–251, Ch. 13 tr. 324–327.

[time: Since, Timer, Ticker](https://pkg.go.dev/time) · [Lip Gloss v2: README, styling và layout](https://github.com/charmbracelet/lipgloss) · [Go: quản lý dependency](https://go.dev/doc/modules/managing-dependencies) · [math/rand/v2](https://pkg.go.dev/math/rand/v2)

**Kết quả**

```text
Developer Utility CLI · 1.0
── 1 size   2 unix   3 duration   q quit
unix seconds: 0
1970-01-01T00:00:00Z
```

**Ca biên**

```text
Developer Utility CLI · 1.0
── duration
-2
× expected non-negative seconds
```

### Mini lab

- So sánh hai closure đếm số lần gọi. Thử defer với tham số và biến bị thay đổi.
- Lab riêng dùng secret cố định 70 rồi sinh số 1–100. Thử 40/90/70, tối đa 7 lượt, chữ không trừ lượt.

### Tự triển khai

- Thêm menu size, unix seconds → UTC, duration seconds → h/m/s, quit. Dùng switch và tách hàm xử lý.
- Đếm lượt chuyển đổi thành công. Thêm style Lip Gloss cho terminal, giữ output thuần khi xuất file.

### Giao diện và đầu ra

- Cho biết đơn vị đầu vào và UTC. Lỗi có chữ cả khi tắt màu.

### Nghiệm thu

- Epoch 0 → 1970-01-01T00:00:00Z, 3661 → 1h1m1s. Không nhận duration âm.
- Chọn sai không tăng đếm. Thử 2 lần đúng rồi quit → 2. File xuất không có ANSI.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
