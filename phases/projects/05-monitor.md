# 05 · API Monitor

Kiểm tra nhiều endpoint theo chu kỳ, giới hạn concurrency, dừng được.

Chỉ server local hoặc được phép; GET /health read-only. Mỗi request timeout 2s, 3 workers; không load testing.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · HTTP tuần tự

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-5-v0) · Dự kiến 150 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 13 tr. 319–327: I/O và time; 336–337: HTTP client; Ch. 5 tr. 109–113: defer (không dồn defer cho mọi response trong vòng lặp dài); Ch. 15 tr. 402–405: httptest. Ch. 14 tr. 358–368.

[net/http: Client, Request, ServeMux](https://pkg.go.dev/net/http) · [time: Since, Timer, Ticker](https://pkg.go.dev/time) · [httptest: NewServer, NewRecorder](https://pkg.go.dev/net/http/httptest) · [io: Reader, Writer, Discard](https://pkg.go.dev/io) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context)

**Kết quả**

```text
monitor check
── CHECK RESULTS
ENDPOINT    STATE    LATENCY
health    200 UP    12ms
report    × 500 DOWN    20ms
slow    TIMEOUT    2s
```

### Mini lab

- Dựng httptest server 200/500/delay; GET bằng client timeout; đo time.Since; đóng response body ngay sau xử lý.
- Thử phân biệt HTTP 500 (có response) và lỗi network.
- Mô phỏng 503, 503, 200 và 404. Dùng đồng hồ giả để đo chờ.

### Tự triển khai

- Nhập danh sách URL, request từng cái; output status/latency/error; status 2xx là UP, còn lại DOWN; timeout phân loại riêng.
- Mỗi request deadline 2s; không gửi credential; không request public nếu chưa được phép.
- Thêm chế độ retry tối đa hai lần cho 503, chờ 100 rồi 200 ms, dùng chung deadline 2s.

### Giao diện và đầu ra

- Bảng CLI: status chữ + màu; latency ms; hàng lỗi riêng.

### Nghiệm thu

- Server test 200→UP, 500→DOWN, delay>2s→TIMEOUT; không treo.
- Tất cả body được đóng; URL sai có error.
- 503 hai lần rồi 200 → 3 lần gọi. 404 → 1 lần. Hủy giữa lúc đợi không gửi lần kế.

## V0.2 · Worker pool & cancellation

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-5-v1) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 12 tr. 287–296: goroutine/channel/select; 297–309: cleanup/backpressure/timeout/WaitGroup; 313–317: mutex; Ch. 14 tr. 349–352, 358–368: cancellation/deadline; Ch. 15 tr. 406–408 race.

[context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [sync: WaitGroup, Mutex](https://pkg.go.dev/sync) · [Go race detector](https://go.dev/doc/articles/race_detector) · [httptest: NewServer, NewRecorder](https://pkg.go.dev/net/http/httptest) · [time: Since, Timer, Ticker](https://pkg.go.dev/time)

**Đang chạy**

```text
monitor check --workers 3
── BATCH #01
Active    3 / 3
Completed    3 / 6
50%
Pending    3
Waiting for workers…
```

### Mini lab

- Viết lab 6 job/3 worker, instrument active count; đóng channel đúng phía producer; thử cancel khi queue còn job.
- Demo select chờ cancellation; test -race khi hỗ trợ.

### Tự triển khai

- Pool 3 worker, job channel và result channel; mỗi request context timeout; đợi workers kết thúc, đóng results đúng lúc.
- Không ghi shared map tự do; một collector aggregate hoặc mutex; SIGINT/cancel dừng mọi tác vụ và không leak.

### Giao diện và đầu ra

- CLI progress theo số kết quả; không vẽ UI từ worker. Chưa spinner realtime.

### Nghiệm thu

- Local fixture 6 job, max active <=3; tất cả có kết quả hoặc cancellation.
- Cancel khi queue đầy không deadlock; go test -race nếu môi trường hỗ trợ; timeout đúng.

## V1.0 · Realtime dashboard

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-5-v2) · Dự kiến 210 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ôn Ch. 12 tr. 299–306, 309–313; Ch. 13 tr. 324–327; Ch. 14 tr. 358–368. Đọc thêm Bubble Tea commands/timers.

[Bubble Tea: tutorial Commands](https://github.com/charmbracelet/bubbletea/tree/main/tutorials/commands) · [Bubble Tea: danh mục ví dụ](https://github.com/charmbracelet/bubbletea/tree/main/examples) · [Bubbles v2: spinner](https://pkg.go.dev/charm.land/bubbles/v2/spinner) · [Bubbles v2: progress](https://pkg.go.dev/charm.land/bubbles/v2/progress) · [Bubbles v2: table](https://pkg.go.dev/charm.land/bubbles/v2/table) · [context: WithCancel, WithTimeout](https://pkg.go.dev/context) · [time: Since, Timer, Ticker](https://pkg.go.dev/time) · [Ví dụ fullscreen và Tick](https://github.com/charmbracelet/bubbletea/tree/main/examples/fullscreen) · [Ví dụ spinner v2](https://github.com/charmbracelet/bubbletea/tree/main/examples/spinner)

**Dashboard**

```text
API MONITOR • LIVE
── ENDPOINTS
SERVICE    STATE    LATENCY
>health    UP 200    12ms
report    × DOWN 500    20ms
slow    TIMEOUT    2s
── BATCH
Available    1 / 3
33%
Next refresh    08s
Workers    3 max
r refresh · q stop
```

**Đang kiểm tra**

```text
API MONITOR • CHECKING
── ENDPOINTS
health    UP 200
report    Checking
slow    Checking
── PROGRESS
⠋ Checking 3 endpoints
1 / 3
33%
q cancel
```

**Chi tiết**

```text
API MONITOR • REPORT
── HISTORY
Total checks    3
Successful    2
Uptime    66.7%
Last error    HTTP 500
Esc back
```

### Mini lab

- Demo tea.Tick / message sau 1s, spinner tick, custom result message; xác nhận Update không block khi Cmd đang chạy.
- Mô phỏng batch kết quả; chỉ lên lịch batch sau khi batch trước hoàn thành; xử lý message cũ bằng batch ID.
- Tạo batch cũ hoàn tất sau khi đổi danh sách URL.

### Tự triển khai

- Refresh mỗi 10s sau kết thúc batch trước, r refresh khi idle; hiển thị health, status, last latency, uptime theo số lần check, loading và lỗi.
- Dùng Cmd chạy batch ngoài Update, trả immutable result/message; q hủy context và shutdown; không nhân worker mỗi tick.
- Bỏ message sai batch ID. Hiển thị min/mean/max/p95 của 20 lần thành công gần nhất theo endpoint, p95 lấy hạng làm tròn lên.

### Giao diện và đầu ra

- Bubble Tea Cmd, Msg, Init, Tick; Bubbles spinner/table/progress; Lip Gloss header, status chips, footer; loading/error/idle states. Bảng cập nhật từ Model, không từ goroutine.
- 80×24: bảng 65%, summary 35%; header trạng thái LIVE/CHECKING, footer refresh/cancel; khi hẹp xếp dọc.

### Nghiệm thu

- Không chồng batch, 3 concurrency; refresh manual không tạo batch kép.
- q hủy, không treo; uptime đúng (2/3=66.7%); spinner không làm UI đứng.
- Mẫu 1..20 ms cho 1/10.5/20/19 ms. Chưa có mẫu hiển thị —. Kết quả cũ không ghi đè batch mới.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
