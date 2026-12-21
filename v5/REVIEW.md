# Đánh giá và review bài tự học

Đây là điều kiện bàn giao mỗi bài và áp dụng cho [$golearn-v5](../.agents/skills/golearn-v5/SKILL.md). Bài 1.3 là ví dụ kiểm chứng, không phải khuôn bắt buộc về giao diện, số câu hoặc loại lab.

## V6 · Rà độ sâu để tự học · 21/12/2026

Rà [116 bài](../phases/knowledge/README.md) theo bốn câu hỏi. Người học có thể giải thích nguyên nhân của output, phân biệt hai ca gần nhau, tìm lỗi khi chạy khác mẫu và tự kiểm tra một tình huống mới không? Bản trước lặp lại lời giảng ở phần đối chiếu, gợi ý chủ yếu nhắc lại sơ đồ và quiz hai lựa chọn dễ đoán. Một số ví dụ rút gọn chưa cho thấy hành vi của công cụ thật.

Trong từng bài, thay đoạn lặp bằng diễn giải lần chạy cụ thể, thêm thao tác tìm lỗi, một tình huống và gợi ý đối chiếu sau khi viết câu trả lời. Giữ phần đọc đầu ngắn. Câu trả lời mở do người học tự so sánh, web không tự chấm ý đúng. Các ví dụ sau là điểm kiểm tra tiêu biểu của mỗi chương.

| Chương | Bài | Mục giảng | Chỗ cần tự giải thích hoặc kiểm chứng |
|---|---:|---:|---|
| 1 | 6 | 15 | Quan sát vet lỗi, mã thoát và sự có mặt của binary trong thư mục mới. |
| 2 | 8 | 13 | Dự đoán số byte, rune và vị trí bắt đầu của é trong Goé. |
| 3 | 8 | 23 | Chọn len khi ghi bằng chỉ số, phân biệt cap với vùng truy cập được. |
| 4 | 5 | 15 | Theo dõi n bên trong và ngoài if khi dùng khai báo ngắn. |
| 5 | 7 | 16 | Phân biệt thời điểm lấy đối số của defer với thứ tự thực thi. |
| 6 | 4 | 10 | Đọc lại một slice sau khi ghi đè buffer dùng chung. |
| 7 | 8 | 24 | So sánh hai interface chứa con trỏ nil khác kiểu. |
| 8 | 5 | 13 | Xét ý nghĩa toán tử cộng khi mở rộng tập kiểu sang string. |
| 9 | 5 | 10 | Tìm lỗi nhánh thứ hai qua Join và lớp bọc ngoài. |
| 10 | 10 | 32 | Đổi phạm vi module, đường import, workspace và vendor trong fixture cục bộ. |
| 11 | 6 | 17 | Tách lúc generate, lúc nhúng tài nguyên và lúc chạy binary cũ. |
| 12 | 13 | 23 | Vẽ vòng chờ giữa bên gửi, collector và Wait trước khi sửa deadlock. |
| 13 | 9 | 15 | Dùng đồng hồ ảo quan sát ticker. So response HTTP 404 với lỗi gửi request. |
| 14 | 4 | 5 | Tính thời gian tối đa còn lại theo deadline của cha và con. |
| 15 | 11 | 17 | Cho test đỏ dù coverage 100%, so seed với fuzz, đọc benchmark và test có tag. |
| 16 | 7 | 15 | Đo offset và padding, tách bài thu hẹp kiểu Go khỏi hợp đồng bộ nhớ C. |

Đối chiếu 295 đề mục PDF, trong đó có 263 mục giảng. Chạy 232 chương trình, kiểm tra test stdout của 116 bài với cả code ban đầu và biến thể tham chiếu. Chạy 27 [lab riêng](../phases/knowledge/labs), gồm 23 lab bổ sung trong lần rà này. Benchmark ban đầu bị vet từ chối vì B.Loop cần Go 1.24 nhưng module tạm khai báo 1.23. Sửa phiên bản rồi chạy lại đạt. Chạy riêng FuzzCut trong 5 giây trên module tạm. Đã xác nhận lab Make có chạy cả hai lần, không bị bỏ qua.

