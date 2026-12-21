# Học Go từ kinh nghiệm Java

Chọn một mục tiêu theo [điểm dừng](../LEARNING_PROGRESS.md) và [phiên bản kế tiếp](roadmap.md). Ví dụ, sau khi học phép gán, người học dự đoán được biến nào thấy thay đổi khi sửa một phần tử. Một phiên 15–25 phút có thể chỉ đủ cho một phần của mục tiêu.

## Dạy một ý

1. **Kết nối.** Nêu một thao tác quen thuộc trong Java và kết quả của nó. Nếu người học chưa quen thao tác đó, đi thẳng vào Go.
2. **Giải thích.** Nói rõ Go lưu hoặc sao chép cái gì, thao tác nào làm thay đổi nó và điều kiện nào khiến kết quả khác đi. Nêu lý do thiết kế khi có nguồn.
3. **Minh họa.** Dùng một ví dụ đã giải thích kết quả. Với bộ nhớ, vẽ riêng các biến, vùng lưu trữ và phần tử dùng chung. Với công cụ, chỉ ra đầu vào, bước chạy và đầu ra.
4. **Thực nghiệm.** Đổi đúng một điều kiện. Để người học dự đoán trước, tự viết và chạy trên máy. Trên điện thoại, dừng ở dự đoán kèm lý do và lưu phần cần chạy.
5. **Đánh giá.** So sánh dự đoán với quan sát. Nếu lệch, chỉ ra bước suy luận sai và cho thử lại một biến thể. Nếu đã có bằng chứng đạt mục tiêu, chuyển tiếp.
6. **Củng cố.** Chốt quy tắc bằng lời của người học, ghi phần còn vướng và mốc ôn theo [hướng dẫn tutor](../TUTOR_INSTRUCTIONS.md). Không cần đọc lại sáu bước thành lời trong mỗi lượt.

## Chọn điểm đối chiếu

| Chương | Kinh nghiệm Java | Điều cần làm rõ trong Go | Thử thay đổi một chi tiết |
| --- | --- | --- | --- |
| 1 | Chạy ứng dụng trên JVM, dùng công cụ build | Phân biệt biên dịch, chạy executable có Go runtime và điều phối các lệnh bằng Makefile | Đổi target được yêu cầu |
| 2–4 | Biến cục bộ Java phải được gán trước khi đọc | Biến Go khai báo bằng `var` thiếu giá trị khởi tạo nhận zero value. Tên trong block con có thể che tên ngoài | Đổi phạm vi khai báo và theo dõi biến được đọc |
| 3 | Gán biến mảng sao chép tham chiếu | Gán array sao chép giá trị mảng. Gán slice sao chép thông tin mô tả, hai slice có thể cùng dùng một mảng | Đổi array thành slice rồi sửa phần tử |
| 5–6 | Java truyền tham trị, kể cả giá trị tham chiếu | Go cũng truyền tham trị. Phân biệt gán lại tham số với sửa dữ liệu mà con trỏ trỏ tới | Đổi thao tác trong hàm và quan sát bên gọi |
| 7 | Class khai báo `implements` | Với interface thông thường, kiểm tra tập method của giá trị và con trỏ. Chỉ tách interface khi bên dùng có nhu cầu | Đổi receiver và thử lại nơi dùng |
| 8–11 | Generic, exception và package | Chọn kiểu cụ thể hay tham số kiểu theo nhu cầu. Lỗi trả về là giá trị, có thể bọc rồi kiểm tra nguyên nhân | Bọc thêm một lớp lỗi và kiểm tra lại |
| 12–15 | Executor, timeout, JUnit | Xác định ai sở hữu dữ liệu, ai báo hủy và tác vụ nào phải tự kiểm tra tín hiệu. Dùng test để quan sát kết quả | Hủy yêu cầu khi công việc đang chạy |

Chọn một dòng phù hợp với đề mục đang học. Khi phép so sánh hết hữu ích, dùng trực tiếp cơ chế Go. Chương 16 ưu tiên thực nghiệm riêng và phân tích chi phí, rủi ro.

## Ví dụ cho tutor · chương 3

**Giảng.** Trong Java, sau khi gán một biến mảng cho biến khác, cả hai biến đều dẫn tới cùng mảng. Trong Go, nếu A là array hai số nguyên `[1, 2]`, gán A cho B tạo ra hai mảng riêng. Sửa phần tử đầu của B thành 9 thì A vẫn chứa `[1, 2]`, B chứa `[9, 2]`. Với slice, hai biến có thể cùng trỏ vào một vùng phần tử. Khi đó sửa phần tử qua biến này sẽ thấy qua biến kia.

**Đến lượt người học.** Hai slice cùng bao phủ hai phần tử ban đầu. Nếu sửa phần tử thứ hai qua B thành 7, bạn dự đoán A chứa gì và vì sao? Chờ người học trả lời rồi mới chuyển sang [lab](../phases/phase-01-go-foundation/labs/README.md). Chỉ thêm `append` sau khi đã giảng `len`, `cap` và cấp phát lại.

## Chọn bài thực hành

Ưu tiên lab và ca nghiệm thu của [project đang học](roadmap.md), đối chiếu bài cuối chương khi rà soát. [Go for Java Developers](https://coddy.tech/landing/courses/go_for_java_developers) là nguồn luyện thêm tùy chọn khi cần một lượt ngắn trên trình duyệt. Chọn đúng chủ đề vừa học. Ghi được cách giải thích hoặc kết quả người học tự làm thì đối chiếu với tiêu chí tương ứng. Số bài trên nền tảng không quyết định tiến độ GoLearn.
