# Go Systems & Tools Engineering

GoLearn V6 là chương trình tự học Go cho người đã biết Java, dựa trên *Learning Go*, Second Edition. Lộ trình có **116 bài kiến thức, 16 bài ôn chương và 36 phiên bản dự án** trong 11 stage. Hai phiên bản là tùy chọn. Bạn có thể tự học từ CLI đầu tiên đến công cụ quản lý workspace có Git, cây thư mục sống và terminal.

**[Xem điểm dừng và lịch ôn](LEARNING_PROGRESS.md)** · [Bản đồ 116 bài](phases/knowledge/README.md) · [Danh sách dự án](curriculum/roadmap.md) · [Hướng dẫn web](v5/README.md)

## Mở web lần đầu trên máy khác

Các lệnh dưới đây dùng PowerShell trên Windows. Cài Git, Node.js kèm npm để build web, Go để chạy bài tập và GNU Make cho bài 1.3. Môi trường đã kiểm tra dùng Node.js 26.15.1 và Go 1.27.5. Module của lab Makefile khai báo Go 1.27.5.

```powershell
git clone https://github.com/nhpo1995/go-learn.git
Set-Location go-learn
node --version
npm.cmd --version
go version
make --version
npm.cmd --prefix v5 ci
npm.cmd --prefix v5 run build
Start-Process .\v5\dist\index.html
```

V6 vẫn dùng thư mục `v5` để giữ đường dẫn và dữ liệu cũ. Lần cài đầu cần mạng. File `v5/dist/index.html` được tạo trên máy sau khi build, có thể mở lại trực tiếp khi offline. Nếu chỉ muốn mở web thì chưa cần Go hay Make. Khi thiếu lệnh, kiểm tra PATH rồi mở lại PowerShell.

**Nếu đã clone**, mở PowerShell tại thư mục gốc, kiểm tra `git status` và lưu các thay đổi đang làm trước khi cập nhật.

```powershell
git pull --ff-only origin main
npm.cmd --prefix v5 ci
npm.cmd --prefix v5 run build
Start-Process .\v5\dist\index.html
```

## Tiếp tục đúng bài đang học

Đọc mục **Điểm tiếp tục** và lịch ôn trong [LEARNING_PROGRESS.md](LEARNING_PROGRESS.md) trước mỗi buổi. Nút **Tiếp tục lab** trên trang chủ dẫn đến bài 1.3 cũ. Khi đã chuyển bài, hãy theo hồ sơ và tìm tên bài trên web.

Ví dụ với **bài 1.3 Makefile**, bạn đã dự đoán điều xảy ra khi vet lỗi. Phần còn lại là thực nghiệm.

1. Tìm **Makefile và quan hệ phụ thuộc** trong **Theo stage** để ôn cơ chế nếu cần. Mở **Tiếp tục lab** để vào phòng lab V5.
2. Trong thư mục gốc, chạy các lệnh dưới đây. Bản sao lab đã có trong Git. Giữ nguyên bài gốc trong `practice/hello`.

   ```powershell
   Push-Location .\practice\labs\makefile-1-3
   make -n build
   Pop-Location
   ```

3. Làm theo [đề lab 1.3](phases/phase-01-go-foundation/labs/README.md) trong thư mục bản sao. So hai lần `make build` trước và sau khi sửa lỗi thiếu đối số Printf. Ghi log và `$LASTEXITCODE` ngay sau mỗi lần chạy. Sau đó thực hành target `clean`. Lệnh `make -n build` chỉ in kế hoạch.
4. Mở **Project → Hello CLI V0.2 → Nghiệm thu** để kiểm tra từng ca trên code của mình.

## Cách học một buổi

Ưu tiên **Theo stage** để học kiến thức trước phiên bản dự án cần dùng. Dùng **16 chương** để tra lỗ hổng và làm ba bài tập cuối mỗi chương. Dùng **Project** để xem đề, mockup và tiêu chí nghiệm thu.