Chrome với hồ sơ tạm đã qua 168 trang V6 ở 320, 390 và 1366 px, gồm kiểm tra đoạn giải thích, gợi ý tìm lỗi, trạng thái ẩn và mở đối chiếu, thử lại quiz. Phép so sánh file ban đầu chuẩn hóa xuống dòng CRLF ở một phía khiến k15-7 báo sai. Đổi sang so byte hai phía rồi kiểm tra lại đạt. Đã thử xuất nhập JSON, chặn nhầm bài, điều hướng qua hai lộ trình và hồi quy 36 bài V5.

Giới hạn kiểm chứng gồm Go 1.27.5 trên Windows, chưa chạy race detector, Cgo thực tế hay các công cụ bên ngoài như staticcheck. Kết quả của fixture không thay thế bài thực hành của người học. Cần dựa vào log và khả năng tự làm ca mới để đánh giá mức thành thạo.

## V6 · Tách kiến thức, ôn chương và project · 21/12/2026

- **Phạm vi sách.** Đối chiếu 295 bookmark trong PDF Learning Go 2e với coverage.md theo thứ tự, trang và tiêu đề sau khi chuẩn hóa khoảng trắng. [Bảng từng bài](../phases/knowledge/README.md) nối 263 đề mục chính với 116 bài giảng. Mỗi chương còn có một trang ôn riêng gồm ba nhiệm vụ và một câu tổng kết. Đã rà các trang bài tập. Phần xuất bản module dùng phương án thực hành cục bộ. Giữ ngoại lệ Playground. Phạm vi kiểm tra tự động là ánh xạ và hành vi mẫu. Chưa thẩm định độc lập từng đoạn giảng so với toàn văn 16 chương.
- **Thiết kế.** Một bài giảng có hai đoạn chính về cơ chế và điều kiện dễ nhầm. Đưa nguồn và bài tập sang mục riêng. Có sơ đồ theo bước, ví dụ chạy được, dự đoán, yêu cầu tự sửa, log, biến thể và quiz có mức tự tin. Slice, chia nguyên và debounce có thêm minh họa vùng nhớ, đổi số byte và trục thời gian. Từng phiên bản project giữ yêu cầu, ràng buộc, mockup, gợi ý, nghiệm thu theo ca, review code và phần cải tiến. Các bản nháp V5 vẫn ở URL cũ.
- **Phát hiện khi chạy.** Ba biến thể k7-2, k7-6 và k11-3 không compile vì giữ biến không dùng. Đã dọn biến thừa. Một số yêu cầu tự code như k1-1 và k2-1 dễ dẫn đến in thừa dòng, đã tách kỳ vọng chính khỏi ca mở rộng. Đã sửa tham chiếu sai số bài phần context, pipeline và bổ sung kiểm tra dependency khi nạp chương trình.
- **Review độc lập chương 10–13.** Bản đầu chỉ dùng max để minh họa MVS, kiểm suffix để nói về build, một worker cho pipeline và status để nói về ResponseController. Bổ sung [bốn lab trực tiếp](../phases/knowledge/labs) cho graph module thử không cần mạng, hai cấu hình build, A và B chạy đồng thời với nhánh lỗi và timeout, Flush với ba writer. Đã chạy đạt cả bốn và kiểm tra nội dung tải từ trang. Khôi phục điều kiện về version, cross-build, OnceValue và JSON theo Accept trong bài tập. Rà thêm giới hạn và đầu ra các chương còn lại.
- **Go 1.27.5 Windows.** Chạy 232 biến thể trong thư mục tạm. Thử 116 test stdout lấy từ artifact với hai bản mỗi bài. Bản ban đầu trượt, biến thể tham chiếu qua. Test chỉ so một stdout sau khi bỏ khoảng trắng hai đầu, không phát hiện in cứng hoặc chứng minh code đúng tổng quát. Các lệnh công cụ minh họa qua biến hoặc chuỗi phải được kiểm chứng riêng khi làm dự án.
- **Chrome và dữ liệu.** Build offline thành công. Kiểm tra 168 địa chỉ V6 ở 320, 390, 1366 px, các bước, quiz đúng và sai, link tải, project và trang ôn. Hồi quy 36 bài V5 ở ba chiều rộng. Kiểm tra thêm tìm kiếm, điều hướng theo chương, phím Enter, chế độ học, bản nháp dùng chung giữa hai lộ trình, JSON đúng bài và khác bài, link về Makefile cũ. Hash của 15 file hồ sơ và thực hành giữ nguyên.
- **Giới hạn.** Chưa chạy toàn bộ 36 sản phẩm, 48 bài tập cuối chương, bài dùng dịch vụ ngoài, benchmark, cgo và smoke test đa nền tảng. Chưa kiểm tra trên điện thoại thật. Cần phản hồi người học về độ sâu và thời lượng. Không lấy kết quả review làm bằng chứng hoàn thành của học viên.

