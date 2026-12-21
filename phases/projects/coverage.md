# Đối chiếu 16 chương · Learning Go, Second Edition

Jon Bodner, O’Reilly, 2024. Trang in + 24 = trang PDF của bản 494 trang. Danh sách theo bookmark PDF. Stage là nơi rà soát chính. Có thể đọc sớm và dùng lại bằng chứng ở stage sau. Sau mỗi phiên ghi mục đã học, kết quả, mức hỗ trợ, mục thiếu và lý do bỏ qua vào [hồ sơ](../../LEARNING_PROGRESS.md). Mỗi chương phải đối chiếu toàn bộ Exercises và tiêu chí [syllabus](../../SYLLABUS.md) trước khi đóng.

## Ch. 1 · Setting Up Your Go Environment · tr. 1–15

[Rà soát tại 00 · Hello CLI](00-hello.md) · Bài tập tr. 14. Đối chiếu build, clean, compatibility và cập nhật. Giữ ngoại lệ Playground trong hồ sơ.

- 1 · Installing the Go Tools
- 2 · Troubleshooting Your Go Installation
- 2 · Go Tooling
- 3 · Your First Go Program
- 3 · Making a Go Module
- 4 · go build
- 5 · go fmt
- 7 · go vet
- 8 · Choose Your Tools
- 8 · Visual Studio Code
- 9 · GoLand
- 10 · The Go Playground
- 12 · Makefiles
- 13 · The Go Compatibility Promise
- 14 · Staying Up-to-Date
- 14 · Exercises
- 15 · Wrapping Up

## Ch. 2 · Predeclared Types and Declarations · tr. 17–36

[Rà soát tại 01 · Developer Utility CLI](01-utility.md) · Bài tập tr. 35. Đổi constant thành biến có kiểu. Giải thích overflow, literal và lỗi unused.

- 17 · The Predeclared Types
- 17 · The Zero Value
- 18 · Literals
- 19 · Booleans
- 20 · Numeric Types
- 25 · A Taste of Strings and Runes
- 26 · Explicit Type Conversion
- 27 · Literals Are Untyped
- 28 · var Versus :=
- 30 · Using const
- 32 · Typed and Untyped Constants
- 32 · Unused Variables
- 33 · Naming Variables and Constants
- 35 · Exercises
- 36 · Wrapping Up

## Ch. 3 · Composite Types · tr. 37–66

[Rà soát tại 02 · Expense Tracker](02-expense.md) · Bài tập tr. 65. So sánh array, slice, map nil, clear, copy, conversion, set và byte/rune trên tên tiếng Việt.

- 37 · Arrays—Too Rigid to Use Directly
- 39 · Slices
- 41 · len
- 41 · append
- 42 · Capacity
- 43 · make
- 44 · Emptying a Slice
- 45 · Declaring Your Slice
- 46 · Slicing Slices
- 49 · copy
- 50 · Converting Arrays to Slices
- 51 · Converting Slices to Arrays
- 52 · Strings and Runes and Bytes
- 56 · Maps
- 57 · Reading and Writing a Map
- 58 · The comma ok Idiom
- 59 · Deleting from Maps
- 59 · Emptying a Map
- 59 · Comparing Maps
- 60 · Using Maps as Sets
- 61 · Structs
- 63 · Anonymous Structs
- 64 · Comparing and Converting Structs
- 65 · Exercises
- 66 · Wrapping Up

## Ch. 4 · Blocks, Shadows, and Control Structures · tr. 67–92

[Rà soát tại 01 · Developer Utility CLI](01-utility.md) · Bài tập tr. 92. Dự đoán shadowing và loop có nhãn. So sánh switch thường, switch không biểu thức và goto trong ví dụ cô lập.

- 67 · Blocks
- 68 · Shadowing Variables
- 71 · if
- 72 · for, Four Ways
- 72 · The Complete for Statement
- 73 · The Condition-Only for Statement
- 74 · The Infinite for Statement
- 75 · break and continue
- 76 · The for-range Statement
- 82 · Labeling Your for Statements
- 83 · Choosing the Right for Statement
- 84 · switch
- 87 · Blank Switches
- 89 · Choosing Between if and switch
- 89 · goto—Yes, goto
- 92 · Exercises
- 92 · Wrapping Up