| Bước | Việc cần làm |
| --- | --- |
| Kiến thức | Chọn chế độ **Tự học**. Đọc cơ chế, xem sơ đồ từng bước và thử giải thích bằng lời của mình. |
| Mini lab | Ghi dự đoán trước khi chạy `go run probe.go`. Dán stdout, đối chiếu và tìm bước đầu tiên khác dự đoán. Chạy riêng lab bổ sung nếu có. |
| Tự code | Sửa ví dụ, tải `practice.go` và `practice_test.go` vào cùng thư mục riêng của bài. Chạy đúng lệnh trên web. Nếu kẹt, mở từng gợi ý. |
| Quiz và ôn | Chọn mức tự tin, tự trả lời tình huống mới rồi mở phần đối chiếu. Dùng chế độ **Thử thách** khi ôn lại. |
| Project | Tự triển khai trong thư mục dự án, chạy từng ca nghiệm thu, lưu log và ghi một cải tiến có thể kiểm tra lại. |

Mỗi lượt có thể dành 15–25 phút cho một mục tiêu. Test của phần **Tự code** chỉ so stdout một ca. Trước khi chuyển bài, hãy đổi thêm một đầu vào, dự đoán và giải thích kết quả. Ghi câu còn vướng để ôn sau 1, 3, 7, 14 và 30 ngày.

## Đồng bộ khi đổi máy

| Dữ liệu | Cách chuyển |
| --- | --- |
| Điểm dừng, lịch ôn, bằng chứng và code | Cập nhật [hồ sơ](LEARNING_PROGRESS.md) theo việc đã thực hiện. Ghi bài đang học, điều đã thử, đường dẫn code và bước tiếp theo. Commit và push các file liên quan rồi pull trên máy kia. |
| Bản nháp, ghi chú, quiz và log trên web | Trước khi rời máy cũ, chọn **Xuất JSON** ở từng bài cần chuyển. Chuyển file riêng, mở đúng bài và đúng phiên bản trên máy mới rồi **Nhập JSON**. Lab V5 và bài V6 có dữ liệu riêng. |
| Web offline, thư viện, binary và PDF sách | Build lại trên máy mới. Nếu cần tra sách, chép bản PDF của bạn vào `pdf/`. |

**Git không đồng bộ dữ liệu trình duyệt.** Đánh dấu đã xem trên web cũng không tự sửa hồ sơ. Xuất JSON trước khi đổi trình duyệt, đổi đường dẫn hoặc xóa dữ liệu trang.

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
| [v5/](v5/) | Mã nguồn web V6 và các phòng lab V5. |
| [curriculum/](curriculum/) | Lộ trình, phương pháp học, nguồn tài liệu và tiêu chí đánh giá. |
| [phases/](phases/) | Syllabus, module, đề bài, lab, mốc dự án và đánh giá của từng phase. |
| [practice/](practice/) | Nơi lưu bài tập, giải thuật và lab do người học tự viết. |
| [projects/devtree/](projects/devtree/) | Mốc sản phẩm và nơi phát triển DevTree. |
| [progress/](progress/) | Trạng thái học, nhật ký và kết quả đánh giá. |

## Bảo trì

Khi biên soạn V6, dùng [skill golearn-v5](.agents/skills/golearn-v5/SKILL.md), [quy trình review](v5/REVIEW.md) và [lệnh kiểm tra](v5/README.md#kiểm-tra-khi-biên-soạn). Sau khi đổi nội dung, build lại web.

Dữ liệu đề bài nằm trong `const DATA` của HTML V4. Sau khi chỉnh, chạy `python curriculum/sync_projects.py` để tạo lại 11 đề Markdown. Giữ thứ tự stage, phiên bản và checklist trong cùng phiên bản lưu trữ vì trình duyệt lưu theo chỉ số. Khi đổi thứ tự cần chuyển đổi dữ liệu hoặc tách phiên bản lưu trữ. Nếu đổi chương, đối chiếu cả bảng trong HTML và coverage.md.
