# Learning Go — Learning progress
Ngày khởi tạo: 2026-12-15
Revision: 7
Nguồn: Learning Go 2e, Jon Bodner

## Trạng thái
- Phase 1, chương 1 đang học. Bài 1.1 COMPLETED ngày 2026-12-15.
- Bài 1.2 COMPLETED ngày 2026-12-15. Bài 1.3 IN_PROGRESS. Chương hoàn thành: 0/16. Chương 2–16 NOT_STARTED.

## Nội dung tutor đã trình bày
Bài 1.1, trang in 1–4: môi trường Go, module/package, package main và hàm main, go mod init, go run và go build. Phần bổ sung gồm so sánh với Java và vai trò của runtime, GC trong executable.

Bài 1.2, trang 5–7: go fmt, tự chèn dấu chấm phẩy và phân tích lời gọi Printf bằng go vet.

## Người học đã thể hiện
- Giải thích cả go run và go build đều biên dịch. Giải thích đúng GC vẫn hoạt động trên máy đích vì executable đã kèm Go runtime.
- Tạo module example.com/hello và chương trình dùng fmt.Println. Có thể xem [mã nguồn](practice/hello/main.go), [module](practice/hello/go.mod) và [kết quả người học ghi](practice/hello/README.md).
- Người học ghi go version go1.27.5 windows/amd64, chạy go run ., build bằng go build . và chạy .\hello.exe. Hai lần chạy đều in Hello, World!. Tutor đã đối chiếu README, mã nguồn, go.mod và sự hiện diện của hello.exe.

- Bài 1.2: đã quan sát định dạng, tái hiện lỗi xuống dòng sau chuỗi và xác nhận build được khi thêm dấu phẩy cuối. Đọc đúng chẩn đoán thiếu đối số %s, tự đưa ra cách sửa và báo đã pass.

- Bài 1.3 (2026-12-17): sau phần giảng về phụ thuộc trong Makefile, người học dự đoán đúng `go build .` sẽ không chạy nếu `go vet .` trả mã lỗi, vì `build` phụ thuộc vào `vet`. Chưa có kết quả chạy lab.

- Ngày 2026-12-21, người học ôn nhanh bài 1.1–1.3. Sau ví dụ, chọn đúng `go version ./run` để đọc phiên bản Go dùng để build file. Giải thích đúng khi vet lỗi, Make dừng trước lệnh build nên chưa tạo binary mới.
- Log người học gửi từ Ubuntu (`~/workspace/learn/GO/test`) cho thấy `make run` chạy qua `go vet .` và `go build -o run`, sau đó lỗi khi gọi `/run`. Tutor đã hướng dẫn đổi thành `./run`. Chưa có log sau sửa hoặc kết quả chạy `clean`.

## Điểm tiếp tục
Bài 1.3: người học nhận ra any trong chữ ký Printf. Tutor đã giải thích ...any. Bỏ qua Go Playground theo yêu cầu người học. Đang học Makefiles (trang 12–13). Tiếp tục [lab kiểm tra chuỗi build](phases/phase-01-go-foundation/labs/README.md) trên [bản sao riêng](practice/labs/makefile-1-3/). Chờ người học đối chiếu hai lần `make build` trước và sau khi sửa lỗi thiếu đối số, rồi thực hành target `clean`.

## Lịch ôn bài 1.1 và 1.2
Đã gộp ôn các mốc +1 và +3 ngày 2026-12-21, kết quả ghi ở trên. Các mốc tiếp theo: 2026-12-22 (+7), 2026-12-29 (+14), 2027-01-14 (+30).

## Lịch sử
- 2026-12-15: thống nhất học kết hợp đọc bài giảng và tutor tương tác, bắt đầu bài 1.1.
- 2026-12-15: hoàn thành bài 1.1 sau phần giải thích runtime và bài thực hành.