## Ch. 5 · Functions · tr. 93–117

[Rà soát tại 01 · Developer Utility CLI](01-utility.md) · Bài tập tr. 116. So sánh variadic, multiple/named returns, closure và defer trên nhánh lỗi. Giải thích call by value.

- 93 · Declaring and Calling Functions
- 94 · Simulating Named and Optional Parameters
- 95 · Variadic Input Parameters and Slices
- 96 · Multiple Return Values
- 97 · Multiple Return Values Are Multiple Values
- 97 · Ignoring Returned Values
- 98 · Named Return Values
- 99 · Blank Returns—Never Use These!
- 100 · Functions Are Values
- 103 · Function Type Declarations
- 103 · Anonymous Functions
- 105 · Closures
- 107 · Passing Functions as Parameters
- 108 · Returning Functions from Functions
- 109 · defer
- 114 · Go Is Call by Value
- 116 · Exercises
- 117 · Wrapping Up

## Ch. 6 · Pointers · tr. 119–141

[Rà soát tại 03 · Task Manager](03-task.md) · Bài tập tr. 141. Đối chiếu nil và zero, map và slice khi truyền tham trị. Dùng benchmark stage 07 để kiểm chứng chi phí buffer và GC.

- 119 · A Quick Pointer Primer
- 123 · Don’t Fear the Pointers
- 125 · Pointers Indicate Mutable Parameters
- 129 · Pointers Are a Last Resort
- 130 · Pointer Passing Performance
- 131 · The Zero Value Versus No Value
- 131 · The Difference Between Maps and Slices
- 135 · Slices as Buffers
- 136 · Reducing the Garbage Collector’s Workload
- 139 · Tuning the Garbage Collector
- 141 · Exercises
- 141 · Wrapping Up

## Ch. 7 · Types, Methods, and Interfaces · tr. 143–179

[Rà soát tại 03 · Task Manager](03-task.md) · Bài tập tr. 178. Thử method set, embedding, function adapter, iota, interface nil và comparability. So sánh DI thủ công với Wire trong sách.

- 143 · Types in Go
- 144 · Methods
- 145 · Pointer Receivers and Value Receivers
- 148 · Code Your Methods for nil Instances
- 149 · Methods Are Functions Too
- 150 · Functions Versus Methods
- 150 · Type Declarations Aren’t Inheritance
- 151 · Types Are Executable Documentation
- 152 · iota Is for Enumerations—Sometimes
- 154 · Use Embedding for Composition
- 156 · Embedding Is Not Inheritance
- 157 · A Quick Lesson on Interfaces
- 158 · Interfaces Are Type-Safe Duck Typing
- 162 · Embedding and Interfaces
- 162 · Accept Interfaces, Return Structs
- 164 · Interfaces and nil
- 165 · Interfaces Are Comparable
- 166 · The Empty Interface Says Nothing
- 167 · Type Assertions and Type Switches
- 170 · Use Type Assertions and Type Switches Sparingly
- 173 · Function Types Are a Bridge to Interfaces
- 174 · Implicit Interfaces Make Dependency Injection Easier
- 178 · Wire
- 178 · Go Isn’t Particularly Object-Oriented (and That’s Great)
- 178 · Exercises
- 179 · Wrapping Up

## Ch. 8 · Generics · tr. 181–202

[Rà soát tại 04 · DevTree · Disk Analyzer](04-devtree.md) · Bài tập tr. 201. So sánh lọc cụ thể và generic. Kiểm tra inference, type terms, comparable và giới hạn của cấu trúc generic.

- 181 · Generics Reduce Repetitive Code and Increase Type Safety
- 184 · Introducing Generics in Go
- 187 · Generic Functions Abstract Algorithms
- 188 · Generics and Interfaces
- 190 · Use Type Terms to Specify Operators
- 193 · Type Inference and Generics
- 193 · Type Elements Limit Constants
- 194 · Combining Generic Functions with Generic Data Structures
- 196 · More on comparable
- 198 · Things That Are Left Out
- 199 · Idiomatic Go and Generics
- 201 · Adding Generics to the Standard Library
- 201 · Future Features Unlocked
- 201 · Exercises
- 202 · Wrapping Up

