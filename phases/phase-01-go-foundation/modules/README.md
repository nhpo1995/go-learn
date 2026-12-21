# Chương 1 · Từ mã nguồn tới chương trình chạy được

Dùng *Learning Go*, ấn bản 2, chương 1. Đọc [tiến độ](../../../LEARNING_PROGRESS.md) trước để chọn phần còn thiếu. Bài 1.1 và 1.2 đã có [mục tiêu và trang đọc](../../../SYLLABUS.md#điểm-bắt-đầu).

## Bài 1.3 · Makefile

**Mục tiêu.** Đọc được quan hệ phụ thuộc, dự đoán lệnh nào được thực thi và tự kiểm chứng trên máy. Nguồn chính là *Makefiles*, tr. 12–13 (PDF 36–37).

**Giảng trước khi hỏi.** Nếu từng dùng Maven, bạn đã quen việc gọi một lệnh để chạy nhiều bước. Với Makefile, hãy đọc các quan hệ mà người viết khai báo. Trong [Makefile của bạn](../../../practice/hello/Makefile), dòng `run: build` nghĩa là để chạy chương trình, Make phải xử lý mục tiêu `build` trước. Dòng thụt bằng tab bên dưới mới là lệnh chạy chương trình. Với cách chạy mặc định, bước phụ thuộc phải thành công thì Make mới thực hiện lệnh của mục tiêu đang chờ.

**Minh họa.** Gọi `make run` yêu cầu cả phần chuẩn bị cho `run`. Gọi riêng `make build` không yêu cầu bước chạy executable. Khi không ghi tên target, Makefile local chọn `run`. Trong ví dụ sách, mặc định là `build` và có thêm bước `fmt`.

**Kiểm tra sau phần giảng.** Dùng câu đang chờ nếu chưa có trả lời. Với `build: vet`, nếu `go vet .` trả mã lỗi thì bạn dự đoán lệnh nào sẽ xuất hiện khi gọi `make build`? Chờ dự đoán trước khi mở [lab](../labs/README.md). Nếu đã có câu trả lời, chuyển thẳng sang đối chiếu.

## Phần còn lại của bài 1.3

- Đối chiếu phần IDE và Playground, tr. 8–12 với hồ sơ. Giữ lựa chọn bỏ qua Playground của người học.
- Đọc *The Go Compatibility Promise* và *Staying Up-to-Date*, tr. 13–14. Giải thích phạm vi tương thích của mã nguồn, sự khác biệt với cờ công cụ và ảnh hưởng của cập nhật toolchain tới binary đã build. Cho người học tự giải thích một tình huống cập nhật, không cần đổi phiên bản trên máy.
- Đối chiếu *Exercises*, tr. 14–15. Bài 1 ghi lý do bỏ qua. Bài 2 kiểm chứng target `clean` trong lab. Bài 3 dùng lại bằng chứng format và build từ bài 1.2, chỉ bổ sung phần thiếu. Đánh giá riêng bài 1.3 và chương 1 theo [tiêu chí](../assessment/README.md).