## Quy trình bắt buộc

1. **Đối chiếu nội dung.** Kiểm tra đúng phiên bản sách, trang, tệp thật và điểm dừng. Ghi rõ khác biệt giữa ví dụ sách và môi trường học. Kiểm tra mục tiêu, kiến thức đầu vào và từng kết quả mong đợi.
2. **Thử tự học.** Đi từ đầu đến cuối không dùng chat. Mỗi ý phải có giải thích trước câu hỏi, minh họa cơ chế, biến thể, cách tự kiểm chứng và phản hồi. Đảm bảo không lộ lời giải trước khi thử. Kiểm tra có thể tiếp tục từ bằng chứng cũ.
3. **Kiểm chứng kỹ thuật.** Build sạch. Chạy lab trên fixture riêng với ca đúng, sai, biên và sau khi sửa. Thử đáp án sai có vẻ đúng để tìm trường hợp chấm nhầm. Ghi rõ phần chỉ mô phỏng, phần đọc log và phần đã chạy native.
4. **Review trải nghiệm.** Kiểm tra bàn phím, màn hình hẹp và rộng, dấu tiếng Việt, điều hướng, đáp án, gợi ý, lưu lại, xuất nhập và trạng thái khi thiếu dữ liệu. So sánh hash hồ sơ trước và sau. Không dùng kết quả do tutor chạy làm bằng chứng học viên.
5. **Kết luận.** Ghi phát hiện theo mức ảnh hưởng, vị trí, cách tái hiện, kết quả mong đợi, sửa đổi và kết quả kiểm tra lại. Chặn bàn giao nếu sai kiến thức, mất dữ liệu, lộ đáp án bắt buộc hay không thể tự hoàn thành. Ghi riêng phần chưa thử và chờ phản hồi học viên trước khi coi phương pháp đã được kiểm chứng.

## Bài 1.3 · Kết quả thử kỹ thuật

- Đã đối chiếu Makefiles, compatibility, cập nhật và bài tập tr. 12–15. File local chọn run, không có fmt và có clear. Sách chọn build và có fmt.
- GNU Make 4.4.1, Go 1.27.5 windows/amd64 trong thư mục tạm. Khi thiếu đối số, make trả 2 và dừng trước build. Sau sửa trả 0, chạy được binary. Kiểm tra clean với file cùng tên, xóa được binary, giữ nguồn và build lại được.
- Phát hiện lỗi ảnh hưởng lab ở editor. Đặt tabSize trong basicSetup khiến Tab tạo dấu cách. Bỏ cấu hình xung đột và kiểm tra lại bằng bàn phím, xác nhận có ký tự Tab thật.
- Đã kiểm tra 6 mục trên Chrome ở 320, 390 và 1366 px, mô phỏng lỗi, nhập log, kiểm tra cấu trúc, quiz, lưu nháp, tải lại và xuất nhập JSON. Chưa thử trên điện thoại vật lý.
- Chờ người học thử độc lập. Cần ghi nhận điểm phải hỏi thêm, gợi ý nào đủ giúp tự sửa, thời lượng thực và độ rõ của tiêu chí nghiệm thu.

## Review độ sâu và độ súc tích

- Mỗi ý cần giúp người học giải thích được nguyên nhân, kết quả và điều kiện làm kết quả thay đổi. Dùng một ví dụ sát bài đang làm, bỏ đoạn nhắc lại đề bài hoặc chỉ diễn đạt lại kết luận.
- Khi có nhiều quan hệ, thứ tự ngược nhau hoặc trạng thái thay đổi theo thời gian, ưu tiên sơ đồ, hình minh họa hoặc chuyển động từng bước. Cho đổi một điều kiện và thấy kết quả. Giữ nhãn bằng chữ, hỗ trợ giảm chuyển động và kiểm tra màn hình hẹp.
- Đưa ngoại lệ ít gặp và giải thích sâu vào phần mở rộng. Giữ điều kiện ảnh hưởng trực tiếp đến kết quả cạnh ví dụ. Kiểm tra xem người học có thể áp dụng quy tắc cho một biến thể mới sau khi đọc phần chính hay không.
- Bài 1.3 đã bỏ lời nhắc lab trùng, bổ sung nguyên nhân lỗi Printf và sơ đồ tương tác cho phụ thuộc, binary cũ, đổi toolchain. Đã thử đổi target và trạng thái binary ở 320 px, kiểm tra cả sáu mục ở 320, 390 và 1366 px bằng Chrome. Chưa có bằng chứng từ người học về mức độ dễ hiểu.

