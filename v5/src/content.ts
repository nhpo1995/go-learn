export const steps = [
  "Đọc Makefile",
  "Mô phỏng chuỗi build",
  "Lab · Hai lần build",
  "Thử thách · clean",
  "Cập nhật Go",
  "Tự đánh giá",
];
export const makefile = String.raw`.DEFAULT_GOAL := run

.PHONY: vet build run

vet:
	go vet .

build: vet
	go build .

run: build
	.\hello.exe

clear:
	go clean .`;
export const questions = [
  {
    q: "Bạn gọi make vet. Sau khi kiểm tra thành công, Make làm gì?",
    a: ["Chạy cả build và run", "Dừng sau vet", "Chạy riêng build"],
    correct: 1,
    why: "Make chỉ tìm các điều kiện cần để thực hiện target được gọi. build cần vet, còn vet không cần build hay run.",
  },
  {
    q: "make -n build in ra go build . nhưng không có hello.exe mới. Vì sao?",
    a: ["Đây là bản xem trước", "Go đã tự chạy clean", "vet chắc chắn đã lỗi"],
    correct: 0,
    why: "Với các recipe trong lab, -n in lệnh dự kiến mà không thực thi chúng. Bạn chưa có kết quả của vet.",
  },
  {
    q: "Sau một lần build thành công, bạn sửa sai Printf rồi make build thất bại. File hello.exe vẫn còn. Kết luận nào hợp lý?",
    a: [
      "Bản mới đã build được",
      "Make tự hoàn tác mã nguồn",
      "Có thể đó là binary cũ",
    ],
    correct: 2,
    why: "Lỗi ở vet ngăn go build chạy. Hãy xem log và mã thoát ngay sau lệnh, vì file của lần trước có thể vẫn còn.",
  },
  {
    q: "Trong thư mục có file tên clean. Cách nào giữ cho tác vụ dọn luôn được gọi khi chạy make clean?",
    a: [
      "Khai báo clean trong .PHONY",
      "Đặt clean sau run",
      "Đổi default thành clean",
    ],
    correct: 0,
    why: "Một target thường không có prerequisite có thể bị coi là đã cập nhật nếu file cùng tên tồn tại. .PHONY cho Make biết đây là tên tác vụ.",
  },
  {
    q: "Sau khi thay toolchain Go, điều gì xảy ra với hello.exe đã phát hành?",
    a: [
      "Nó tự thay runtime",
      "Nó vẫn giữ mã đã biên dịch",
      "Cần cài Go trên máy chạy",
    ],
    correct: 1,
    why: "Đổi công cụ build không viết lại file đã phát hành. Muốn nhận bản sửa runtime phải build và phân phối lại.",
  },
];
export const review = [
  [
    "go run . và go build . khác nhau ở đâu?",
    "Cả hai đều biên dịch. go run chạy chương trình, còn go build cho package main ở đây tạo executable để dùng lại.",
  ],
  [
    "Máy đích không cài Go. Vì sao chương trình Hello vẫn có GC?",
    "Runtime Go được liên kết vào executable khi biên dịch.",
  ],
  [
    "Đổi thụt lề và bỏ đối số %s là hai lỗi khác nhau thế nào?",
    "go fmt chuẩn hóa định dạng của mã hợp lệ. go vet có thể phát hiện Printf thiếu đối số. fmt không tự bổ sung dữ liệu.",
  ],
];
