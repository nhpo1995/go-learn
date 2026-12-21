# Bài ngắn · Danh sách con của thư mục

Dùng [cây mẫu](../project/README.md) trong ba lượt riêng theo *Learning Go* 2e. Mỗi lượt chỉ dùng kiến thức đã học. Tự viết trong [practice](../../../practice/), giữ lại kết quả để dùng cho DevTree.

1. **Chương 2, tr. 17–33.** Biểu diễn một mục bằng tên, cờ thư mục và kích thước. So sánh file rỗng với thư mục khi cùng có kích thước ghi nhận bằng 0. Giải thích dữ liệu nào cho phép phân biệt hai mục.
2. **Chương 3, tr. 37–64.** Lưu hai mục con trực tiếp của `demo` theo thứ tự `src`, `README.md`. Thực hiện [lab sao chép](../labs/README.md) trước khi chọn cách tạo danh sách có thể sửa độc lập.
3. **Chương 4, tr. 67–89.** Chỉ in tên con trực tiếp, mỗi tên một dòng, rồi in số thư mục trực tiếp ở dòng cuối. Giữ thứ tự đầu vào.

| Đầu vào lượt 3 | Các dòng mong đợi theo thứ tự |
| --- | --- |
| Hai mục con của `demo` | `src`, `README.md`, `1` |
| Chỉ có file `README.md` | `README.md`, `0` |
| Danh sách rỗng | `0` |

Nếu số đếm không đổi dù đã gặp thư mục, kiểm tra biến nào được ghi trong vòng lặp và biến nào được đọc sau đó. Chưa cần duyệt vào `src` hay đọc ổ đĩa.
