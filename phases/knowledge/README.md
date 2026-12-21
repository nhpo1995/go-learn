# Bản đồ bài kiến thức V6

Nguồn chính là Learning Go, Second Edition, Jon Bodner, 2024. Số trang dưới đây là trang in. Cộng 24 để mở PDF của repo. [Danh mục đề mục gốc](../projects/coverage.md).

Mỗi dòng dẫn đến một bài kiến thức và dự án áp dụng đầu tiên. File JSON cùng thư mục chứa lời giảng, ngoại lệ, sơ đồ, hai chương trình thử, nhiệm vụ và câu hỏi. Đọc thêm reviews.json để kiểm tra bài tập và câu tổng kết. Các liên kết HTML cần build ứng dụng trước. Không dùng bảng này làm hồ sơ hoàn thành.

## Chương 1 · [Bài tập và tổng kết](../../v5/dist/index.html#review-1)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Toolchain và môi trường](../../v5/dist/index.html#chapter-k1-1) | 1 · Installing the Go Tools<br>2 · Troubleshooting Your Go Installation<br>2 · Go Tooling | [hello-0.1](../../v5/dist/index.html#project-hello-0.1) |
| [Module, package và điểm vào](../../v5/dist/index.html#chapter-k1-2) | 3 · Your First Go Program<br>3 · Making a Go Module<br>4 · go build | [hello-0.1](../../v5/dist/index.html#project-hello-0.1) |
| [Định dạng và lỗi Printf](../../v5/dist/index.html#chapter-k1-3) | 5 · go fmt<br>7 · go vet | [hello-0.1](../../v5/dist/index.html#project-hello-0.1) |
| [IDE và môi trường chạy](../../v5/dist/index.html#chapter-k1-4) | 8 · Choose Your Tools<br>8 · Visual Studio Code<br>9 · GoLand<br>10 · The Go Playground | [hello-0.2](../../v5/dist/index.html#project-hello-0.2) |
| [Makefile và quan hệ phụ thuộc](../../v5/dist/index.html#chapter-k1-5) | 12 · Makefiles | [hello-0.2](../../v5/dist/index.html#project-hello-0.2) |
| [Tương thích và cập nhật Go](../../v5/dist/index.html#chapter-k1-6) | 13 · The Go Compatibility Promise<br>14 · Staying Up-to-Date | [hello-0.2](../../v5/dist/index.html#project-hello-0.2) |

## Chương 2 · [Bài tập và tổng kết](../../v5/dist/index.html#review-2)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Kiểu có sẵn và zero value](../../v5/dist/index.html#chapter-k2-1) | 17 · The Predeclared Types<br>17 · The Zero Value | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Literal và biểu thức bool](../../v5/dist/index.html#chapter-k2-2) | 18 · Literals<br>19 · Booleans | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Số nguyên, số thực và overflow](../../v5/dist/index.html#chapter-k2-3) | 20 · Numeric Types | [utility-0.1](../../v5/dist/index.html#project-utility-0.1) |
| [Chuỗi, ký tự và rune](../../v5/dist/index.html#chapter-k2-4) | 25 · A Taste of Strings and Runes | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Ép kiểu và chia số](../../v5/dist/index.html#chapter-k2-5) | 26 · Explicit Type Conversion<br>27 · Literals Are Untyped | [utility-0.1](../../v5/dist/index.html#project-utility-0.1) |
| [var, khai báo ngắn và phép gán](../../v5/dist/index.html#chapter-k2-6) | 28 · var Versus := | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Hằng có kiểu và chưa định kiểu](../../v5/dist/index.html#chapter-k2-7) | 30 · Using const<br>32 · Typed and Untyped Constants | [utility-0.1](../../v5/dist/index.html#project-utility-0.1) |
| [Tên biến và lỗi unused](../../v5/dist/index.html#chapter-k2-8) | 32 · Unused Variables<br>33 · Naming Variables and Constants | [utility-0.1](../../v5/dist/index.html#project-utility-0.1) |

## Chương 3 · [Bài tập và tổng kết](../../v5/dist/index.html#review-3)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Array và slice lưu gì?](../../v5/dist/index.html#chapter-k3-1) | 37 · Arrays—Too Rigid to Use Directly<br>39 · Slices | [expense-0.1](../../v5/dist/index.html#project-expense-0.1) |
| [len, cap, make và append](../../v5/dist/index.html#chapter-k3-2) | 41 · len<br>41 · append<br>42 · Capacity<br>43 · make | [expense-0.1](../../v5/dist/index.html#project-expense-0.1) |
| [Cắt slice và xóa dữ liệu](../../v5/dist/index.html#chapter-k3-3) | 44 · Emptying a Slice<br>45 · Declaring Your Slice<br>46 · Slicing Slices | [expense-0.2](../../v5/dist/index.html#project-expense-0.2) |
| [copy và chuyển đổi mảng](../../v5/dist/index.html#chapter-k3-4) | 49 · copy<br>50 · Converting Arrays to Slices<br>51 · Converting Slices to Arrays | [expense-0.2](../../v5/dist/index.html#project-expense-0.2) |
| [Đếm và cắt UTF-8](../../v5/dist/index.html#chapter-k3-5) | 52 · Strings and Runes and Bytes | [expense-0.1](../../v5/dist/index.html#project-expense-0.1) |
| [Map và khóa vắng](../../v5/dist/index.html#chapter-k3-6) | 56 · Maps<br>57 · Reading and Writing a Map<br>58 · The comma ok Idiom | [expense-1.0](../../v5/dist/index.html#project-expense-1.0) |
| [Tập hợp và so sánh map](../../v5/dist/index.html#chapter-k3-7) | 59 · Deleting from Maps<br>59 · Emptying a Map<br>59 · Comparing Maps<br>60 · Using Maps as Sets | [expense-1.0](../../v5/dist/index.html#project-expense-1.0) |
| [Struct và bản sao](../../v5/dist/index.html#chapter-k3-8) | 61 · Structs<br>63 · Anonymous Structs<br>64 · Comparing and Converting Structs | [expense-0.1](../../v5/dist/index.html#project-expense-0.1) |

## Chương 4 · [Bài tập và tổng kết](../../v5/dist/index.html#review-4)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Block, if và che biến](../../v5/dist/index.html#chapter-k4-1) | 67 · Blocks<br>68 · Shadowing Variables<br>71 · if | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Vòng lặp và điểm dừng](../../v5/dist/index.html#chapter-k4-2) | 72 · for, Four Ways<br>72 · The Complete for Statement<br>73 · The Condition-Only for Statement<br>74 · The Infinite for Statement<br>75 · break and continue | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [range, nhãn và vòng lồng](../../v5/dist/index.html#chapter-k4-3) | 76 · The for-range Statement<br>82 · Labeling Your for Statements<br>83 · Choosing the Right for Statement | [expense-0.1](../../v5/dist/index.html#project-expense-0.1) |
| [switch và điều kiện có thứ tự](../../v5/dist/index.html#chapter-k4-4) | 84 · switch<br>87 · Blank Switches<br>89 · Choosing Between if and switch | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [goto và giới hạn phạm vi](../../v5/dist/index.html#chapter-k4-5) | 89 · goto—Yes, goto | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |

## Chương 5 · [Bài tập và tổng kết](../../v5/dist/index.html#review-5)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Hàm, tham số và variadic](../../v5/dist/index.html#chapter-k5-1) | 93 · Declaring and Calling Functions<br>94 · Simulating Named and Optional Parameters<br>95 · Variadic Input Parameters and Slices | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Nhiều giá trị trả về](../../v5/dist/index.html#chapter-k5-2) | 96 · Multiple Return Values<br>97 · Multiple Return Values Are Multiple Values<br>97 · Ignoring Returned Values | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Kết quả có tên](../../v5/dist/index.html#chapter-k5-3) | 98 · Named Return Values<br>99 · Blank Returns—Never Use These! | [utility-0.1](../../v5/dist/index.html#project-utility-0.1) |
| [Hàm cũng là giá trị](../../v5/dist/index.html#chapter-k5-4) | 100 · Functions Are Values<br>103 · Function Type Declarations<br>103 · Anonymous Functions | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [Closure và trạng thái riêng](../../v5/dist/index.html#chapter-k5-5) | 105 · Closures<br>107 · Passing Functions as Parameters<br>108 · Returning Functions from Functions | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [defer và thứ tự dọn dẹp](../../v5/dist/index.html#chapter-k5-6) | 109 · defer | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [Truyền tham trị](../../v5/dist/index.html#chapter-k5-7) | 114 · Go Is Call by Value | [expense-0.2](../../v5/dist/index.html#project-expense-0.2) |

## Chương 6 · [Bài tập và tổng kết](../../v5/dist/index.html#review-6)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Địa chỉ và quyền sửa](../../v5/dist/index.html#chapter-k6-1) | 119 · A Quick Pointer Primer<br>123 · Don’t Fear the Pointers<br>125 · Pointers Indicate Mutable Parameters | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Khi nào cần con trỏ?](../../v5/dist/index.html#chapter-k6-2) | 129 · Pointers Are a Last Resort<br>130 · Pointer Passing Performance<br>131 · The Zero Value Versus No Value | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Map, slice và buffer dùng lại](../../v5/dist/index.html#chapter-k6-3) | 131 · The Difference Between Maps and Slices<br>135 · Slices as Buffers | [expense-0.2](../../v5/dist/index.html#project-expense-0.2) |
| [GC và chi phí cấp phát](../../v5/dist/index.html#chapter-k6-4) | 136 · Reducing the Garbage Collector’s Workload<br>139 · Tuning the Garbage Collector | [live-0.1](../../v5/dist/index.html#project-live-0.1) |

## Chương 7 · [Bài tập và tổng kết](../../v5/dist/index.html#review-7)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Kiểu riêng và method set](../../v5/dist/index.html#chapter-k7-1) | 143 · Types in Go<br>144 · Methods<br>145 · Pointer Receivers and Value Receivers | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Receiver nil và method value](../../v5/dist/index.html#chapter-k7-2) | 148 · Code Your Methods for nil Instances<br>149 · Methods Are Functions Too<br>150 · Functions Versus Methods | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Đơn vị, enum và iota](../../v5/dist/index.html#chapter-k7-3) | 150 · Type Declarations Aren’t Inheritance<br>151 · Types Are Executable Documentation<br>152 · iota Is for Enumerations—Sometimes | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Embedding và composition](../../v5/dist/index.html#chapter-k7-4) | 154 · Use Embedding for Composition<br>156 · Embedding Is Not Inheritance | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [Interface nhỏ do bên dùng định nghĩa](../../v5/dist/index.html#chapter-k7-5) | 157 · A Quick Lesson on Interfaces<br>158 · Interfaces Are Type-Safe Duck Typing<br>162 · Embedding and Interfaces<br>162 · Accept Interfaces, Return Structs | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [Typed nil và phép so sánh](../../v5/dist/index.html#chapter-k7-6) | 164 · Interfaces and nil<br>165 · Interfaces Are Comparable | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [any, assertion và type switch](../../v5/dist/index.html#chapter-k7-7) | 166 · The Empty Interface Says Nothing<br>167 · Type Assertions and Type Switches<br>170 · Use Type Assertions and Type Switches Sparingly | [task-0.3](../../v5/dist/index.html#project-task-0.3) |
| [Adapter hàm và tiêm phụ thuộc](../../v5/dist/index.html#chapter-k7-8) | 173 · Function Types Are a Bridge to Interfaces<br>174 · Implicit Interfaces Make Dependency Injection Easier<br>178 · Wire<br>178 · Go Isn’t Particularly Object-Oriented (and That’s Great) | [task-0.2](../../v5/dist/index.html#project-task-0.2) |

## Chương 8 · [Bài tập và tổng kết](../../v5/dist/index.html#review-8)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Thuật toán và tham số kiểu](../../v5/dist/index.html#chapter-k8-1) | 181 · Generics Reduce Repetitive Code and Increase Type Safety<br>184 · Introducing Generics in Go<br>187 · Generic Functions Abstract Algorithms | [devtree-0.0](../../v5/dist/index.html#project-devtree-0.0) |
| [Type set và toán tử](../../v5/dist/index.html#chapter-k8-2) | 188 · Generics and Interfaces<br>190 · Use Type Terms to Specify Operators | [devtree-0.0](../../v5/dist/index.html#project-devtree-0.0) |
| [Suy luận kiểu và hằng](../../v5/dist/index.html#chapter-k8-3) | 193 · Type Inference and Generics<br>193 · Type Elements Limit Constants | [devtree-0.0](../../v5/dist/index.html#project-devtree-0.0) |
| [Cấu trúc generic và comparable](../../v5/dist/index.html#chapter-k8-4) | 194 · Combining Generic Functions with Generic Data Structures<br>196 · More on comparable | [devtree-0.0](../../v5/dist/index.html#project-devtree-0.0) |
| [Giới hạn và thư viện generic](../../v5/dist/index.html#chapter-k8-5) | 198 · Things That Are Left Out<br>199 · Idiomatic Go and Generics<br>201 · Adding Generics to the Standard Library<br>201 · Future Features Unlocked | [devtree-0.0](../../v5/dist/index.html#project-devtree-0.0) |

## Chương 9 · [Bài tập và tổng kết](../../v5/dist/index.html#review-9)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Lỗi là kết quả của hàm](../../v5/dist/index.html#chapter-k9-1) | 203 · How to Handle Errors: The Basics<br>205 · Use Strings for Simple Errors | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Sentinel và lỗi có dữ liệu](../../v5/dist/index.html#chapter-k9-2) | 205 · Sentinel Errors<br>208 · Errors Are Values | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Bọc lỗi và tìm nguyên nhân](../../v5/dist/index.html#chapter-k9-3) | 210 · Wrapping Errors<br>212 · Wrapping Multiple Errors<br>214 · Is and As | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Giữ cả lỗi xử lý và lỗi đóng](../../v5/dist/index.html#chapter-k9-4) | 217 · Wrapping Errors with defer | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [panic, recover và stack trace](../../v5/dist/index.html#chapter-k9-5) | 218 · panic and recover<br>220 · Getting a Stack Trace from an Error | [devtree-0.2](../../v5/dist/index.html#project-devtree-0.2) |

## Chương 10 · [Bài tập và tổng kết](../../v5/dist/index.html#review-10)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Repository, module và package](../../v5/dist/index.html#chapter-k10-1) | 223 · Repositories, Modules, and Packages<br>224 · Using go.mod<br>225 · Use the go Directive to Manage Go Build Versions<br>226 · The require Directive | [hello-0.1](../../v5/dist/index.html#project-hello-0.1) |
| [Tách và import package](../../v5/dist/index.html#chapter-k10-2) | 227 · Building Packages<br>227 · Importing and Exporting<br>227 · Creating and Accessing a Package | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [Tên package và tài liệu API](../../v5/dist/index.html#chapter-k10-3) | 230 · Naming Packages<br>230 · Overriding a Package’s Name<br>231 · Documenting Your Code with Go Doc Comments | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [internal và vòng import](../../v5/dist/index.html#chapter-k10-4) | 234 · Using the internal Package<br>235 · Avoiding Circular Dependencies<br>236 · Organizing Your Module | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Đổi API và thời điểm khởi tạo](../../v5/dist/index.html#chapter-k10-5) | 238 · Gracefully Renaming and Reorganizing Your API<br>239 · Avoiding the init Function if Possible | [task-0.1](../../v5/dist/index.html#project-task-0.1) |
| [Dependency và MVS](../../v5/dist/index.html#chapter-k10-6) | 240 · Working with Modules<br>240 · Importing Third-Party Code<br>245 · Working with Versions<br>247 · Minimal Version Selection | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [Nâng cấp và vendor](../../v5/dist/index.html#chapter-k10-7) | 248 · Updating to Compatible Versions<br>248 · Updating to Incompatible Versions<br>250 · Vendoring<br>251 · Using pkg.go.dev | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Phát hành, replace và retract](../../v5/dist/index.html#chapter-k10-8) | 251 · Publishing Your Module<br>252 · Versioning Your Module<br>254 · Overriding Dependencies<br>255 · Retracting a Version of Your Module | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Workspace nhiều module](../../v5/dist/index.html#chapter-k10-9) | 255 · Using Workspaces to Modify Modules Simultaneously | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Proxy và module riêng](../../v5/dist/index.html#chapter-k10-10) | 259 · Module Proxy Servers<br>259 · Specifying a Proxy Server<br>260 · Using Private Repositories<br>260 · Additional Details | [release-0.1](../../v5/dist/index.html#project-release-0.1) |

## Chương 11 · [Bài tập và tổng kết](../../v5/dist/index.html#review-11)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Chạy thử, cài công cụ và định dạng import](../../v5/dist/index.html#chapter-k11-1) | 263 · Using go run to Try Out Small Programs<br>264 · Adding Third-Party Tools with go install<br>266 · Improving Import Formatting with goimports | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Chọn công cụ kiểm tra chất lượng](../../v5/dist/index.html#chapter-k11-2) | 267 · Using Code-Quality Scanners<br>268 · staticcheck<br>269 · revive<br>270 · golangci-lint<br>272 · Using govulncheck to Scan for Vulnerable Dependencies | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Nhúng tài nguyên](../../v5/dist/index.html#chapter-k11-3) | 274 · Embedding Content into Your Program<br>277 · Embedding Hidden Files | [release-1.0](../../v5/dist/index.html#project-release-1.0) |
| [Sinh mã có kiểm soát](../../v5/dist/index.html#chapter-k11-4) | 278 · Using go generate<br>281 · Working with go generate and Makefiles | [release-1.0](../../v5/dist/index.html#project-release-1.0) |
| [Build info, build tags và cross-build](../../v5/dist/index.html#chapter-k11-5) | 281 · Reading the Build Info Inside a Go Binary<br>283 · Building Go Binaries for Other Platforms<br>284 · Using Build Tags | [release-1.0](../../v5/dist/index.html#project-release-1.0) |
| [Đối chiếu phiên bản công cụ](../../v5/dist/index.html#chapter-k11-6) | 285 · Testing Versions of Go<br>286 · Using go help to Learn More About Go Tooling | [release-0.1](../../v5/dist/index.html#project-release-0.1) |

## Chương 12 · [Bài tập và tổng kết](../../v5/dist/index.html#review-12)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Goroutine và thời điểm kết thúc](../../v5/dist/index.html#chapter-k12-1) | 287 · When to Use Concurrency<br>289 · Goroutines | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Gửi, nhận và sức chứa channel](../../v5/dist/index.html#chapter-k12-2) | 291 · Channels<br>291 · Reading, Writing, and Buffering | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Đóng kênh, range và nil](../../v5/dist/index.html#chapter-k12-3) | 292 · Using for-range and Channels<br>292 · Closing a Channel<br>293 · Understanding How Channels Behave | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [select và tính sẵn sàng](../../v5/dist/index.html#chapter-k12-4) | 294 · select | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [API đồng bộ và closure trong vòng lặp](../../v5/dist/index.html#chapter-k12-5) | 297 · Concurrency Practices and Patterns<br>297 · Keep Your APIs Concurrency-Free<br>298 · Goroutines, for Loops, and Varying Variables | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Dừng worker và tránh leak](../../v5/dist/index.html#chapter-k12-6) | 299 · Always Clean Up Your Goroutines<br>300 · Use the Context to Terminate Goroutines | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Backpressure và giới hạn tải](../../v5/dist/index.html#chapter-k12-7) | 301 · Know When to Use Buffered and Unbuffered Channels<br>302 · Implement Backpressure | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Tắt case và timeout](../../v5/dist/index.html#chapter-k12-8) | 304 · Turn Off a case in a select<br>304 · Time Out Code | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [WaitGroup và quyền đóng results](../../v5/dist/index.html#chapter-k12-9) | 306 · Use WaitGroups | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [sync.Once và khởi tạo](../../v5/dist/index.html#chapter-k12-10) | 308 · Run Code Exactly Once | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Ghép pipeline có điểm dừng](../../v5/dist/index.html#chapter-k12-11) | 309 · Put Your Concurrent Tools Together | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Mutex, RWMutex và data race](../../v5/dist/index.html#chapter-k12-12) | 313 · When to Use Mutexes Instead of Channels | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Atomic và giới hạn đồng bộ](../../v5/dist/index.html#chapter-k12-13) | 317 · Atomics—You Probably Don’t Need These<br>317 · Where to Learn More About Concurrency | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |

## Chương 13 · [Bài tập và tổng kết](../../v5/dist/index.html#review-13)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Reader, Writer và EOF](../../v5/dist/index.html#chapter-k13-1) | 319 · io and Friends | [hello-1.0](../../v5/dist/index.html#project-hello-1.0) |
| [Thời điểm, khoảng thời gian và đồng hồ](../../v5/dist/index.html#chapter-k13-2) | 324 · time<br>326 · Monotonic Time | [utility-1.0](../../v5/dist/index.html#project-utility-1.0) |
| [Timer và ticker](../../v5/dist/index.html#chapter-k13-3) | 327 · Timers and Timeouts | [monitor-0.1](../../v5/dist/index.html#project-monitor-0.1) |
| [JSON và struct tag](../../v5/dist/index.html#chapter-k13-4) | 327 · encoding/json<br>327 · Using Struct Tags to Add Metadata<br>329 · Unmarshaling and Marshaling | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [JSON stream và giới hạn body](../../v5/dist/index.html#chapter-k13-5) | 330 · JSON, Readers, and Writers<br>331 · Encoding and Decoding JSON Streams | [api-0.1](../../v5/dist/index.html#project-api-0.1) |
| [Tùy biến đọc JSON](../../v5/dist/index.html#chapter-k13-6) | 332 · Custom JSON Parsing | [api-0.1](../../v5/dist/index.html#project-api-0.1) |
| [HTTP client và vòng đời response](../../v5/dist/index.html#chapter-k13-7) | 336 · net/http<br>336 · The Client | [monitor-0.1](../../v5/dist/index.html#project-monitor-0.1) |
| [Handler, mux và ResponseController](../../v5/dist/index.html#chapter-k13-8) | 337 · The Server<br>342 · ResponseController | [api-0.1](../../v5/dist/index.html#project-api-0.1) |
| [Log có cấu trúc](../../v5/dist/index.html#chapter-k13-9) | 344 · Structured Logging | [api-0.1](../../v5/dist/index.html#project-api-0.1) |

## Chương 14 · [Bài tập và tổng kết](../../v5/dist/index.html#review-14)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Context và dữ liệu theo request](../../v5/dist/index.html#chapter-k14-1) | 349 · What Is the Context?<br>352 · Values | [monitor-0.1](../../v5/dist/index.html#project-monitor-0.1) |
| [Lan truyền tín hiệu hủy](../../v5/dist/index.html#chapter-k14-2) | 358 · Cancellation | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |
| [Deadline và ngân sách thời gian](../../v5/dist/index.html#chapter-k14-3) | 363 · Contexts with Deadlines | [monitor-0.1](../../v5/dist/index.html#project-monitor-0.1) |
| [Đưa hủy vào code của mình](../../v5/dist/index.html#chapter-k14-4) | 367 · Context Cancellation in Your Own Code | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |

## Chương 15 · [Bài tập và tổng kết](../../v5/dist/index.html#review-15)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Từ ví dụ sang test](../../v5/dist/index.html#chapter-k15-1) | 371 · Understanding the Basics of Testing<br>373 · Reporting Test Failures | [expense-1.0](../../v5/dist/index.html#project-expense-1.0) |
| [Fixture và dọn tài nguyên](../../v5/dist/index.html#chapter-k15-2) | 373 · Setting Up and Tearing Down<br>376 · Testing with Environment Variables<br>376 · Storing Sample Test Data | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [Cache, API công khai và so sánh](../../v5/dist/index.html#chapter-k15-3) | 377 · Caching Test Results<br>377 · Testing Your Public API<br>378 · Using go-cmp to Compare Test Results | [expense-1.0](../../v5/dist/index.html#project-expense-1.0) |
| [Table test và song song](../../v5/dist/index.html#chapter-k15-4) | 380 · Running Table Tests<br>382 · Running Tests Concurrently | [expense-1.0](../../v5/dist/index.html#project-expense-1.0) |
| [Đọc coverage đúng cách](../../v5/dist/index.html#chapter-k15-5) | 384 · Checking Your Code Coverage | [release-0.1](../../v5/dist/index.html#project-release-0.1) |
| [Fuzz bằng bất biến](../../v5/dist/index.html#chapter-k15-6) | 386 · Fuzzing | [git-0.1](../../v5/dist/index.html#project-git-0.1) |
| [Benchmark và chi phí ẩn](../../v5/dist/index.html#chapter-k15-7) | 393 · Using Benchmarks | [live-0.1](../../v5/dist/index.html#project-live-0.1) |
| [Stub và lỗi khó tái hiện](../../v5/dist/index.html#chapter-k15-8) | 397 · Using Stubs in Go | [task-0.2](../../v5/dist/index.html#project-task-0.2) |
| [httptest ở hai phía HTTP](../../v5/dist/index.html#chapter-k15-9) | 402 · Using httptest | [monitor-0.1](../../v5/dist/index.html#project-monitor-0.1) |
| [Test tích hợp và build tags](../../v5/dist/index.html#chapter-k15-10) | 405 · Using Integration Tests and Build Tags | [api-0.2](../../v5/dist/index.html#project-api-0.2) |
| [Phát hiện race](../../v5/dist/index.html#chapter-k15-11) | 406 · Finding Concurrency Problems with the Data Race Detector | [monitor-0.2](../../v5/dist/index.html#project-monitor-0.2) |

## Chương 16 · [Bài tập và tổng kết](../../v5/dist/index.html#review-16)

| Bài | Trang và đề mục | Dự án áp dụng |
| --- | --- | --- |
| [Type, Kind và Value](../../v5/dist/index.html#chapter-k16-1) | 410 · Reflection Lets You Work with Types at Runtime<br>411 · Types, Kinds, and Values | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Tạo giá trị, nil và CanSet](../../v5/dist/index.html#chapter-k16-2) | 415 · Make New Values<br>417 · Use Reflection to Check If an Interface’s Value Is nil | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Marshaler và struct tag](../../v5/dist/index.html#chapter-k16-3) | 417 · Use Reflection to Write a Data Marshaler | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Gọi hàm và dựng kiểu lúc chạy](../../v5/dist/index.html#chapter-k16-4) | 422 · Build Functions with Reflection to Automate Repetitive Tasks<br>423 · You Can Build Structs with Reflection, but Don’t<br>424 · Reflection Can’t Make Methods<br>424 · Use Reflection Only if It’s Worthwhile | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Kích thước, căn chỉnh và padding](../../v5/dist/index.html#chapter-k16-5) | 425 · unsafe Is Unsafe<br>426 · Using Sizeof and Offsetof | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Đọc nhị phân có giới hạn](../../v5/dist/index.html#chapter-k16-6) | 428 · Using unsafe to Convert External Binary Data<br>432 · Accessing Unexported Fields<br>433 · Using unsafe Tools | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
| [Cgo và quyền sở hữu bộ nhớ](../../v5/dist/index.html#chapter-k16-7) | 433 · Cgo Is for Integration, Not Performance | [release-0.2](../../v5/dist/index.html#project-release-0.2) |
