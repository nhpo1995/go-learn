# Lab Phase 01

## Bài 1.3 · Kiểm tra chuỗi build

Nguồn chính là *Learning Go* 2e, chương 1, tr. 5–7 và 12–15. Thực hiện sau [phần giải thích và dự đoán](../modules/README.md). Dùng một bản sao riêng của `go.mod`, `main.go` và `Makefile` từ [hello](../../../practice/hello/), không sao chép binary cũ. Chạy lệnh tại thư mục bản sao.

1. Đọc Makefile. Dùng `make -n build` để xem các lệnh dự kiến. Lần chạy thử này chưa thực thi `vet` hay build.
2. Tự tạo lại lỗi thiếu đối số định dạng từng gặp ở bài 1.2. Chạy `make build`, ghi các lệnh thực sự xuất hiện, chẩn đoán và mã thoát (`$LASTEXITCODE` ngay sau lệnh trong PowerShell).
3. Sửa đúng lỗi vừa tạo rồi chạy lại cùng lệnh. Đối chiếu hai lần với dự đoán và kiểm tra file sinh ra. Giải thích vì sao nhìn thấy một binary có sẵn chưa chứng minh lần build mới thành công.
4. Với bài tập 2, phân biệt tên `clear` hiện có và tên `clean` sách yêu cầu. Tra `go help clean`, tự bổ sung target theo đề trong bản sao. Kiểm tra binary trước và sau `make clean`, bảo đảm mã nguồn còn nguyên và build lại được.

**Bằng chứng.** Gửi dự đoán, log ngắn của hai lần chạy, kết quả dọn file và đường dẫn Makefile tự sửa. Nếu chưa có máy hoặc thiếu Make, ghi phần chưa chạy. Không suy ra kết quả từ `-n`.

## Chương 3 · Hai danh sách có cùng thay đổi không?

Nguồn chính là *Learning Go* 2e, chương 3, tr. 37–50. Dùng hai tên `src` và `README.md`. Mỗi lượt bắt đầu lại từ dữ liệu gốc, dự đoán trước khi tự viết và chạy.

| Lượt | Thiết lập | Việc thử |
| --- | --- | --- |
| 1 | A là array hai chuỗi, gán A cho B | Sửa phần tử đầu qua B rồi đọc cả hai |
| 2 | A là slice hai chuỗi, gán A cho B | Lặp lại thao tác của lượt 1 |
| 3 | A là slice có độ dài 2, capacity 3, gán A cho B | Thêm một tên vào B bằng `append`, lưu kết quả vào B, rồi sửa phần tử đầu qua B |
| 4 | Chỉ đổi capacity ban đầu thành 2 | Lặp lại lượt 3 |

Ghi giá trị, `len` và `cap` của từng biến trước và sau. Vẽ hai biến và vùng phần tử mỗi biến sử dụng. Giải thích lượt nào sửa qua B làm đổi phần tử A quan sát được. Không yêu cầu đoán con số capacity mới sau khi cấp phát lại. Lưu một trường hợp để dùng lại ở chương 12.
