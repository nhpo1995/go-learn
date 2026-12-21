# Go Systems & Tools Engineering

[V6 · Học theo chương hoặc theo dự án](v5/README.md) · [Quy trình review](v5/REVIEW.md)

Học qua **11 stage, 34 phiên bản bắt buộc và 2 phiên bản tùy chọn**. Từ CLI đầu tiên đến công cụ quản lý workspace có Git, cây thư mục sống và terminal.

- [Mở V6 sau khi build](v5/dist/index.html) · [Kiến thức](v5/dist/index.html#book) · [Project](v5/dist/index.html#projects) · [Đối chiếu 16 chương](phases/knowledge/README.md).
- [Mở roadmap V4](go-lab-roadmap-v4.html) trong trình duyệt để xem mockup, mini lab và checklist. [V3](go-lab-roadmap-v3.html) giữ nguyên dữ liệu cũ, không dùng chung khóa lưu hay JSON với V4.
- [Tiếp tục từ hồ sơ](LEARNING_PROGRESS.md). Bài 1.3 tương ứng [Hello CLI V0.2](phases/projects/00-hello.md). Dùng lại bằng chứng đã có.
- [Danh sách project](curriculum/roadmap.md) · [16 chương](SYLLABUS.md) · [Đề mục và bài tập](phases/projects/coverage.md) · [Phương pháp](curriculum/learning-method.md) · [Đánh giá](curriculum/assessment-rubric.md).

| Thư mục | Nội dung |
| --- | --- |
| [curriculum/](curriculum/) | Lộ trình, phương pháp học, nguồn tài liệu và tiêu chí đánh giá. |
| [phases/](phases/) | Syllabus, module, đề bài, lab, mốc dự án và đánh giá của từng phase. |
| [practice/](practice/) | Nơi lưu bài tập, giải thuật và lab do người học tự viết. |
| [projects/devtree/](projects/devtree/) | Mốc sản phẩm và nơi phát triển DevTree. |
| [progress/](progress/) | Trạng thái học, nhật ký và kết quả đánh giá. |

## Bảo trì

Dữ liệu đề bài nằm trong `const DATA` của HTML V4. Sau khi chỉnh, chạy `python curriculum/sync_projects.py` để tạo lại 11 đề Markdown. Giữ thứ tự stage, phiên bản và checklist trong cùng phiên bản lưu trữ vì trình duyệt lưu theo chỉ số. Khi đổi thứ tự cần chuyển đổi dữ liệu hoặc tách phiên bản lưu trữ. Nếu đổi chương, đối chiếu cả bảng trong HTML và coverage.md.

Bản PDF của sách được lưu riêng trên máy. Khi dùng checkout mới, đặt bản sách của bạn trong thư mục `pdf/` ở gốc repo để tutor đọc được.