## Hello CLI V1.0 · Kết quả review

- Đối chiếu đề V1.0, các trang đọc chương 2, 4, 5, 9 với sách và go doc cho Scan, ScanLines, Err, TrimSpace. Bổ sung trường hợp dòng cuối thiếu dấu xuống dòng và ví dụ if/for trước phần tự triển khai.
- Đã chạy hai lệnh PowerShell của mini lab với Scanner trong thư mục tạm. Dòng rỗng và dòng An Binh cho hai lần true rồi false với Err nil. NUL cho false ngay.
- Đã chạy bộ test tải từ bài với chương trình kiểm chứng trên Windows. Đủ 8 ca thành công. Bản dùng ScanWords trượt ca spaces. Bản tiếp tục lặp sau EOF bị ngắt sau 2 giây. Log chỉ là bằng chứng review, không dùng để cập nhật tiến độ học.
- Đã sửa tràn thanh chọn bài ở 320 px. Kiểm tra lại sáu mục của cả hai bài trên Chrome tại 320, 390 và 1366 px. Kiểm tra chuyển bài, bản nháp, quiz, tải test, xuất JSON và từ chối JSON khác bài. Hash hồ sơ, nhật ký và phase giữ nguyên.
- Mô phỏng lỗi đọc trong trình duyệt. Bộ test native dùng luồng nhập hữu hạn, không tự gây lỗi thiết bị hay đánh giá kiến trúc. Chưa thử trên điện thoại vật lý. Chờ phản hồi người học về cách phân biệt dòng rỗng và EOF.

## Mở rộng 34 phiên bản · 21/12/2026

Đối chiếu với 11 đề trong phases/projects, các đoạn liên quan trong Learning Go 2e (bản 494 trang, trang in + 24) và go doc cục bộ. Cột nguồn là phạm vi đọc được giao cho từng bài. Đã đọc chọn lọc các cơ chế trong sách và kiểm tra mốc bài tập. Chưa thẩm định từng trang hoặc từng bài tập của cả 16 chương. Phần giao diện, SQL, Git, PTY và quy ước của test là nội dung bổ sung.

