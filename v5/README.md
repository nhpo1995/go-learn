# GoLearn V6.1 · Tự học theo chương hoặc dự án

**Học trên nhiều máy** bằng `.\start.ps1` từ gốc repo. Xem [cài đặt Auto Sync, chuyển dữ liệu lần đầu và xử lý xung đột](../README.md#v61--học-trên-nhiều-máy-bằng-auto-sync). Các hướng dẫn lưu cục bộ và xuất JSON bên dưới dành cho bản HTML mở trực tiếp hoặc sao lưu dự phòng.

[Mở V6](dist/index.html) · [116 bài kiến thức và 16 bài ôn](dist/index.html#book) · [36 phiên bản dự án](dist/index.html#projects) · [Bài 1.3 đang học](dist/index.html#make)

Dùng lại thư mục v5 và đường dẫn file cũ để không chuyển nơi lưu dữ liệu trình duyệt. Từ thư mục v5, chạy `npm ci` nếu chưa cài thư viện rồi `npm run build`. HTML offline nằm ở dist/index.html. Tệp build không được theo dõi trong Git. Chạy `npm run dev` để phát triển. Origin của dev server có vùng lưu riêng.

- **Theo stage** học các khái niệm trước khi mở bài dự án tương ứng. **16 chương** đi theo thứ tự sách và kết thúc mỗi chương bằng ba bài tập cùng phần giải thích của bạn. **Project** mở thẳng đề bài, liên kết kiến thức đầu vào, mockup, tiêu chí nghiệm thu và review.
- Trong bài kiến thức, đọc cơ chế, thử từng bước, dự đoán rồi tải probe.go. Dùng Go 1.27 trong thư mục riêng. Sửa practice.go và tải cùng practice_test.go. Lệnh test trong bài chỉ so stdout một ca. Thử thêm biến thể, giải thích vì sao và ghi bằng chứng thực tế.
- Bản nháp, quiz, log và ghi chú V6 được lưu theo ID của bài. Học cùng bài từ hai lộ trình vẫn dùng cùng bản nháp. Xuất JSON từng bài trước khi đổi máy hoặc trình duyệt. Không đưa log riêng tư vào nơi công khai. Không nhập JSON V5 vào bài V6.
- Bài dự án và phòng lab V5 có đường dẫn riêng. Mở lại bài V5 từ phần Bối cảnh để dùng dữ liệu cũ. Mọi dấu đã xem chỉ dùng cho tự học. Phải có bằng chứng trước khi cập nhật hồ sơ chính thức.
- Đọc [bảng đối chiếu nguồn](../phases/knowledge/README.md) và [giới hạn review](REVIEW.md). Một số công cụ ngoài sách cần cài thêm, tài liệu trực tuyến cần mạng.

## Một lượt tự học

Mở **Cách tự học không cần AI tutor** ở trang đầu. Dùng chế độ **Tự học** cho lần đầu và **Thử thách** để quay lại phần tự code khi ôn.

1. Dành 15–25 phút cho một lượt. Dự đoán trước khi chạy. Mở **Đối chiếu sau khi thử** để xác định bước đầu tiên khác với dự đoán. Khi có **Kiểm chứng trực tiếp trên Go**, chạy riêng file tải kèm và đọc cả log. Nếu thấy SKIP, ghi rõ điều kiện còn thiếu.
2. Trong **Tự code**, dùng **Khi kết quả khác dự đoán** nếu bị kẹt. Giữ đúng tên hai file tải về và dùng lệnh test trên trang. Nếu giữ cả probe.go và practice.go trong cùng thư mục, chạy `go run .` có thể gặp lỗi trùng hàm main.
3. Trong **Quiz và ôn**, trả lời tình huống mới rồi mở **Đối chiếu lập luận**. Tự so điều kiện, cơ chế và kết quả. Nếu chỉ đoán đúng, ghi lại câu hỏi để làm lại vào ngày hôm sau. Ôn tiếp sau 3, 7, 14 và 30 ngày.
4. Chuyển sang phiên bản project tương ứng khi tự giải thích được và tự làm được một ca khác. Thực hiện từng ca nghiệm thu trên sản phẩm, ghi lệnh và kết quả thực tế. Lưu vị trí dừng trong ghi chú rồi xuất JSON.

## Kiểm tra khi biên soạn

Chạy từ gốc repo sau khi đọc các file Go cần thực thi. Cần Python, PyMuPDF cho --pdf, Go cho --go, Playwright và Chrome cho trình duyệt.

```powershell
python .agents/skills/golearn-v5/scripts/check_v6.py --pdf --go
python .agents/skills/golearn-v5/scripts/browser_v6.py
python .agents/skills/golearn-v5/scripts/check_v5.py
```

Dùng `$golearn-v5` cho V6, tên cũ được giữ để các lệnh trước đây vẫn dùng được.

---

# GoLearn V5 · 11 stage, 36 phiên bản

34 phiên bản bắt buộc và 2 tùy chọn. Mở [index.html](dist/index.html) sau khi build. Toàn bộ font, JavaScript và CSS nằm trong file này. Dùng cùng đường dẫn và trình duyệt để tiếp tục. Nếu chuyển sang địa chỉ khác, xuất JSON trước rồi nhập lại. Chỉ nhập bản sao của bạn, vì có thể chứa ghi chú và log cá nhân.

- **Tự học** mở mục tiêu và mockup của bài mới. Học từ đầu bằng mục Đọc Makefile hoặc vào thẳng lab theo điểm dừng của bài 1.3.
- **Thử thách** mở thẳng nhiệm vụ và bản nháp, có gợi ý từng mức.
- **Cùng tutor** tạo lời nhắn để sao chép. Không gọi dịch vụ AI.
- Mục đã xem, câu kiểm tra, bài tự giải thích và log lưu riêng trong IndexedDB. Bản thử không cập nhật hồ sơ hoặc lịch ôn. Kiểm tra chuỗi lệnh chỉ phân tích văn bản. Chạy thật trong PowerShell trên bản sao lab.
- Riêng bài 1.3 dùng Learning Go 2e, chương 1 tr. 12–15. Mẫu local trong src/content.ts là ảnh chụp nội dung Makefile trước lab. So sánh file thực tế khi dạy lại.

## Chọn bài

| Stage | Phiên bản |
| --- | --- |
| 00 · Hello CLI | [V0.1 · Chạy và build](dist/index.html#hello-0.1) · [V0.2 · Bài 1.3 · Makefile](dist/index.html#make) · [V1.0 · Nhận đầu vào](dist/index.html#input) |
| 01 · Developer Utility CLI | [V0.1 · Byte và KiB](dist/index.html#utility-0.1) · [V1.0 · Menu và thời gian](dist/index.html#utility-1.0) |
| 02 · Expense Tracker | [V0.1 · Thêm và liệt kê](dist/index.html#expense-0.1) · [V0.2 · Sửa, xóa, tìm kiếm](dist/index.html#expense-0.2) · [V1.0 · Bảng và thống kê](dist/index.html#expense-1.0) |
| 03 · Task Manager | [V0.1 · CLI command + domain](dist/index.html#task-0.1) · [V0.2 · Lưu JSON](dist/index.html#task-0.2) · [V0.3 · Event loop & list](dist/index.html#task-0.3) · [V1.0 · Form, filter & delete](dist/index.html#task-1.0) |
| 04 · DevTree · Disk Analyzer | [V0.0 · Cây tĩnh và tìm kiếm](dist/index.html#devtree-0.0) · [V0.1 · Quét một tầng](dist/index.html#devtree-0.1) · [V0.2 · Quét cây thư mục](dist/index.html#devtree-0.2) · [V1.0 · Navigation & responsive panels](dist/index.html#devtree-1.0) |
| 05 · API Monitor | [V0.1 · HTTP tuần tự](dist/index.html#monitor-0.1) · [V0.2 · Worker pool & cancellation](dist/index.html#monitor-0.2) · [V1.0 · Realtime dashboard](dist/index.html#monitor-1.0) |
| 06 · Task Management API | [V0.1 · HTTP contract](dist/index.html#api-0.1) · [V0.2 · SQLite và truy vấn](dist/index.html#api-0.2) · [V0.3 · Transaction và xung đột](dist/index.html#api-0.3) · [V1.0 · TUI client (tùy chọn)](dist/index.html#api-1.0) |
| 07 · Live DevTree | [V0.1 · Baseline và profiling](dist/index.html#live-0.1) · [V0.2 · Quét có thể hủy](dist/index.html#live-0.2) · [V1.0 · Theo dõi thay đổi](dist/index.html#live-1.0) |
| 08 · Git Worktree Manager | [V0.1 · Đọc worktree](dist/index.html#git-0.1) · [V0.2 · Status & background refresh](dist/index.html#git-0.2) · [V0.3 · TUI nhiều panel](dist/index.html#git-0.3) · [V1.0 · Form tạo worktree (tùy chọn)](dist/index.html#git-1.0) |
| 09 · Developer Workspace Manager | [V0.1 · Workspace và subprocess](dist/index.html#workspace-0.1) · [V0.2 · Phiên terminal](dist/index.html#workspace-0.2) · [V1.0 · Tích hợp và phục hồi](dist/index.html#workspace-1.0) |
| 10 · Product Release | [V0.1 · Module và CI](dist/index.html#release-0.1) · [V0.2 · Lab riêng · Reflect, unsafe và cgo](dist/index.html#release-0.2) · [V1.0 · Đóng gói và smoke test](dist/index.html#release-1.0) |

## Quy trình tự học

- Hai bài Makefile và Nhận đầu vào giữ giao diện, địa chỉ và khóa lưu cũ. 34 bài còn lại dùng sáu mục từ Đích đến đến Tự đánh giá. Bài Chạy và build dành cho ôn tập nếu đã có bằng chứng.
- Chọn một lượt 15–25 phút. Đổi điều kiện ở sơ đồ, dự đoán hai bản A/B rồi chạy từng file với Go. Ô so sánh stdout chỉ đối chiếu văn bản. Học offline sau build, các liên kết tài liệu bổ sung và việc cài thư viện có thể cần mạng.
- Mỗi bài dùng một thư mục thử mới. Giữ nguyên tên probe0.go, probe1.go, answer.go, check_test.go. Chạy từng file theo lệnh trong bài, tránh build cả thư mục có hai main. Tách thư mục sản phẩm khỏi lab.
- Test chỉ chấm hàm nhỏ theo quy ước đã nêu. Dùng các ca nghiệm thu riêng để đánh giá sản phẩm. Cuối stage xem các đề mục và bài tập sách. Bài cuối có danh sách cả 16 chương. Ghi mốc chưa kiểm chứng khi chưa chạy được môi trường thật.

## Hello CLI V1.0 · Nhận đầu vào

Mở [bài mới](dist/index.html#input) hoặc chọn **V1.0 · Nhập tên** trên thanh đầu trang. Mỗi bài có khóa lưu riêng, JSON của bài này không ghi đè bài kia. Mở lại cùng địa chỉ để tiếp tục từng bài.

- Đối chiếu [đề bài](../phases/projects/00-hello.md) với Learning Go 2e, chương 2, 4, 5 và 9. Phần Scanner dựa trên tài liệu chuẩn của Go.
- Thử luồng nhập, làm mini lab trong module riêng, tự viết chương trình rồi tải [bộ test](hello_input_test.go) vào cạnh main.go. Chạy lệnh trong mục Nghiệm thu. Nếu trình duyệt đổi tên file tải lại, chỉ giữ một bản có tên hello_input_test.go.
- Quy ước riêng cho bộ test là in “Tên: ” có một dấu cách cuối trước mỗi lần đọc. Khi hết dữ liệu bình thường, giữ lời nhắc cuối và thoát thành công. Test không kiểm tra được vị trí tách hàm, cần tự review.

## Phát triển

Trong thư mục v5 chạy `npm ci` rồi `npm run dev` để phát triển hoặc `npm run build` để kiểm tra TypeScript và tạo bản HTML offline. Đầu ra nằm trong dist, không theo dõi trong Git. Bản build đọc trực tiếp đề bài từ phases/projects và nội dung từng phiên bản từ src/lessons. Sau khi thay đổi nguồn, build lại để cập nhật file offline.

## Biên soạn và review

Dùng [$golearn-v5](../.agents/skills/golearn-v5/SKILL.md) cho từng phiên bản. Có thể gọi như sau.

- `$golearn-v5 Rà soát và mở rộng Developer Utility CLI V0.1 · Byte và KiB, giữ nguyên tiến độ học.`
- `$golearn-v5 Chỉ review nội dung và minh họa của Hello CLI V1.0, không sửa file.`

[Quy trình review](REVIEW.md) áp dụng cho mọi bài. Sau khi build, chạy từ gốc repo `python .agents/skills/golearn-v5/scripts/check_v5.py` nếu có Playwright Python và Chrome. Kiểm tra tự động không thay thế review nội dung.

Sau khi build, chạy thêm `python v5/check_lessons.py` từ gốc repo với Go, Chrome và Playwright. Script tải các ví dụ từ trang, so stdout và thử bộ test với hàm trả kết quả cố định. Chỉ chạy trên nguồn đã review vì script thực thi code Go tải từ bản build cục bộ.
