---
name: golearn-v5
description: Triển khai, nâng cấp hoặc review bài tự học Go trong repo go-learn theo format V6 hoặc V5, từ phiên bản project đến website offline, lab và nghiệm thu. Dùng khi người dùng yêu cầu tạo bài V6 hoặc V5, kiểm tra độ phủ 16 chương, tách kiến thức và project hoặc triển khai bài tiếp theo. Không áp dụng cho buổi tutor thông thường hoặc chỉ giải đáp câu hỏi Go.
---

# GoLearn V6 và V5

Mặc định dùng [quy trình V6](v6.md) và đọc kỹ trước khi làm. Áp dụng các tiêu chí review bên dưới cho cả hai. Các bước ghép một phiên bản thành một bài chỉ dùng cho giao diện V5 cũ. V6 luôn tách bài kiến thức, ôn tập và dự án. Khi rà độ phủ 16 chương phải kiểm cả nội dung thực tế từng đề mục và bài tập.

Làm việc từ gốc repo. Đầu ra là bài tự học tiếng Việt cho người đã biết Java, đủ để người học tự hiểu, tự code, tự kiểm tra và debug mà không cần chat. Nếu chỉ được yêu cầu review, giữ nguyên nội dung và báo phát hiện. Khi triển khai, tự sửa các lỗi trong phạm vi bài rồi kiểm tra lại.

## Chọn đúng bài

1. Đọc `AGENTS.md`, `SYLLABUS.md`, `TUTOR_INSTRUCTIONS.md`, `LEARNING_PROGRESS.md`, `curriculum/learning-method.md` và `curriculum/assessment-rubric.md`. Xem Git status và lưu hash của hồ sơ, các file trong `progress/` và bài thực hành liên quan trước khi làm.
2. Tra `curriculum/roadmap.md`, mục đúng phiên bản ở `phases/projects/`, `coverage.md`, `v5/README.md` và điều hướng thực tế trong `v5/src/`. Khi người dùng nói “triển khai bài tiếp theo”, chọn phiên bản kế tiếp chưa có trong V5 theo thứ tự sản phẩm. Phân biệt với “học tiếp” theo hồ sơ. Giữ nhãn tùy chọn. Tên phiên bản có thể trùng giữa các project, xác định bằng cả stage, project và phiên bản.
3. Đọc đúng đoạn *Learning Go* 2e từ PDF. Đối chiếu trang in, đề mục, bài tập và tài liệu API theo phiên bản Go đích. Bản PDF 494 trang hiện tại cộng 24 vào trang in. Ghi rõ đâu là nội dung bổ sung. Nếu thiếu nguồn chính, ghi mục chưa xác minh và xin đúng phần cần đọc.
4. Chốt đầu ra quan sát được, điều kiện đầu vào, ca biên và việc người học tự làm. Với từng mục tiêu, chỉ ra nguồn, hoạt động và bằng chứng. Nếu đề bài còn mở, nêu quy ước dùng cho lab trước khi đưa vào test. Đừng biến chi tiết mockup thành yêu cầu ngầm.

## Triển khai bài

- Giữ trải nghiệm của hai bài mẫu Makefile và Nhận đầu vào. Xem `v5/src/main.tsx`, `Lab.tsx`, `Visuals.tsx`, `InputLesson.tsx`, `InputPractice.tsx`. Tái sử dụng thành phần, không sao chép nguyên bài hay áp đặt số câu, số màn hình, loại lab.
- Mở bằng mục tiêu, ứng dụng thực tế và mockup kết quả. Chia thành lượt 15–25 phút. Mỗi ý theo trình tự cơ chế → ví dụ → dự đoán một biến thể → tự thử → đối chiếu. Liên hệ Java tại đúng chỗ dễ nhầm. Giảng trước khi kiểm tra.
- Với cơ chế khó hoặc trừu tượng, bắt buộc có minh họa giải thích quan hệ hoặc diễn biến. Chọn sơ đồ, hình, bảng trạng thái hay hoạt ảnh theo tiêu chí review bên dưới. Cho người học thay đổi một điều kiện và quan sát kết quả khi có ý nghĩa.
- Mini lab cô lập một hiện tượng. Ghi rõ môi trường, thư mục riêng, input, thao tác, điểm quan sát và kết quả để đối chiếu sau khi thử. Challenge có yêu cầu, ví dụ, starter với phần việc còn trống nếu phù hợp, gợi ý mở dần và một lỗi cần tự chẩn đoán. Không đưa implementation hoàn chỉnh vào bài hoặc ghi đè code học viên.
- Nghiệm thu cả luồng đúng, sai và biên. Cung cấp test tải được khi hành vi có thể tự động kiểm tra, kèm cách chạy và đọc lỗi. Với TUI, hệ thống hoặc hiệu năng, thêm tình huống quan sát thủ công, fixture, điều kiện đo và tiêu chí dừng. Nêu rõ khác biệt giữa mô phỏng, kiểm tra log và chạy native.
- Tự đánh giá có câu hỏi vận dụng, mức tự tin, phản hồi sau khi gửi, giải thích vì sao sai và thử lại. Có chỗ ghi dự đoán, log, mức hỗ trợ, điều chưa thử và ôn nhanh. Người học phải đi hết bài ở chế độ Tự học. Thử thách vào thẳng nhiệm vụ. Cùng tutor chỉ chuẩn bị lời nhắn.
- Tích hợp vào app V5 hiện có. Dùng định danh ổn định cho route, dữ liệu, JSON, nội dung và tài liệu. Khi mở rộng từ hai bài, thay nhánh nhị phân bằng danh sách bài nếu cần. Kiểm tra cả giới hạn số bước, bộ đếm, điểm vào từng chế độ và kiểm tra file nhập. Giữ URL mặc định, `#input`, khóa IndexedDB và dữ liệu cũ. Không dùng kết quả thử để đổi tiến độ chính thức.

