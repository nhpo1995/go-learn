# Static Directory Tree

**Đầu vào.** Cây trong bộ nhớ có một thư mục gốc. Mỗi mục có tên và loại file hoặc thư mục. Thư mục chứa danh sách con theo thứ tự đã cho. Dữ liệu đầu vào không có chu trình. Chưa đọc ổ đĩa, phân tích cờ CLI hay gọi HTTP.

**Đầu ra.** Một mục mỗi dòng, thụt hai dấu cách cho mỗi cấp, thêm `/` sau tên thư mục. Ví dụ với gốc `demo`, hai con `src` và `README.md`, trong `src` có file `main.go`:

```text
demo/
  src/
    main.go
  README.md
```

## Phát triển từng bước

- Chương 2–4 dùng [bài một cấp](../exercises/README.md). Số đếm là bài luyện vòng lặp, không in vào cây hoàn chỉnh.
- Chương 5–7 tách tạo dòng khỏi in, xác định thao tác nào được phép sửa dữ liệu, rồi biểu diễn các cấp lồng nhau. Nếu chưa quen duyệt cây, tutor minh họa thứ tự trên giấy. Để phần so sánh thuật toán cho Phase 02.
- Chương 9 trả lỗi khi gặp tên rỗng, giữ được nguyên nhân và vị trí mục lỗi. Chương 10 tách phần xử lý dùng lại được khỏi chương trình gọi.
- Chương 15 dùng kiểm thử theo bảng cho các ca dưới đây. Trước đó có thể kiểm tra thủ công. Xem [nguồn đọc theo mục tiêu](../syllabus.md#tài-liệu-theo-mục-tiêu).

## Ca nghiệm thu

| Ca | Thao tác | Mong đợi |
| --- | --- | --- |
| Cây mẫu | Hiển thị cây trên | Đúng bốn dòng, đúng thứ tự và độ thụt |
| Gốc rỗng | Dùng thư mục `empty` không có con | Một dòng `empty/` và không có lỗi |
| Tên rỗng | Đổi tên file trong `src` thành chuỗi rỗng | Trả lỗi nhận diện được nguyên nhân và thư mục chứa mục sai |
| Gọi lại | Hiển thị hai lần cùng cây mẫu | Hai kết quả giống nhau, dữ liệu đầu vào giữ nguyên |

Lưu bài làm trong [DevTree](../../../projects/devtree/) khi đã tích hợp. Gửi đường dẫn, kết quả từng ca và giải thích một lựa chọn thiết kế để [đánh giá phase](../assessment/README.md).
