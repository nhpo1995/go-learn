# Syllabus — Phase 01 · Go Language Foundation

## Mục đích

Kiểu dữ liệu, slice, map, con trỏ, interface và xử lý lỗi.

## Kiến thức đầu vào

Đã quen với biến, hàm và luồng điều khiển trong Java. Bắt đầu từ công cụ Go ở chương 1. Dùng [hồ sơ chung](../../LEARNING_PROGRESS.md) để tiếp tục nếu đã có bài làm.

## Mục tiêu đầu ra

Tự build và kiểm tra chương trình, giải thích dữ liệu dùng chung, chọn kiểu và cách truyền tham số, xử lý lỗi và kiểm thử một cây thư mục tĩnh.

## Tài liệu theo mục tiêu

Phase 01 dùng [*Learning Go*, ấn bản 2](https://www.oreilly.com/library/view/learning-go-2nd/9781098139285/) của Jon Bodner (O’Reilly Media, 2024) làm nguồn chính cho lý thuyết và bài tập cuối chương. Số trang dưới đây là số in trong sách.

Các nhóm tuần là lịch tham khảo của DevTree. Chọn từng hoạt động khi đã tới chương tương ứng trong PDF, kể cả khi các hoạt động trong cùng tuần nằm cách xa nhau trong sách.

| Tuần | Mục tiêu | Phần cần đọc |
| --- | --- | --- |
| 1 | Tạo Go module, build và kiểm tra mã | Ch. 1, phần cài Go và chương trình đầu tiên (tr. 1–7). |
| 1 | Điều phối build và giải thích phạm vi tương thích | Ch. 1, môi trường làm việc và Playground (tr. 8–12), Makefiles (tr. 12–13), compatibility và cập nhật (tr. 13–14), Exercises (tr. 14–15). |
| 1 | Dùng kiểu cơ bản, khai báo, kiểu tổng hợp và luồng điều khiển | Ch. 2, kiểu dựng sẵn và khai báo (tr. 17–33). Ch. 3, array, slice, chuỗi và rune, map, struct (tr. 37–64). Ch. 4, phạm vi biến, shadowing, `if`, `for` và `switch` (tr. 67–89). |
| 2 | Viết hàm, hiểu truyền theo giá trị và khi nào dùng con trỏ | Ch. 5, khai báo hàm, nhiều giá trị trả về, `defer` và truyền theo giá trị (các mục bắt đầu ở tr. 93, 96, 109 và 114). Ch. 6, con trỏ và tham số có thể làm thay đổi dữ liệu (tr. 119–129), hành vi của map và slice (từ tr. 131). |
| 2 | Dùng method, composition và interface | Ch. 7, kiểu và method (tr. 143–150), embedding cho composition (từ tr. 154), interface và `nil` (tr. 157–164). |
| 3 | Trả, bọc và kiểm tra lỗi | Ch. 9, xử lý lỗi cơ bản, bọc lỗi và kiểm tra bằng `errors.Is` / `errors.As` (các mục bắt đầu ở tr. 203, 210 và 214). |
| 3 | Tổ chức package và viết unit test | Ch. 10, quan hệ giữa repo, module và package (từ tr. 223) và cách xây dựng package (từ tr. 227). Ch. 15, kiểm thử cơ bản (từ tr. 371) và kiểm thử theo bảng (từ tr. 380). |

Sau mỗi nhóm nội dung, chọn bài trong phần *Exercises* cuối chương tương ứng để luyện lại mục tiêu vừa học.

## Module

### Chương 1 · Môi trường và chương trình đầu tiên

- Bài 1.1 dùng [tiêu chí về runtime và build](../../SYLLABUS.md#tiêu-chí-hoàn-thành-bài-11) và [bài thực hành hello](../../practice/hello/README.md). Mở [hồ sơ tiến độ](../../LEARNING_PROGRESS.md) để xác định phần cần giảng tiếp.
- Bài 1.2 học fmt, vet và semicolon insertion. [Bài 1.3](modules/README.md) học công cụ, compatibility và thực hành cuối chương. Tutor chia bài theo phiên 15–25 phút và đối chiếu toàn bộ chương trước khi xác nhận hoàn thành.

Các chương sau chọn hoạt động theo [roadmap](../../curriculum/roadmap.md) và [phương pháp học](../../curriculum/learning-method.md).

## Bài tập

[Danh sách con của thư mục](exercises/README.md) cho chương 2–4, bên cạnh bài tập cuối chương.

## Lab

[Quan sát chuỗi build và dữ liệu dùng chung](labs/README.md) ở bài 1.3 và chương 3.

## Mốc DevTree

[Static Directory Tree](project/README.md) dùng dữ liệu trong bộ nhớ, phát triển qua nhiều chương.

## Tiêu chí nghiệm thu

Đối chiếu [bốn ca của cây tĩnh](project/README.md#ca-nghiệm-thu) với đầu ra và lỗi thực tế.

## Đánh giá phase

[Bằng chứng bài 1.3, chương 1 và mốc sản phẩm](assessment/README.md). Đánh giá riêng từng cấp.