## Review bắt buộc trước bàn giao

Áp dụng [quy trình review của repo](../../../v5/REVIEW.md). Đọc lại bản đã render như người tự học. Với mỗi tiêu chí, ghi minh chứng cụ thể hoặc điểm còn thiếu. Không dùng điểm trung bình để bỏ qua lỗi.

| Tiêu chí | Cách kiểm tra và sửa |
| --- | --- |
| Độ sâu | Người học có thể giải thích nguyên nhân, dự đoán điều gì đổi khi thay một điều kiện và chẩn đoán lỗi nào? Đổi input ngoài ví dụ. Nếu chỉ có định nghĩa hoặc tên API, bổ sung cơ chế và phản ví dụ. |
| Súc tích | Thử bỏ từng đoạn. Nếu không mất quy tắc, điều kiện, hành động hay bằng chứng, bỏ hoặc gộp. Đưa kiến thức phụ vào mục mở rộng. Giữ ngoại lệ làm đổi kết quả ngay cạnh ví dụ. |
| Trực quan | Nêu câu hỏi mà hình trả lời. Dùng graph cho phụ thuộc, hình vùng nhớ cho aliasing, timeline cho concurrency, chuỗi trạng thái cho I/O. Kiểm tra nhãn, hướng mũi tên, trước/sau và nhánh lỗi khớp code. Hoạt ảnh cần xem lại được, có trạng thái tĩnh khi giảm chuyển động. Không dựa vào màu hoặc chuyển động để truyền tải ý chính. |
| Tự học | Đi qua bài không dùng chat. Kiểm tra đủ kiến thức trước câu hỏi, gợi ý không lộ đáp án, mọi bước chạy được từ module sạch và người học biết cách nhận ra mình sai. |

Ví dụ kiểm tra chất lượng minh họa cho Byte và KiB. Giữ cùng đầu vào 1536, cho thấy kết quả trung gian khi chia nguyên rồi mới ép kiểu so với ép kiểu trước khi chia. Người học cần chỉ ra bước mất phần lẻ. Dùng 1023 và 1024 kiểm tra riêng quy tắc chọn đơn vị. Một thanh tiến trình chỉ hiện kết quả cuối không giải thích được hai cơ chế này.

## Kiểm chứng và bàn giao

1. Trong `v5/`, cài bằng `npm ci` nếu cần và chạy `npm run build`. Mở artifact offline. Từ gốc repo, chạy `python .agents/skills/golearn-v5/scripts/check_v5.py` khi có Playwright và Chrome. Nếu không có, kiểm tra tương đương bằng trình duyệt có sẵn. Script chỉ kiểm tra điều hướng, tràn ngang và cách ly ghi chú, không chấm nội dung.
2. Kiểm tra thủ công hình và từng nhánh tương tác, bàn phím, màn hình hẹp/rộng, quiz sai và đúng, export/import, từ chối JSON khác bài, mở lại bản nháp và hồi quy bài cũ. Dùng profile thử riêng. Chạy lab và test tải từ giao diện trong thư mục tạm. Thử bản đúng và lỗi có chủ đích, chứng minh test bắt đúng lỗi. Không công bố số đo giả.
3. Ghi kết quả review vào `v5/REVIEW.md` khi triển khai, gồm bài, nguồn, minh chứng cho độ sâu, phần đã rút gọn, minh họa và biến thể, lỗi phát hiện, sửa đổi, lần kiểm tra lại và phần chưa xác minh. Sửa rồi chạy lại ca liên quan. Không kết luận đạt nếu còn lỗi kiến thức, hỏng lab, chấm sai, lộ đáp án, mất dữ liệu hoặc thiếu minh họa cho ý khó.
4. Cập nhật danh mục trong `v5/README.md`. So sánh hash trước/sau, không hoàn tác thay đổi của người dùng. Trả link bài mở được, kết quả kiểm chứng và giới hạn. Phân biệt review kỹ thuật với phản hồi thật của học viên. Không tự commit, push, xuất bản hoặc đánh dấu học xong.
