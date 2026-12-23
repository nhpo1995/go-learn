# Learning Go — Learning progress
Ngày khởi tạo: 2026-12-15
Revision: 14
Nguồn: Learning Go 2e, Jon Bodner

## Trạng thái
- Phase 1, chương 2 đang học. Bài 1.1 COMPLETED ngày 2026-12-15.
- Bài 1.2 COMPLETED ngày 2026-12-15. Bài 1.3 COMPLETED ngày 2026-12-23. Chương 1 COMPLETED ngày 2026-12-23, người học đã xác nhận. Chương hoàn thành: 1/16. Chương 2 IN_PROGRESS, bài 2.1 COMPLETED ngày 2026-12-23, bài 2.2 IN_PROGRESS. Chương 3–16 NOT_STARTED.
- Từ ngày 2026-12-24, chương 2 trở đi dùng số bài của web trong [bài soạn sẵn](phases/knowledge/02.json). "Bài 2.2" trước đó gộp bài 2.2 và 2.3 mới, kèm một phần bài 2.5. Chương 1 giữ số bài cũ.

## Nội dung tutor đã trình bày
Bài 1.1, trang in 1–4: môi trường Go, module/package, package main và hàm main, go mod init, go run và go build. Phần bổ sung gồm so sánh với Java và vai trò của runtime, GC trong executable.

Bài 1.2, trang 5–7: go fmt, tự chèn dấu chấm phẩy và phân tích lời gọi Printf bằng go vet.

Bài 1.3, trang 8–15: Makefile (target, phụ thuộc, .PHONY, clean), cam kết tương thích Go 1, cập nhật Go. Go Playground bỏ qua theo yêu cầu người học.

Bài 2.1, trang 17: zero value của int, float64, bool, string; so sánh với Java.

Bài 2.2 (literal, bool): đã giảng, giảng lại theo khung thống nhất ngày 2026-12-24.

Bài 2.3 (số nguyên, số thực, overflow): đã trình bày số nguyên và số thực theo cách chia cũ. Chưa giảng toán tử bit. Cần giảng lại theo khung.

Bài 2.5 (ép kiểu, chia số): đã trình bày sơ bộ. Cần giảng lại theo khung khi tới bài.

## Người học đã thể hiện
- Giải thích cả go run và go build đều biên dịch. Giải thích đúng GC vẫn hoạt động trên máy đích vì executable đã kèm Go runtime.
- Tạo module example.com/hello và chương trình dùng fmt.Println. Có thể xem [mã nguồn](practice/hello/main.go), [module](practice/hello/go.mod) và [kết quả người học ghi](practice/hello/README.md).
- Người học ghi go version go1.27.5 windows/amd64, chạy go run ., build bằng go build . và chạy .\hello.exe. Hai lần chạy đều in Hello, World!. Tutor đã đối chiếu README, mã nguồn, go.mod và sự hiện diện của hello.exe.

- Bài 1.2: đã quan sát định dạng, tái hiện lỗi xuống dòng sau chuỗi và xác nhận build được khi thêm dấu phẩy cuối. Đọc đúng chẩn đoán thiếu đối số %s, tự đưa ra cách sửa và báo đã pass.

- Bài 1.3 (2026-12-17): sau phần giảng về phụ thuộc trong Makefile, người học dự đoán đúng `go build .` sẽ không chạy nếu `go vet .` trả mã lỗi, vì `build` phụ thuộc vào `vet`. Chưa có kết quả chạy lab.

- Ngày 2026-12-21, người học ôn nhanh bài 1.1–1.3. Sau ví dụ, chọn đúng `go version ./run` để đọc phiên bản Go dùng để build file. Giải thích đúng khi vet lỗi, Make dừng trước lệnh build nên chưa tạo binary mới.
- Log người học gửi từ Ubuntu (`~/workspace/learn/GO/test`) cho thấy `make run` chạy qua `go vet .` và `go build -o run`, sau đó lỗi khi gọi `/run`. Tutor đã hướng dẫn đổi thành `./run`. Chưa có log sau sửa hoặc kết quả chạy `clean`.

