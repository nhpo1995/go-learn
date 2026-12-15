# Learning Go — Syllabus
Nguồn chính: Learning Go, Second Edition, Jon Bodner, O’Reilly, 2024. Số trang dưới đây là trang in, không phải chỉ số PDF (trang in 1 = PDF 25).

Mục tiêu: hiểu, dự đoán, vận dụng và viết Go idiomatic. Go là mục tiêu bổ trợ; ưu tiên bài ngắn 15–25 phút. Đây là bản đồ phạm vi dựa trên mục lục sách, không phải giáo án đã kiểm chứng toàn văn. Tutor phải đọc phần tương ứng trước khi dạy.

## Cách dùng cùng go-learn

Học lần lượt chương 1–16 của PDF. Trong từng chương, đi theo các đề mục, làm bài tập cuối chương rồi đối chiếu bằng chứng trong bảng dưới. Bốn phần dưới đây là cách nhóm chương của giáo trình này. [Tám phase DevTree](curriculum/roadmap.md) cung cấp ngữ cảnh thực hành. Khi một mốc cần kiến thức ở chương sau, ghi lại phần còn thiếu và tiếp tục theo thứ tự sách. Một bài làm có thể cung cấp bằng chứng cho cả chương sách và mốc DevTree.

## Phần sách 1 — Foundation
| Chương | Trang | Phạm vi | Bằng chứng hoàn thành |
|---|---|---|---|
| 1. Setting Up Your Go Environment | 1–15 | Cài đặt, module, build, fmt, vet, IDE, Playground, Makefile, compatibility, cập nhật | Tạo, build, format và kiểm tra chương trình; giải thích toolchain |
| 2. Predeclared Types and Declarations | 17–36 | Zero value, literal, bool, số, string/rune, conversion, untyped literal, var/:=, const, unused, naming | Dự đoán kiểu, giá trị và lỗi biên dịch |
| 3. Composite Types | 37–66 | Array, slice, len/cap, append, make, clear, slicing, copy, chuyển đổi array/slice, string/rune/byte, map, comma ok, set, struct, so sánh/chuyển đổi | Giải thích aliasing, dự đoán mutation, chọn cấu trúc phù hợp |
| 4. Blocks, Shadows, and Control Structures | 67–92 | Scope, shadowing, if, bốn dạng for, break/continue, range, label, switch, goto | Phát hiện shadowing, dự đoán luồng điều khiển |
| 5. Functions | 93–117 | Tham số, variadic, multiple/named returns, blank returns, function values/types, anonymous functions, closure, defer, call by value | Dự đoán defer và closure, tự viết hàm |
| 6. Pointers | 119–141 | Pointer, mutation, lựa chọn pointer, hiệu năng, zero/no value, map/slice, buffer, GC và tuning | Giải thích sao chép giá trị, mutation và trade-off |
| 7. Types, Methods, and Interfaces | 143–179 | Defined types, methods, receivers, nil, iota, embedding, composition, implicit interfaces, interface nil/comparability, any, assertion/switch, function adapters, DI, Wire, OOP | Thiết kế interface nhỏ, giải thích method set và typed nil, DI |

## Phần sách 2 — Idiomatic Go
| Chương | Trang | Phạm vi | Bằng chứng hoàn thành |
|---|---|---|---|
| 8. Generics | 181–202 | Type parameters, constraints, type terms, inference, constants, generic structures, comparable, giới hạn và idioms | Viết hàm generic và chọn khi không cần generic |
| 9. Errors | 203–221 | Error values, sentinel, wrapping, multiple errors, Is/As, defer, panic/recover, stack trace | Thiết kế error handling và kiểm tra error chain |
| 10. Modules, Packages, and Imports | 223–261 | go.mod, go/require, export, naming, doc, internal, cycles, tổ chức API, init, dependencies, MVS, versioning, vendor, publishing, replace/retract, workspace, proxy/private repos | Tổ chức module và giải thích dependency resolution |
| 11. Go Tooling | 263–286 | run/install, goimports, staticcheck/revive/golangci-lint, govulncheck, embed, generate, Makefile, build info, cross compilation, tags, versions, help | Dùng toolchain để build và kiểm tra project |

