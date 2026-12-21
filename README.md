# Go Systems & Tools Engineering

GoLearn V6.1 là chương trình tự học Go cho người đã biết Java, dựa trên *Learning Go*, Second Edition. Lộ trình có **116 bài kiến thức, 16 bài ôn chương và 36 phiên bản dự án** trong 11 stage. Hai phiên bản là tùy chọn. Bạn có thể tự học từ CLI đầu tiên đến công cụ quản lý workspace có Git, cây thư mục sống và terminal.

**[Xem điểm dừng và lịch ôn](LEARNING_PROGRESS.md)** · [Bản đồ 116 bài](phases/knowledge/README.md) · [Danh sách dự án](curriculum/roadmap.md) · [Hướng dẫn web](v5/README.md)

## V6.1 · Học trên nhiều máy bằng Auto Sync

**Từ thư mục gốc, chạy `go -C sync-server run .` trên Ubuntu hoặc `.\start.ps1` trên Windows.** Khi server Go đã khởi động, vào [GoLearn trên máy này](http://127.0.0.1:47831/). Giữ terminal mở khi học. Khi đổi máy, chờ **Đã đồng bộ** rồi mới dừng server bằng Ctrl+C. Không cần xuất hay nhập JSON hằng ngày.

Ở bước **Sửa ví dụ bằng tay** của bài kiến thức V6, sửa `practice.go` rồi bấm **Chạy trên máy này** để xem kết quả hoặc lỗi có số dòng. Editor tô màu Go và hỗ trợ **Ctrl + Space** để gợi ý từ khóa, mẫu cú pháp và tên đã khai báo. Mỗi lượt dùng một thư mục tạm và chạy với quyền của người đang mở GoLearn. Bạn có thể thêm file, nhập stdin và đối số CLI, chạy test hoặc chạy target build trong Makefile. File chương trình tạo ra trong lượt chạy sẽ được dọn sau lượt đó.


### Khởi động trên Ubuntu

Cài Go, Git và Node.js kèm npm. Để đồng bộ qua GitHub, cài thêm GitHub CLI và đăng nhập bằng `gh auth login`. Từ thư mục gốc của repo, cài thư viện khi mới lấy repo hoặc khi lockfile thay đổi, rồi build giao diện:

```bash
npm --prefix v5 ci
npm --prefix v5 run build
```

Mỗi buổi chạy `go -C sync-server run .` rồi mở [GoLearn trên máy này](http://127.0.0.1:47831/). Khi cập nhật giao diện, build lại rồi khởi động lại server để nạp bản mới.

### Cài đặt một lần trên mỗi máy Windows

Cài Git, GitHub CLI (`gh`), Go, Node.js kèm npm. Bài Makefile cần thêm GNU Make. Đã kiểm tra với Go 1.27.5 và Node.js 26.15.1. Dùng cùng tài khoản GitHub có quyền ghi vào [kho tiến độ private](https://github.com/nhpo1995/go-learn-progress) trên cả hai máy. Chỉ đăng nhập qua GitHub CLI, không dán token vào web.

```powershell
gh auth login --hostname github.com --web --git-protocol https
gh auth status
gh repo view nhpo1995/go-learn-progress --json visibility
git clone https://github.com/nhpo1995/go-learn.git
Set-Location go-learn
.\start.ps1
```

Nếu đã có repo, bỏ qua bước clone. Trong thư mục gốc, kiểm tra `git status`, lưu thay đổi riêng rồi chạy `git pull --ff-only origin main` để lấy **mã nguồn chương trình** trước khi chạy `.\start.ps1`. Đây cũng là cách cập nhật khi có bài học mới. Không cần clone kho tiến độ. Lần cài đầu cần mạng. Các lần sau, script dùng lại thư viện khi lockfile không đổi. Dùng `.\start.ps1 -NoBrowser` nếu muốn tự mở địa chỉ trên.

### Chuyển dữ liệu từ bản HTML cũ một lần

1. Trên máy cũ, khởi động GoLearn. Mở lại **đúng file** `v5/dist/index.html` từ ổ đĩa bằng trình duyệt và hồ sơ đã học. Tải lại trang cũ để nhận giao diện mới. Đừng xóa dữ liệu trình duyệt.
2. Vào trang lộ trình của bản file, chọn **Chuyển bản nháp sang Auto Sync**. Cho phép mở cửa sổ mới nếu trình duyệt hỏi. Đối chiếu số bài rồi xác nhận ở trang `127.0.0.1:47831`. Chỉ xác nhận cửa sổ do chính bạn vừa mở.
3. Chờ đồng bộ xong, kiểm tra lại ghi chú, quiz và code ở vài bài V5/V6. Bản gốc vẫn còn. Nếu máy thứ hai cũng từng học riêng, thực hiện một lần ở đó, kiểm tra các mục trùng trước khi chọn bản giữ lại.
4. Từ nay học trên địa chỉ server. Mở file HTML trực tiếp vẫn dùng bộ nhớ riêng và **không tự đồng bộ**. Nếu không tìm thấy bản nháp, kiểm tra đúng hồ sơ, đường dẫn và phiên bản. Xuất/nhập JSON từng bài vẫn dùng được để phục hồi.

### Từ máy A sang máy B

- **Máy A** lưu ngay vào IndexedDB, chuyển thay đổi cho server sau 30 giây ngừng nhập. Server đồng bộ khi khởi động, mỗi 5 phút và khi web yêu cầu lúc đổi bài. Khi sắp tắt máy, nhấn **Đồng bộ ngay** và đợi trạng thái **Đã đồng bộ** kèm thời gian mới.
- **Máy B** mở GoLearn rồi chọn **Học tiếp**. Nếu đã mở sẵn web, nhấn **Đồng bộ ngay** và chọn **Tải lại bài** khi có cập nhật. Vị trí điều hướng dùng lần cập nhật gần nhất. Mỗi bài giữ riêng bước đã dừng.
- **Mất mạng** vẫn có thể học với bộ cài sẵn. Trạng thái chờ gửi hoặc lỗi chưa có nghĩa là máy B đã nhận dữ liệu. Kết nối lại trên máy A, giữ server chạy và đồng bộ lại. Nếu tắt đột ngột, mở lại cùng trình duyệt trên máy A để gửi phần còn trong IndexedDB.
- **Hai máy cùng sửa** các trường khác nhau sẽ được gộp. Nếu cùng sửa một trường, hệ thống giữ các phương án trên máy phát hiện xung đột và dừng đẩy dữ liệu. Sao chép phần cần giữ, chọn bản mong muốn, chỉnh lại nếu cần rồi đồng bộ. Không dùng force push.
- **Lỗi xác minh kho** cần kiểm tra mạng, `gh auth status` và quyền ghi. Auto Sync chỉ chấp nhận đúng kho private đã cấu hình, kể cả mã định danh. Nếu cổng 47831 đã được dùng, kiểm tra cửa sổ server đang chạy trước khi khởi động lại.

## Tiếp tục đúng bài đang học

[Hồ sơ học](LEARNING_PROGRESS.md) ghi bằng chứng và lịch ôn chính thức. Trang chủ gợi ý bài web gần nhất. Khi chưa có lịch sử web, nút **Tiếp tục lab** dẫn về Makefile. Mở lại lab này bất kỳ lúc nào tại [bài 1.3](http://127.0.0.1:47831/#make) khi server đang chạy.

Ví dụ với **bài 1.3 Makefile**, bạn đã dự đoán điều xảy ra khi vet lỗi. Phần còn lại là thực nghiệm.

1. Tìm **Makefile và quan hệ phụ thuộc** trong **Theo stage** để ôn cơ chế nếu cần. Vào [phòng lab V5](http://127.0.0.1:47831/#make) để làm tiếp.
2. Mở **Lab · Hai lần build** và bấm **make -n build** để xem kế hoạch.
3. Sửa đối số của Printf ngay trong main.go. So hai log **make build** trước và sau khi sửa lỗi. Ở bước **Thử thách · clean**, sửa Makefile rồi bấm **Build → clean → build** để kiểm tra binary và file nguồn.
4. Mở **Project → Hello CLI V0.2 → Nghiệm thu** để kiểm tra từng ca trên code của mình.

## Cách học một buổi

Ưu tiên **Theo stage** để học kiến thức trước phiên bản dự án cần dùng. Dùng **16 chương** để tra lỗ hổng và làm ba bài tập cuối mỗi chương. Dùng **Project** để xem đề, mockup và tiêu chí nghiệm thu.

| Bước | Việc cần làm |
| --- | --- |
| Kiến thức | Chọn chế độ **Tự học**. Đọc cơ chế, xem sơ đồ từng bước và thử giải thích bằng lời của mình. |
| Mini lab | Ghi dự đoán rồi bấm **Chạy trên máy này**, đối chiếu và tìm bước đầu tiên khác dự đoán. Chạy riêng lab bổ sung nếu có. |
| Tự code | Sửa ví dụ, bấm **Chạy test** và đọc log ngay bên dưới. Nếu kẹt, mở từng gợi ý. |
| Quiz và ôn | Chọn mức tự tin, tự trả lời tình huống mới rồi mở phần đối chiếu. Dùng chế độ **Thử thách** khi ôn lại. |
| Project | Tự triển khai trong editor ở bước nghiệm thu hoặc trong module riêng, chạy từng ca nghiệm thu, lưu log và ghi một cải tiến có thể kiểm tra lại. |

Mỗi lượt có thể dành 15–25 phút cho một mục tiêu. Test của phần **Tự code** chỉ so stdout một ca. Trước khi chuyển bài, hãy đổi thêm một đầu vào, dự đoán và giải thích kết quả. Ghi câu còn vướng để ôn sau 1, 3, 7, 14 và 30 ngày.

## Dữ liệu nào đi đâu?

| Dữ liệu | Nơi lưu |
| --- | --- |
| Vị trí, ghi chú, nháp code trên web, dự đoán, quiz, log và checklist V5/V6 | Tự động gửi lên nhánh main của kho private `go-learn-progress`, mỗi bài một file JSON. |
| Lịch ôn web V6 | Ở bước cuối chọn **Tôi đã học · Lên lịch ôn**, rồi xác nhận từng lần ôn. Mốc tính từ lần đầu theo ngày 1, 3, 7, 14 và 30. Mở **Đến hạn ôn** để tra bài. |
| Điểm dừng chính thức, lịch ôn cũ và mã nguồn trong practice | Auto Sync không sửa hoặc commit các file này. Cập nhật theo bằng chứng rồi chủ động commit nếu muốn chuyển qua repo chương trình **công khai**. |
| Bộ nhớ server | `$HOME/.golearn/sync-v1/state.json` và bộ đệm Git riêng. Giữ lại khi còn bản chưa gửi hoặc xung đột. |
| Sách PDF, binary và web build | Giữ riêng trên từng máy. Nếu cần tra sách, chép bản PDF của bạn vào `pdf/`. |

Kho private vẫn lưu lịch sử Git. Không nhập mật khẩu, token hay log nhạy cảm vào bài học. Server chỉ lắng nghe trên loopback, dành cho tài khoản máy cá nhân đáng tin cậy. Không chuyển tiếp cổng ra mạng.

Ví dụ sau buổi học Makefile, từ thư mục gốc trên nhánh `main`, chỉ chọn các file đã sửa và kiểm tra nội dung trước khi commit. Không đưa file thực thi, bản sao lưu cá nhân hay thông tin nhạy cảm lên Git.

```powershell
git status --short
git add -- LEARNING_PROGRESS.md progress/learning-log.md practice/labs/makefile-1-3/Makefile practice/labs/makefile-1-3/main.go
git diff --cached
git commit -m "Cập nhật điểm dừng và bằng chứng lab Makefile"
git push origin main
```

## Tài liệu và cấu trúc

- [16 chương](SYLLABUS.md) · [Đề mục và bài tập](phases/projects/coverage.md) · [Phương pháp](curriculum/learning-method.md) · [Đánh giá](curriculum/assessment-rubric.md).
- [Mở roadmap V4](go-lab-roadmap-v4.html) trong trình duyệt để xem mockup, mini lab và checklist. [V3](go-lab-roadmap-v3.html) giữ nguyên dữ liệu cũ, không dùng chung khóa lưu hay JSON với V4.

| Thư mục | Nội dung |
| --- | --- |
| [sync-server/](sync-server/) | Server Go, bộ kiểm thử đồng bộ và phục hồi. |
| [v5/](v5/) | Mã nguồn web V6 và các phòng lab V5. |
| [curriculum/](curriculum/) | Lộ trình, phương pháp học, nguồn tài liệu và tiêu chí đánh giá. |
| [phases/](phases/) | Syllabus, module, đề bài, lab, mốc dự án và đánh giá của từng phase. |
| [practice/](practice/) | Nơi lưu bài tập, giải thuật và lab do người học tự viết. |
| [projects/devtree/](projects/devtree/) | Mốc sản phẩm và nơi phát triển DevTree. |
| [progress/](progress/) | Trạng thái học, nhật ký và kết quả đánh giá. |

## Bảo trì

Kiểm tra V6.1 từ gốc repo sau khi build web. Cần Go, Git, Python, Playwright và Chrome. Dừng server thật trước khi chạy bài kiểm thử trình duyệt vì bài này dùng cùng cổng 47831.

```powershell
go -C sync-server vet ./...
go -C sync-server test -count=1 ./...
python sync-server/browser_sync.py
```

Các bài thử dùng kho Git và hồ sơ Chrome tạm. Để kiểm tra riêng quyền đọc kho thật, đặt `$env:GOLEARN_CHECK_PRIVATE = "1"` rồi chạy `go -C sync-server test -count=1 -run TestPrivateFetch`. Bài này chỉ đọc. Nếu tái sử dụng cho tài khoản khác, cấu hình lại chủ sở hữu, tên kho và mã định danh trong [repository.go](sync-server/repository.go) trước khi đồng bộ.

Khi biên soạn V6, dùng [skill golearn-v5](.agents/skills/golearn-v5/SKILL.md), [quy trình review](v5/REVIEW.md) và [lệnh kiểm tra](v5/README.md#kiểm-tra-khi-biên-soạn). Sau khi đổi nội dung, build lại web.

Dữ liệu đề bài nằm trong `const DATA` của HTML V4. Sau khi chỉnh, chạy `python curriculum/sync_projects.py` để tạo lại 11 đề Markdown. Giữ thứ tự stage, phiên bản và checklist trong cùng phiên bản lưu trữ vì trình duyệt lưu theo chỉ số. Khi đổi thứ tự cần chuyển đổi dữ liệu hoặc tách phiên bản lưu trữ. Nếu đổi chương, đối chiếu cả bảng trong HTML và coverage.md.