- Bài 1.3 (2026-12-23), lab trên Windows tại [bản sao riêng](practice/labs/makefile-1-3/), theo log người học gửi:
  - Dự đoán đúng hello.exe không đổi khi vet lỗi. `make build` thiếu đối số: báo lỗi tại main.go:6:31, mã thoát 2, hello.exe giữ giờ 15:23:45. Sau khi sửa: chạy vet rồi build, mã thoát 0, giờ file đổi thành 15:35:13.
  - Tự thêm target `clean` và khai báo trong .PHONY tại [Makefile](practice/labs/makefile-1-3/Makefile). Lần đầu để nhầm cờ `-n` nên chưa xóa file, sửa sau khi được gợi ý. Sau đó `make clean` xóa binary, giữ mã nguồn, và build lại được.
  - Giải thích đúng cập nhật Go trên server không vá file đã build vì chưa build lại.
  - Chỉ đúng script CI dùng flag của lệnh go cần kiểm tra kỹ hơn khi nâng cấp, vì flag nằm ngoài cam kết tương thích.
- Bài tập cuối chương 1: bài 1 (Playground) bỏ qua theo yêu cầu người học. Bài 2 đã làm. Bài 3 đã thử ở bài 1.2. Riêng việc go fmt gộp nhiều dòng trống còn một là do tutor chạy và trình bày, người học chưa dự đoán.
- Bài 2.1 (2026-12-23): ban đầu đoán int và bool chưa gán in ra nil. Sau khi giảng lại, dự đoán đúng cả bốn kết quả với biến int cấp package và float64, bool, string trong hàm: 3, 1.5, false, true. Chưa tự giải thích vì sao `note == ""` là true.

## Điểm cần ôn
- .PHONY: người học nói đúng rằng khi không có file trùng tên thì lệnh vẫn chạy, nhưng chưa rõ nguyên nhân. Tutor đã giải thích Make coi target là file cần tạo và so sánh giờ sửa file. Chưa có câu trả lời xác nhận đã hiểu. Hỏi lại tình huống: dự án có thư mục `test`, target `test` không khai báo .PHONY, `make test` có chạy không và vì sao?

## Điểm tiếp tục
Bài 2.2 đã giảng, chờ người học làm hai câu. Chưa có bằng chứng cho bài 2.2.
- Dự đoán: với n = 10, `n != 0 && 10/n > 1` in gì, vì sao?
- Tự code: in true nếu total / count lớn hơn 3, không panic khi count = 0. Thử total = 10 với count bằng 0 và 2.

Sau đó sang bài 2.3. Chỉ chuyển bài khi người học xác nhận. Để dành cho bài 2.5: so sánh `float64(total) / float64(count)` với `float64(total / count)` khi total = 7, count = 2.

## Lịch ôn
- Bài 1.1 và 1.2: đã gộp ôn các mốc +1 và +3 ngày 2026-12-21. Mốc +7 (hẹn 2026-12-22) ôn ngày 2026-12-23: giải thích đúng lỗi do Go tự chèn dấu chấm phẩy và cách sửa; phần 1.1 chỉ ôn qua câu hỏi về file đã build khi cập nhật Go. Mốc tiếp theo: 2026-12-29 (+14), 2027-01-14 (+30).
- Bài 2.1: 2026-12-24 (+1), 2026-12-26 (+3), 2026-12-30 (+7), 2027-01-06 (+14), 2027-01-22 (+30).
- Bài 1.3: 2026-12-24 (+1), 2026-12-26 (+3), 2026-12-30 (+7), 2027-01-06 (+14), 2027-01-22 (+30).

## Lịch sử
- 2026-12-15: thống nhất học kết hợp đọc bài giảng và tutor tương tác, bắt đầu bài 1.1.
- 2026-12-15: hoàn thành bài 1.1 sau phần giải thích runtime và bài thực hành.
- 2026-12-23: hoàn thành bài 1.3 và lab Makefile, ôn mốc +7 của bài 1.1 và 1.2.
- 2026-12-23: người học đồng ý đóng chương 1 (bỏ qua Playground), bắt đầu chương 2.
- 2026-12-23: hoàn thành bài 2.1.
- 2026-12-24: thống nhất khung giảng, dùng bài soạn sẵn làm giáo án và đổi số bài chương 2 theo web.