## Phần sách 3 — Practical Go
| Chương | Trang | Phạm vi | Bằng chứng hoàn thành |
|---|---|---|---|
| 12. Concurrency in Go | 287–318 | Goroutine, channel, buffering/close/range, select, loop capture, cleanup, context, backpressure, timeout, WaitGroup, Once, mutex, atomics | Viết tác vụ đồng thời có termination và giải thích race/deadlock |
| 13. The Standard Library | 319–347 | io, time/monotonic/timer, JSON/tags/streams/custom parsing, HTTP client/server/ResponseController, structured logging | Viết HTTP service nhỏ và xử lý I/O/JSON |
| 14. The Context | 349–369 | Context values, cancellation, deadline, cancellation trong code | Truyền context và dừng công việc đúng cách |
| 15. Writing Tests | 371–408 | Testing basics, failures, setup/teardown, env, testdata, cache, public API, go-cmp, table tests, parallel, coverage, fuzz, benchmark, stub, httptest, integration/build tags, race detector | Viết và chạy test có bằng chứng, phân tích kết quả |

## Phần sách 4 — Advanced Go
| Chương | Trang | Phạm vi | Bằng chứng hoàn thành |
|---|---|---|---|
| 16. Reflect, Unsafe, and Cgo | 409–438 | Reflection type/kind/value, tạo giá trị, nil, marshaler, functions/structs, giới hạn; unsafe size/offset, binary data, unexported fields, tools; cgo integration | Giải thích trade-off, thực nghiệm nhỏ và nhận diện khi không nên dùng |

## Điểm bắt đầu
Bài 1.1: môi trường, toolchain, native binary/runtime, chương trình đầu tiên, module/package. Bài 1.2 dự kiến: fmt, vet, semicolon insertion. Bài 1.3 dự kiến: IDE/Playground, Makefile, compatibility, cập nhật và thực hành chương 1. Các bài sau chia theo nội dung thực tế khi đọc sách; không bỏ qua exercises hoặc mục nhỏ mà không ghi lý do.

| Bài | Trang in (trang PDF) | Việc người học làm |
| --- | --- | --- |
| 1.1 | 1–4 (25–28) | Trả lời hai câu đang chờ rồi thực hành tạo module và chạy chương trình. Phần so sánh với Java và câu hỏi GC là phần tutor bổ sung. |
| 1.2 | 5–7 (29–31) | Dự đoán tác động của một thay đổi xuống dòng, thử format và build, rồi đọc chẩn đoán của vet trên ví dụ trong sách. Có thể dùng kết quả cho bài tập 3 cuối chương. |
| 1.3 | 8–15 (32–39) | Chia thành hai phiên nếu cần. Thử Playground, đọc Makefile và thực hiện target clean trong thư mục bài tập. Giải thích phạm vi cam kết tương thích, sau đó đối chiếu ba bài tập trang 14–15 và ghi phần còn thiếu. |

### Tiêu chí hoàn thành bài 1.1

- Giải thích bằng lời của mình cả hai câu hỏi về triển khai service và garbage collection trong mục “Điểm tiếp tục chính xác” của [hồ sơ tiến độ](LEARNING_PROGRESS.md).
- Tự tạo module và chương trình đầu tiên, chạy bằng `go run .`, build bằng `go build .`, rồi chạy trực tiếp file vừa build. Đối chiếu đầu ra của hai lần chạy. Xem [bài thực hành](practice/hello/README.md).

### Bài dự đoán chuẩn bị cho chương 12

Ở chương 3, cho người học dự đoán hai slice sẽ thấy giá trị nào sau khi sửa phần tử hoặc gọi `append`. Ở chương 5, yêu cầu dự đoán giá trị closure đọc khi được gọi. Ở chương 6, hỏi thay đổi nào bên gọi quan sát được sau một lời gọi hàm. Đến chương 12, dùng lại một ví dụ đã học và thêm goroutine để người học xác định dữ liệu dùng chung và chỗ cần đồng bộ.
