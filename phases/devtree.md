# DevTree qua 16 chương

DevTree hiển thị cây thư mục cho lập trình viên. Dùng cùng một cây mẫu từ những bài đầu để luyện biểu diễn dữ liệu, tìm kiếm, xử lý lỗi và phục vụ dữ liệu qua HTTP. Khi chưa học filesystem, nhập dữ liệu trực tiếp trong bài thực hành. Bản CLI và TUI về sau dùng lại các thao tác trên cây.

Đây là tài liệu đối chiếu năng lực và bài bổ sung cho [roadmap V4](../curriculum/roadmap.md). Bảng dưới là đề xuất thực hành của tutor dựa trên *Learning Go*, ấn bản 2, Jon Bodner, O’Reilly, 2024. Số trang là trang in. Không cần hoàn thành một phase mới được học chương tiếp theo. Nếu sản phẩm chưa sẵn sàng, thử trên dữ liệu mẫu trong [practice](../practice/) rồi dùng lại bằng chứng khi tích hợp.

## Từ chương sách đến bài tự làm

| Chương và phần đọc | Việc tự làm | Kết quả cần quan sát |
| --- | --- | --- |
| 1 · Build và Makefiles, tr. 1–15 | Dùng lại [hello](../practice/hello/) để kiểm tra quy trình build | Phân biệt lệnh build, chạy và kiểm tra mã. Chưa cần tạo module thứ hai |
| 2 · Zero value và khai báo, tr. 17–33 | Biểu diễn tên, cờ thư mục và kích thước của một mục | Giải thích khi nào số 0 chưa đủ để phân biệt file rỗng với thư mục |
| 3 · Slice, map và struct, tr. 37–64 | Lưu danh sách con của thư mục gốc, thử sao chép và sửa | Xác định dữ liệu nào dùng chung, giữ thứ tự hiển thị theo đầu vào |
| 4 · Scope và vòng lặp, tr. 67–89 | In danh sách một cấp, đếm riêng thư mục | Dữ liệu mẫu có một thư mục con trực tiếp. Danh sách rỗng cho số đếm 0 |
| 5 · Hàm, tr. 93–115 | Tách việc tạo dòng hiển thị khỏi việc in | Cùng đầu vào cho cùng dòng, gọi hai lần không tích lũy kết quả cũ |
| 6 · Con trỏ và mutation, tr. 119–135 | Thử đổi tên một mục qua hàm | Chỉ ra phiên bản làm thay đổi dữ liệu ở bên gọi và giải thích lý do |
| 7 · Method, composition và interface, tr. 143–164 | Mở rộng thành cây lồng nhau. Cân nhắc kiểu cụ thể hoặc interface nhỏ cho nơi nhận kết quả | Hiển thị [cây mẫu](phase-01-go-foundation/project/README.md) và giải thích lựa chọn receiver |
| 8 · Generics, tr. 181–201 | Thử cùng một thao tác lọc trên hai kiểu dữ liệu trong lab | So sánh bản cụ thể và bản generic, chỉ giữ phần trừu tượng có ích |
| 9 · Errors, tr. 203–218 | Báo lỗi khi tên rỗng, thêm ngữ cảnh khi trả lỗi lên trên | Phân biệt lỗi dữ liệu với thư mục rỗng hợp lệ, kiểm tra được nguyên nhân |
| 10 · Module và package, tr. 223–239 | Tách xử lý cây khỏi chương trình gọi | Dùng chức năng xử lý cây mà không cần khởi động CLI |
| 11 · Tooling, tr. 263–286 | Chuẩn hóa cách kiểm tra và build công cụ | Từ mã nguồn, tái tạo được binary và đọc thông tin build |
| 12 · Goroutine và channel, tr. 289–317 | Xử lý một số nhánh độc lập với số tác vụ đồng thời có giới hạn | Đối chiếu kết quả với bản tuần tự, giải thích cách dừng khi hết việc hoặc có lỗi |
| 13 · JSON và HTTP, tr. 327–344 | Viết client và server cho [bài backend](#bài-backend-dùng-lại-cây-mẫu) bằng thư viện chuẩn | Quan sát mã HTTP và nội dung JSON từ client |
| 14 · Cancellation và deadline, tr. 358–368 | Truyền tín hiệu hủy từ request tới tác vụ xử lý cây | Chứng minh tác vụ kết thúc khi hủy và request sau vẫn chạy được |
| 15 · Table tests, benchmark, httptest và race detector, tr. 380–407 | Tự động hóa các ca đã thử, đo một thao tác với hai cỡ cây, kiểm tra phần đồng thời | Lưu kết quả test, điều kiện đo và nhận xét. Ghi rõ nếu môi trường chưa chạy được race detector |
| 16 · Reflect, unsafe và cgo, tr. 409–438 | Làm thực nghiệm riêng theo sách, so sánh với cách biểu diễn và đọc dữ liệu cây hiện có | Giải thích chi phí và rủi ro từng kỹ thuật trước khi cân nhắc đưa vào sản phẩm |

## Bài backend dùng lại cây mẫu

Chia theo chương 13–15, mỗi lượt thử một ca. Dùng cây tĩnh đã hợp lệ. Nếu chưa có bộ tìm kiếm, dùng tập dữ liệu cố định. Đây là lab học HTTP, không yêu cầu chạy dịch vụ để dùng DevTree CLI.

- **Đọc cây.** `GET /tree` trả 200 và JSON có tên gốc `demo`, hai mục con trực tiếp `src` và `README.md` theo thứ tự. Trong `src` có `main.go`. Client giải mã và đối chiếu các tên này.
- **Tìm theo tên.** `GET /search?name=main.go` trả 200 và danh sách một đường dẫn `demo/src/main.go`. Tên hợp lệ không tồn tại trả 200 cùng danh sách rỗng. Thiếu tham số hoặc tên rỗng trả 400 kèm thông báo lỗi.
- **Hủy tìm kiếm.** Dùng tác vụ thử có tín hiệu bắt đầu và kết thúc. Hủy request sau khi nhận tín hiệu bắt đầu, quan sát tác vụ thoát trong thời hạn kiểm tra. Phân biệt client ngừng chờ với server thực sự dừng xử lý.
- **Kiểm thử.** Chạy các ca HTTP bằng `httptest`, kiểm tra độc lập thao tác trên cây bằng bảng dữ liệu và chạy lại với hai yêu cầu đồng thời. Đối chiếu kết quả và các lỗi phát hiện được.

## Đối chiếu tám mốc sản phẩm

Dùng [roadmap](../curriculum/roadmap.md) để xác định kiến thức đầu vào và [tiêu chí đánh giá](../curriculum/assessment-rubric.md) để ghi nhận. Mỗi dòng sau là một ca kiểm tra tiêu biểu, chưa thay thế đề bài và nghiệm thu chi tiết từng phase.

| Phase | Tình huống quan sát trên DevTree |
| --- | --- |
| 01 · Static Directory Tree | [Cây mẫu, thư mục rỗng và dữ liệu lỗi](phase-01-go-foundation/project/README.md) |
| 02 · Searchable Tree Engine | Tìm hai file trùng tên ở hai nhánh, trả đúng cả hai đường dẫn và giải thích chi phí duyệt |
| 03 · DevTree CLI | So sánh đầu ra, luồng lỗi và mã thoát giữa một lệnh hợp lệ và một flag sai |
| 04 · System Explorer | Đọc thư mục thử trên đĩa, báo đúng đường dẫn khi một mục biến mất trong lúc đọc |
| 05 · Live Directory Tree | Cập nhật khi thêm file, hủy theo dõi rồi xác nhận không còn tác vụ chờ |
| 06 · Interactive Explorer | Mở và thu nhánh, kiểm tra lựa chọn còn hợp lệ sau khi thu |
| 07 · Workspace Manager | Mở terminal tại thư mục chọn, đổi kích thước, đóng phiên rồi quay lại cây |
| 08 · DevTree V1.0 | Chạy bản đóng gói trên môi trường đích và kiểm tra lại các luồng chính |