## Ch. 9 · Errors · tr. 203–221

[Rà soát tại 04 · DevTree · Disk Analyzer](04-devtree.md) · Bài tập tr. 221. Bọc nhiều nguyên nhân, kiểm tra Is/As, thử panic/recover, stack trace và defer trong lab tách riêng.

- 203 · How to Handle Errors: The Basics
- 205 · Use Strings for Simple Errors
- 205 · Sentinel Errors
- 208 · Errors Are Values
- 210 · Wrapping Errors
- 212 · Wrapping Multiple Errors
- 214 · Is and As
- 217 · Wrapping Errors with defer
- 218 · panic and recover
- 220 · Getting a Stack Trace from an Error
- 221 · Exercises
- 221 · Wrapping Up

## Ch. 10 · Modules, Packages, and Imports · tr. 223–261

[Rà soát tại 10 · Product Release](10-release.md) · Bài tập tr. 261. Giải thích dependency graph, major version, private proxy, init, tài liệu API và workspace qua hai module cục bộ.

- 223 · Repositories, Modules, and Packages
- 224 · Using go.mod
- 225 · Use the go Directive to Manage Go Build Versions
- 226 · The require Directive
- 227 · Building Packages
- 227 · Importing and Exporting
- 227 · Creating and Accessing a Package
- 230 · Naming Packages
- 230 · Overriding a Package’s Name
- 231 · Documenting Your Code with Go Doc Comments
- 234 · Using the internal Package
- 235 · Avoiding Circular Dependencies
- 236 · Organizing Your Module
- 238 · Gracefully Renaming and Reorganizing Your API
- 239 · Avoiding the init Function if Possible
- 240 · Working with Modules
- 240 · Importing Third-Party Code
- 245 · Working with Versions
- 247 · Minimal Version Selection
- 248 · Updating to Compatible Versions
- 248 · Updating to Incompatible Versions
- 250 · Vendoring
- 251 · Using pkg.go.dev
- 251 · Publishing Your Module
- 252 · Versioning Your Module
- 254 · Overriding Dependencies
- 255 · Retracting a Version of Your Module
- 255 · Using Workspaces to Modify Modules Simultaneously
- 259 · Module Proxy Servers
- 259 · Specifying a Proxy Server
- 260 · Using Private Repositories
- 260 · Additional Details
- 261 · Exercises
- 261 · Wrapping Up

## Ch. 11 · Go Tooling · tr. 263–286

[Rà soát tại 10 · Product Release](10-release.md) · Bài tập tr. 286. Đọc build info, so sánh tags, embed và generate. Kiểm tra artifact ở môi trường sạch.

- 263 · Using go run to Try Out Small Programs
- 264 · Adding Third-Party Tools with go install
- 266 · Improving Import Formatting with goimports
- 267 · Using Code-Quality Scanners
- 268 · staticcheck
- 269 · revive
- 270 · golangci-lint
- 272 · Using govulncheck to Scan for Vulnerable Dependencies
- 274 · Embedding Content into Your Program
- 277 · Embedding Hidden Files
- 278 · Using go generate
- 281 · Working with go generate and Makefiles
- 281 · Reading the Build Info Inside a Go Binary
- 283 · Building Go Binaries for Other Platforms
- 284 · Using Build Tags
- 285 · Testing Versions of Go
- 286 · Using go help to Learn More About Go Tooling
- 286 · Exercises
- 286 · Wrapping Up

## Ch. 12 · Concurrency in Go · tr. 287–318

[Rà soát tại 07 · Live DevTree](07-live.md) · Bài tập tr. 317. Thử close, nil channel, loop capture, Once, mutex, atomic và backpressure. Ghi phiên bản Go khi dự đoán.

