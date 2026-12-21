# 07 · Live DevTree

Đo và cải tiến scanner stage 04, tái dùng cancellation stage 05.

Chỉ theo dõi cây thử, không ghi nội dung file.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Baseline và profiling

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-7-v0) · Dự kiến 180 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 6 tr. 130–141, Ch. 15 tr. 384–397.

[testing.B](https://pkg.go.dev/testing#B) · [pprof](https://go.dev/blog/pprof) · [testing: T, TempDir, Run](https://pkg.go.dev/testing)

**Kết quả**

```text
Live DevTree · 0.1
── benchmark · mẫu bố cục
n    algorithm    ns/op    B/op
100    sort    …    …
10000    heap    …    …
```

**Ca biên**

```text
Live DevTree · 0.1
── validation
× top mismatch
reject optimization
```

### Mini lab

- Tạo cây cố định 100 và 10.000 mục. Đặt bước dựng cây ngoài vùng đo.
- Đo bản sort và heap với cùng N=10. Thay đổi độ sâu khi giữ tổng số node.

### Tự triển khai

- Viết benchmark lặp 5 lần với benchmem. Lưu OS, CPU, Go, dữ liệu và kết quả gốc.
- Đọc CPU và heap profile, chọn một điểm tốn chi phí. Thử một thay đổi, đo lại trên cùng fixture.

### Giao diện và đầu ra

- Bảng gồm phiên bản, n, ns/op, B/op và allocs/op. Ghi số đo thật.

### Nghiệm thu

- Hai thuật toán cho cùng danh sách và thứ tự. Đủ 2 cỡ × 2 thuật toán × 5 mẫu.
- Chỉ ra điểm nóng và chi phí đánh đổi. Chấp nhận kết quả chậm hơn nếu giải thích và hoàn nguyên tối ưu vô ích.

## V0.2 · Quét có thể hủy

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-7-v1) · Dự kiến 210 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 12 tr. 287–318, Ch. 14 tr. 358–368, Ch. 15 tr. 406–408.

[sync: WaitGroup, Mutex](https://pkg.go.dev/sync) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [Go race detector](https://go.dev/doc/articles/race_detector)

**Kết quả**

```text
Live DevTree · 0.2
── scan #8
workers 4/4
files 230    1000
```

**Ca biên**

```text
Live DevTree · 0.2
── cancelled #8
workers 0/4
showing snapshot #7
```

### Mini lab

- Thử 1 và 4 worker, chặn collector rồi hủy. Theo dõi số worker bắt đầu, kết thúc.
- So sánh chi phí phiên bản tuần tự và song song trên cùng cây.

### Tự triển khai

- Giới hạn 4 tác vụ đọc metadata. Một nơi hợp nhất kết quả, giữ thứ tự xác định.
- Hỗ trợ hủy khi gửi job hoặc nhận kết quả, không thay snapshot hoàn chỉnh bằng bản bị hủy.

### Giao diện và đầu ra

- Hiển thị tiến độ và trạng thái cancelled tách biệt với partial.

### Nghiệm thu

- Tổng byte và top N giống bản tuần tự. Active tối đa 4, về 0 sau hủy trên fixture có thể ngắt.
- Hủy khi queue đầy rồi quét lại thành công. Ghi kết quả race hoặc lý do môi trường chưa hỗ trợ.

## V1.0 · Theo dõi thay đổi

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-7-v2) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 12 tr. 299–317, Ch. 13 tr. 324–327, Ch. 14 tr. 358–368.

[fsnotify](https://github.com/fsnotify/fsnotify) · [time: Since, Timer, Ticker](https://pkg.go.dev/time) · [Bubble Tea: tutorial Commands](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/commands) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context)

**Kết quả**

```text
Live DevTree · 1.0
── demo/ · watching
> src/    100 B
README.md    20 B
total 120 B
```

**Ca biên**

```text
Live DevTree · 1.0
── watch interrupted
 snapshot stale
r rescan
```

### Mini lab

- Gửi chuỗi event giả tại 0, 50, 90 ms với đồng hồ kiểm soát được.
- Thêm thư mục con sau lúc khởi động rồi đổi tên file trong đó.

### Tự triển khai

- Gộp thay đổi sau 200 ms yên lặng, tối đa một lần quét đang chạy. Nếu có sự kiện khi quét, lên lịch lại.
- Cập nhật watcher cho thư mục mới. Hỗ trợ rescan khi mất sự kiện, đóng watcher khi thoát.

### Giao diện và đầu ra

- Giữ selection theo path hoặc về cha hợp lệ. Hiện lần quét cuối, cảnh báo và phím r.

### Nghiệm thu

- Ba event giả tạo đúng 1 lần quét ở 290 ms. Thêm 100 B rồi xóa trả lại tổng cũ.
- Đổi tên, xóa mục đang chọn không panic. Thoát khi chờ timer không còn watcher hoặc worker.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
