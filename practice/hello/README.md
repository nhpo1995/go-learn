# Bài 1.1 · Chạy chương trình Go đầu tiên

Làm phần này trên máy tính sau khi đã học cách build và chạy. Mở PowerShell trong thư mục `practice/hello/`.

1. Chạy `go version` và ghi lại kết quả. Nếu PowerShell chưa nhận lệnh, kiểm tra cài đặt Go và biến `PATH`, rồi mở lại terminal.
   -> go version go1.27.5 windows/amd64
2. Khởi tạo module bằng `go mod init example.com/hello`. Nếu tiếp tục một lần làm dở và đã có `go.mod`, dùng lại module đó.
   -> created
3. Tự viết `main.go` để in một dòng do bạn chọn.
   -> .\practice\hello\main.go
4. Chạy `go run .` và ghi lại đầu ra.
   -> Hello, World!
5. Chạy `go build .`, tìm file `hello.exe` vừa tạo và chạy `.\hello.exe`. So sánh kết quả với bước 4.
   -> .\practice\hello\hello.exe
   -> Hello, World!
   Khi trao đổi với tutor, gửi đường dẫn code và kết quả bạn quan sát được. Nếu dừng giữa chừng, gửi lệnh cuối cùng đã thử cùng thông báo lỗi để buổi sau tiếp tục đúng bước.