| Bài | Phạm vi nguồn | Câu hỏi cơ chế | Biến thể trên hình | Hàm · số ca |
| --- | --- | --- | --- | --- |
| [hello-0.1](dist/index.html#hello-0.1) | Ch. 1 tr. 1–7. Dùng lại bằng chứng bài 1.1–1.2. | Vì sao sửa file mà lời chào vẫn cũ? | Chưa build lại ↔ Build thành công | Greeting · 3 |
| [utility-0.1](dist/index.html#utility-0.1) | Ch. 2 tr. 17–36, Ch. 4 tr. 67–76, Ch. 5 tr. 93–99, Ch. 9 tr. 203–205. | Phần lẻ mất ở bước nào? | Chia trước ↔ Ép trước | Size · 6 |
| [utility-1.0](dist/index.html#utility-1.0) | Ch. 4 tr. 72–92, Ch. 5 tr. 100–117, Ch. 10 tr. 223–227, 240–251, Ch. 13 tr. 324–327. | Đếm thao tác hay kết quả thành công? | Đối số ↔ Closure | Duration · 4 |
| [expense-0.1](dist/index.html#expense-0.1) | Ch. 3 tr. 37–51 (array, slice, append, len/cap, make, copy), 52–55 (byte/rune), 61–64 (struct); Ch. 4 tr. 76–82 (range). | Vì sao thêm rồi danh sách vẫn rỗng? | Đặt trước chỗ ↔ Tạo sẵn phần tử | ValidAmount · 5 |
| [expense-0.2](dist/index.html#expense-0.2) | Ch. 3 tr. 46–50: subslice, copy; Ch. 5 tr. 114–115: call by value; Ch. 6 tr. 125–131 đọc chọn lọc về thay đổi tham số và slice; Ch. 9 tr. 203–205. Ch. 3 tr. 39–50, Ch. 6 tr. 131–135. | Khi nào append làm đổi danh sách gốc? | Còn chỗ ↔ Cap bằng len | Index · 4 |
| [expense-1.0](dist/index.html#expense-1.0) | Ch. 3 tr. 56–60: map, comma-ok, delete, map as set; Ch. 4 tr. 76–82: range; Ch. 15 tr. 371–373, 380–382: test cơ bản và table tests. | Tổng 0 có chứng minh tồn tại danh mục? | Thiếu khóa ↔ Có khóa | Total · 4 |
| [task-0.1](dist/index.html#task-0.1) | Ch. 6 tr. 119–131: pointer, mutation, nil; Ch. 7 tr. 143–152: type và receiver; Ch. 9 tr. 203–217: error, wrapping, Is/As; Ch. 10 tr. 223–240: package, visibility, internal. | Ai nhìn thấy thay đổi sau lời gọi? | Bản sao ↔ Địa chỉ | Finish · 3 |
| [task-0.2](dist/index.html#task-0.2) | Ch. 13 tr. 319–324: I/O; 327–331: struct tags và JSON; Ch. 5 tr. 109–113: defer; Ch. 15 tr. 371–380: tests, temp fixture. Ch. 7 tr. 154–178, Ch. 15 tr. 397–402. | Giải mã thành công đã đủ để lưu? | Thiếu nextID ↔ Kho mới | ValidIDs · 5 |
| [task-0.3](dist/index.html#task-0.3) | Ch. 7 tr. 157–171: implicit interface, nil, type assertion/switch; Ch. 5 tr. 100–108: function values; ôn Ch. 10 tr. 240–251. Bubble Tea không nằm trong sách. | Phím xuống có luôn làm tăng cursor? | Có hai hàng ↔ Chỉ một hàng | Move · 4 |
| [task-1.0](dist/index.html#task-1.0) | Ôn Ch. 7 tr. 145–150, 157–170; Ch. 9 tr. 210–217; Ch. 15 tr. 380–382. GUI bổ sung từ tài liệu chính thức. | Một phím nên đến màn hình nào? | List ↔ Form | Action · 5 |
| [devtree-0.0](dist/index.html#devtree-0.0) | Ch. 3 tr. 37–64, Ch. 5 tr. 114–115, Ch. 6 tr. 119–135, Ch. 7 tr. 143–164, Ch. 8 tr. 181–202, Ch. 9 tr. 203–218. | Vì sao hai cách duyệt gặp file khác thứ tự? | DFS ↔ BFS | Indent · 4 |
| [devtree-0.1](dist/index.html#devtree-0.1) | Ch. 13 tr. 319–324: io.Reader/Writer và I/O; Ch. 9 tr. 203–217; Ch. 15 tr. 371–376. Lưu ý os.ReadDir/FileInfo học từ docs, không có chương scanner riêng. | Vì sao không cộng mọi Size()? | File thường ↔ Thư mục | Direct · 4 |
| [devtree-0.2](dist/index.html#devtree-0.2) | Ôn Ch. 5 tr. 93–99; Ch. 3 tr. 56–64: map/struct; Ch. 15 tr. 373–380. Thuật toán DFS / WalkDir và skip symlink tra ngoài sách. | Heap đầy thì loại phần tử nào? | Top 1 đang giữ b ↔ File nhỏ hơn | Better · 4 |
| [devtree-1.0](dist/index.html#devtree-1.0) | Ôn Ch. 7 tr. 157–170: message/interface; Ch. 15 tr. 380–382: test. Kỹ thuật layout không nằm trong sách. | Chiều rộng nào còn cho nội dung? | 80 cột ↔ 40 cột | Left · 4 |
| [monitor-0.1](dist/index.html#monitor-0.1) | Ch. 13 tr. 319–327: I/O và time; 336–337: HTTP client; Ch. 5 tr. 109–113: defer (không dồn defer cho mọi response trong vòng lặp dài); Ch. 15 tr. 402–405: httptest. Ch. 14 tr. 358–368. | HTTP 500 khác mất kết nối ở đâu? | Có phản hồi ↔ Không retry | Retry · 5 |
| [monitor-0.2](dist/index.html#monitor-0.2) | Ch. 12 tr. 287–296: goroutine/channel/select; 297–309: cleanup/backpressure/timeout/WaitGroup; 313–317: mutex; Ch. 14 tr. 349–352, 358–368: cancellation/deadline; Ch. 15 tr. 406–408 race. | Ai đóng results khi có ba người gửi? | Chưa hủy ↔ Đã hủy | PoolSize · 4 |
| [monitor-1.0](dist/index.html#monitor-1.0) | Ôn Ch. 12 tr. 299–306, 309–313; Ch. 13 tr. 324–327; Ch. 14 tr. 358–368. Đọc thêm Bubble Tea commands/timers. | Vì sao kết quả đúng vẫn có thể làm sai bảng? | Batch mới ↔ Batch cũ | P95Index · 5 |
| [api-0.1](dist/index.html#api-0.1) | Ch. 7 tr. 157–178, Ch. 12 tr. 313–317, Ch. 13 tr. 327–347, Ch. 15 tr. 402–405. | Làm sao phân biệt bỏ qua với đặt false? | Không có khóa ↔ Đặt lại | Patch · 4 |
| [api-0.2](dist/index.html#api-0.2) | Ch. 10 tr. 234–251, Ch. 14 tr. 349–368, Ch. 15 tr. 373–382, 397–406. | Phân trang trước khi lọc làm mất gì? | Trang 1 ↔ Trang 2 | Offset · 6 |
| [api-0.3](dist/index.html#api-0.3) | Ch. 9 tr. 208–218, Ch. 13 tr. 337–347, Ch. 14 tr. 358–368, Ch. 15 tr. 402–408. | Hai người cùng sửa phiên bản 1 thì ai thắng? | PATCH đầu ↔ PATCH trễ | Status · 4 |
| [api-1.0](dist/index.html#api-1.0) | Ch. 13 tr. 336–337, Ch. 14 tr. 358–368. | Vì sao cần giữ hai bản task? | Thành công ↔ Xung đột | CanSend · 4 |
| [live-0.1](dist/index.html#live-0.1) | Ch. 6 tr. 130–141, Ch. 15 tr. 384–397. | Đang đo thuật toán hay thời gian dựng cây? | Dùng chung ↔ Sao chép | SameTop · 4 |
| [live-0.2](dist/index.html#live-0.2) | Ch. 12 tr. 287–318, Ch. 14 tr. 358–368, Ch. 15 tr. 406–408. | Hủy quét có phải xóa kết quả cũ? | Hoàn tất ↔ Hủy | Snapshot · 4 |
| [live-1.0](dist/index.html#live-1.0) | Ch. 12 tr. 299–317, Ch. 13 tr. 324–327, Ch. 14 tr. 358–368. | Vì sao ba sự kiện chỉ quét một lần? | Một sự kiện ↔ Ba sự kiện | Due · 4 |
| [git-0.1](dist/index.html#git-0.1) | Ch. 10 tr. 234–238: tổ chức module; Ch. 9 tr. 210–217: wrapping; Ch. 14 tr. 358–368: timeout. os/exec không có mục riêng, đọc docs. Ch. 15 tr. 386–393. | Vì sao không tách đường dẫn bằng Fields? | Đúng ranh giới ↔ Cắt theo từ | PathField · 5 |
| [git-0.2](dist/index.html#git-0.2) | Ôn Ch. 12 tr. 289–309, 313–317; Ch. 14 tr. 358–368; Ch. 15 tr. 380–382, 406–408. | Một rename chiếm bao nhiêu trường? | Sửa ↔ Đổi tên | FieldsFor · 5 |
| [git-0.3](dist/index.html#git-0.3) | Ôn Ch. 7 tr. 157–170, Ch. 12–14 phần đã học. Không cần thêm chương sách mới. | Sau khi sort, selection thuộc về ai? | Trước sort ↔ Sau sort | Focus · 4 |
| [git-1.0](dist/index.html#git-1.0) | Ôn Ch. 9 tr. 203–217; Ch. 11 tr. 281–284: build info/cross-build; Ch. 15 tr. 373–380: fixtures. Git và Huh ngoài sách. | Khi nào form được phép gọi Git để tạo mới? | Cancel ↔ Create | Create · 4 |
| [workspace-0.1](dist/index.html#workspace-0.1) | Ch. 9 tr. 210–217, Ch. 13 tr. 319–324, Ch. 14 tr. 358–368. | Vì sao tiến trình con không bao giờ thoát? | Đọc nối tiếp ↔ Đọc đồng thời | Accept · 3 |
| [workspace-0.2](dist/index.html#workspace-0.2) | Ch. 13 tr. 319–324, Ch. 14 tr. 358–368. Đọc tài liệu PTY đúng nền tảng trước khi triển khai. | Khi nào q là dữ liệu của shell? | Focus cây ↔ Focus shell | Route · 4 |
| [workspace-1.0](dist/index.html#workspace-1.0) | Ch. 7 tr. 154–178, Ch. 12 tr. 299–317, Ch. 15 tr. 397–408. | Làm sao tránh cây B điều khiển shell A? | Hủy chuyển ↔ Đồng ý | SwitchRoot · 4 |
| [release-0.1](dist/index.html#release-0.1) | Ch. 10 tr. 223–261, Ch. 11 tr. 263–281, Ch. 15 tr. 371–386, 405–408. | Vì sao local xanh nhưng CI đỏ? | Chỉ A ↔ Có A và B | Minor · 4 |
| [release-0.2](dist/index.html#release-0.2) | Ch. 16 tr. 409–438, thực nghiệm trong practice/labs riêng. | Vì sao cùng Kind vẫn khác Type? | Kiểu định nghĩa ↔ Kiểu có sẵn | Word · 4 |
| [release-1.0](dist/index.html#release-1.0) | Ch. 11 tr. 274–286, Ch. 15 tr. 402–408. Đối chiếu toàn bộ chương 1–16. | Build xong đã chứng minh chạy được chưa? | Chỉ sửa tài liệu ↔ Build lại | Report · 4 |

### Phát hiện và kiểm tra lại

- Độ sâu và súc tích. Tách quy tắc, hai nhánh minh họa, cách dựng ca thử và chẩn đoán. Đưa tài liệu và đối chiếu chương vào mục riêng. Bản đầu thiếu cách cô lập lỗi ở các bài nâng cao. Đã thêm tình huống riêng cho từng phiên bản, chẳng hạn chặn collector khi hủy, đọc qua kết nối khác sau rollback và giữ response để thử gửi trùng.
- Trực quan. Thay điều kiện và đi từng bước ở cả 34 sơ đồ. Phân biệt thương nguyên với nhãn đơn vị ở 1023, 1024, 1536 B. Kiểm tra giới hạn cap bằng vùng nhớ sau append, phân biệt ba hạn hẹn với một lần quét ở 290 ms. Dùng chữ và trạng thái tĩnh, không phụ thuộc chuyển động.
- Tự học. Chạy qua mockup, hai biến thể, hai gợi ý, tải starter, test và cả hai câu hỏi trên từng bài mới. Thử đáp án sai, thử lại và trả lời đúng. Thử log sai và khớp cho mỗi biến thể. Starter giữ TODO. Không đưa bản tham chiếu vào website.
- Go 1.27.5 trên Windows. 68 file tải từ giao diện cho đúng stdout. 34 bộ test có 144 dòng dữ liệu và kiểm tra riêng mutation của Finish. Chạy với bản tham chiếu tạm và bản trả hằng số theo ca đầu. Mỗi bộ đều qua với bản tham chiếu và báo FAIL với bản sai. Script check_lessons.py cho phép lặp lại phần probe và kiểm tra âm.
- Hồi quy. Điều hướng cũ chỉ phân hai bài. Đã chuyển sang danh mục theo project và version, giữ mặc định Makefile, #input và khóa cũ. Build offline, Chrome profile tạm, 36 bài × 6 mục × 3 chiều rộng 320, 390, 1366 px. Kiểm tra không tràn trang và ghi chú cách ly. Thử bàn phím, tải lại bản nháp, xuất nhập đúng bài, chặn JSON khác bài, ba chế độ và danh sách 16 chương ở bài cuối.
- Giới hạn. Bài kiểm thử hàm chỉ là một phần của nghiệm thu. Chưa chạy trọn 11 sản phẩm, kiểm tra UI terminal thật, SQLite đồng thời, watcher, Git, PTY, race, cgo, CI, benchmark hay smoke test đa nền tảng trong đợt này. Chưa xác minh mọi liên kết ngoài hoặc thử thiết bị di động thật. Chờ phản hồi học viên về độ khó và thời lượng. Không dùng kết quả review để cập nhật tiến độ.
