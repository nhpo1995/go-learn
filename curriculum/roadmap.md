# Lộ trình

## Dùng sách trong từng phase

Đọc chương 1–16 theo [syllabus Learning Go](../SYLLABUS.md). Bảng sau ghi kiến thức có thể vận dụng ở mỗi phase. Chọn phần vừa sức sau bài sách. Ví dụ, sau chương 3 có thể biểu diễn danh sách tên thư mục bằng slice; phần kiểm thử theo bảng của Phase 01 có thể chờ đến chương 15. Mỗi mốc sản phẩm có thể tích lũy qua nhiều chương.

| Phase | Phần sách và cách vận dụng |
| --- | --- |
| 01 | Học chương 1–7 và 9. Dùng phần nhập môn của chương 10 và 15 để tổ chức package và kiểm thử cây tĩnh. Xem [lịch đọc chi tiết](../phases/phase-01-go-foundation/syllabus.md). |
| 02 | Dùng chương 3, 5 và 6 khi biểu diễn và duyệt cây. Học chương 8 để cân nhắc generics khi viết cấu trúc dữ liệu tái sử dụng. Duyệt cây và độ phức tạp là nội dung bổ sung của phase. |
| 03 | Dùng chương 9–11 và phần I/O của chương 13 để tổ chức CLI, kiểm tra lỗi và tách luồng xuất. |
| 04 | Dùng interface của chương 7, xử lý lỗi của chương 9 và I/O của chương 13 khi làm việc với filesystem. Process, signal và pipe cần tài liệu hệ thống bổ sung. |
| 05 | Học concurrency ở chương 12, cancellation ở chương 14, benchmark và race detector ở chương 15. Kiểm tra tác vụ cập nhật cây có dừng được khi hủy. |
| 06 | Vận dụng chương 7, 12 và 14 để tách trạng thái giao diện, sự kiện và vòng đời tác vụ. Dùng tài liệu TUI cho phần rendering và bàn phím. |
| 07 | Dùng chương 9, 13 và 14 cho I/O, lỗi và vòng đời phiên terminal. Dùng tài liệu hệ điều hành cho shell, PTY và resize. |
| 08 | Tổng hợp chương 10, 11 và 15 khi kiểm thử, đóng gói và phát hành. Đối chiếu các mục còn thiếu trong cả 16 chương. Học chương 16 bằng thực nghiệm riêng nếu DevTree chưa có nhu cầu dùng reflect, unsafe hoặc cgo. |

| Phase | Phạm vi | Mốc DevTree |
| --- | --- | --- |
| [01 · Go Language Foundation](../phases/phase-01-go-foundation/README.md) | Kiểu dữ liệu, slice, map, con trỏ, interface và xử lý lỗi. | Static Directory Tree |
| [02 · Data Structures & Algorithms](../phases/phase-02-algorithms/README.md) | Cấu trúc dữ liệu, duyệt cây, tìm kiếm và phân tích độ phức tạp. | Searchable Tree Engine |
| [03 · CLI Engineering](../phases/phase-03-cli/README.md) | Đối số, flags, luồng nhập xuất và mã thoát. | DevTree CLI |
| [04 · Operating Systems & System Programming](../phases/phase-04-system-programming/README.md) | Filesystem, process, signal và pipe. | System Explorer |
| [05 · Concurrency & Performance](../phases/phase-05-concurrency/README.md) | Goroutine, channel, đồng bộ hóa, race và profiling. | Live Directory Tree |
| [06 · Terminal UI Engineering](../phases/phase-06-terminal-ui/README.md) | Rendering, sự kiện bàn phím và trạng thái giao diện terminal. | Interactive Explorer |
| [07 · Shell & Terminal Integration](../phases/phase-07-terminal-integration/README.md) | Shell, PTY, phiên terminal và thay đổi kích thước cửa sổ. | Workspace Manager |
| [08 · Product Engineering](../phases/phase-08-product-engineering/README.md) | Kiểm thử tích hợp, refactoring, đóng gói và phát hành. | DevTree V1.0 |