- 287 · When to Use Concurrency
- 289 · Goroutines
- 291 · Channels
- 291 · Reading, Writing, and Buffering
- 292 · Using for-range and Channels
- 292 · Closing a Channel
- 293 · Understanding How Channels Behave
- 294 · select
- 297 · Concurrency Practices and Patterns
- 297 · Keep Your APIs Concurrency-Free
- 298 · Goroutines, for Loops, and Varying Variables
- 299 · Always Clean Up Your Goroutines
- 300 · Use the Context to Terminate Goroutines
- 301 · Know When to Use Buffered and Unbuffered Channels
- 302 · Implement Backpressure
- 304 · Turn Off a case in a select
- 304 · Time Out Code
- 306 · Use WaitGroups
- 308 · Run Code Exactly Once
- 309 · Put Your Concurrent Tools Together
- 313 · When to Use Mutexes Instead of Channels
- 317 · Atomics—You Probably Don’t Need These
- 317 · Where to Learn More About Concurrency
- 317 · Exercises
- 318 · Wrapping Up

## Ch. 13 · The Standard Library · tr. 319–347

[Rà soát tại 06 · Task Management API](06-api.md) · Bài tập tr. 347. Thử JSON stream và custom parser, timer, HTTP client/server, ResponseController và log có cấu trúc.

- 319 · io and Friends
- 324 · time
- 326 · Monotonic Time
- 327 · Timers and Timeouts
- 327 · encoding/json
- 327 · Using Struct Tags to Add Metadata
- 329 · Unmarshaling and Marshaling
- 330 · JSON, Readers, and Writers
- 331 · Encoding and Decoding JSON Streams
- 332 · Custom JSON Parsing
- 336 · net/http
- 336 · The Client
- 337 · The Server
- 342 · ResponseController
- 344 · Structured Logging
- 347 · Exercises
- 347 · Wrapping Up

## Ch. 14 · The Context · tr. 349–369

[Rà soát tại 07 · Live DevTree](07-live.md) · Bài tập tr. 368. Phân biệt value theo request với tham số nghiệp vụ. Chứng minh server và worker thực sự thoát sau khi hủy.

- 349 · What Is the Context?
- 352 · Values
- 358 · Cancellation
- 363 · Contexts with Deadlines
- 367 · Context Cancellation in Your Own Code
- 368 · Exercises
- 369 · Wrapping Up

## Ch. 15 · Writing Tests · tr. 371–408

[Rà soát tại 10 · Product Release](10-release.md) · Bài tập tr. 408. Tổng hợp testdata, t.Setenv, cache, go-cmp, parallel, coverage, stub, fuzz, bench, httptest, integration và race.

- 371 · Understanding the Basics of Testing
- 373 · Reporting Test Failures
- 373 · Setting Up and Tearing Down
- 376 · Testing with Environment Variables
- 376 · Storing Sample Test Data
- 377 · Caching Test Results
- 377 · Testing Your Public API
- 378 · Using go-cmp to Compare Test Results
- 380 · Running Table Tests
- 382 · Running Tests Concurrently
- 384 · Checking Your Code Coverage
- 386 · Fuzzing
- 393 · Using Benchmarks
- 397 · Using Stubs in Go
- 402 · Using httptest
- 405 · Using Integration Tests and Build Tags
- 406 · Finding Concurrency Problems with the Data Race Detector
- 408 · Exercises
- 408 · Wrapping Up

## Ch. 16 · Here Be Dragons: Reflect, Unsafe, and Cgo · tr. 409–438

[Rà soát tại 10 · Product Release](10-release.md) · Bài tập tr. 438. Đối chiếu ba lab riêng, ghi giới hạn các kỹ thuật và lý do giữ chúng ngoài sản phẩm.

- 410 · Reflection Lets You Work with Types at Runtime
- 411 · Types, Kinds, and Values
- 415 · Make New Values
- 417 · Use Reflection to Check If an Interface’s Value Is nil
- 417 · Use Reflection to Write a Data Marshaler
- 422 · Build Functions with Reflection to Automate Repetitive Tasks
- 423 · You Can Build Structs with Reflection, but Don’t
- 424 · Reflection Can’t Make Methods
- 424 · Use Reflection Only if It’s Worthwhile
- 425 · unsafe Is Unsafe
- 426 · Using Sizeof and Offsetof
- 428 · Using unsafe to Convert External Binary Data
- 432 · Accessing Unexported Fields
- 433 · Using unsafe Tools
- 433 · Cgo Is for Integration, Not Performance
- 438 · Exercises
- 438 · Wrapping Up
