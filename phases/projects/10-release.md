# 10 · Product Release

Đóng gói Workspace Manager và kiểm tra trên máy đích.

Tạo bản phát hành thử cục bộ. Chương 16 dùng module lab tách khỏi sản phẩm.

[Lộ trình](../../curriculum/roadmap.md) · [Đối chiếu sách](coverage.md) · [Đánh giá](../../curriculum/assessment-rubric.md)

## V0.1 · Module và CI

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-10-v0) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 10 tr. 223–261, Ch. 11 tr. 263–281, Ch. 15 tr. 371–386, 405–408.

[Module-reference](https://go.dev/ref/mod) · [go-build](https://pkg.go.dev/cmd/go) · [GitHub-Actions](https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-go) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [Go race detector](https://go.dev/doc/articles/race_detector)

**Kết quả**

```text
Product Release · 0.1
── CI local
fmt  vet  test
integration · pending
```

**Ca biên**

```text
Product Release · 0.1
── CI local
× TestWorkspaceRestore
package skipped
```

### Mini lab

- Tạo hai module tạm dùng chung dependency khác version. Dự đoán MVS rồi kiểm tra go list -m all với workspace bật và tắt.
- Thử package internal từ ngoài phạm vi, import cycle và một test lỗi có chủ ý.

### Tự triển khai

- Tách API và internal. Thử replace, retract, vendor, version major, proxy và private module trên dữ liệu giả. Không publish.
- Tạo pipeline kiểm tra fmt, vet, lint, govulncheck, test, coverage, race và integration tag. Tách cache và fixture, chạy thử local.

### Giao diện và đầu ra

- Mỗi bước có trạng thái, phiên bản Go và nguyên nhân thất bại.

### Nghiệm thu

- Test lỗi chặn đóng gói. Sau sửa chạy sạch từ checkout không phụ thuộc go.work cá nhân.
- Ghi được version được chọn và nguyên nhân. Test tích hợp có log riêng. Bước chưa chạy ghi pending.

## V0.2 · Lab riêng · Reflect, unsafe và cgo

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-10-v1) · Dự kiến 300 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 16 tr. 409–438, thực nghiệm trong practice/labs riêng.

[reflect](https://pkg.go.dev/reflect) · [unsafe](https://pkg.go.dev/unsafe) · [encoding/binary](https://pkg.go.dev/encoding/binary) · [cgo](https://pkg.go.dev/cmd/cgo) · [go-build](https://pkg.go.dev/cmd/go)

**Kết quả**

```text
Product Release · 0.2
── Lab · isolated
type=Size  kind=int64
binary    truncated → error
Go    C    42 = 42
```

**Ca biên**

```text
Product Release · 0.2
── Toolchain
 compiler unavailable
cgo pending
```

### Mini lab

- So sánh Type/Kind của defined type, nil và typed nil. Thử giá trị settable, đọc tag, tạo struct và gọi hàm qua reflect.
- Đo Sizeof/Offsetof hai thứ tự field. Đọc cùng fixture nhị phân bằng encoding/binary. Giải thích padding, endian và giới hạn field không export.
- Trong module riêng, thử gọi hàm C nhỏ và so với bản Go. Ghi compiler, CGO_ENABLED và ranh giới quản lý bộ nhớ.

### Tự triển khai

- So sánh marshaler thử nghiệm với JSON chuẩn, xử lý kind ngoài phạm vi. Ghi giới hạn tạo method và chi phí reflection.
- So sánh kết quả decode trên fixture hợp lệ và thiếu byte. Chạy vet. Tách file cgo bằng build constraint, có bản thuần Go.

### Giao diện và đầu ra

- Bảng bằng chứng theo nền tảng. Thiếu compiler thì ghi pending cho phần cgo.

### Nghiệm thu

- Typed nil được giải thích đúng. Input không hỗ trợ trả lỗi thay vì panic. Ghi offset thật, không hard-code kích thước máy.
- Fixture ngắn trả lỗi. C và Go cho cùng kết quả trên 0, 1, 42 khi đủ toolchain. Build sản phẩm không phụ thuộc lab.

## V1.0 · Đóng gói và smoke test

[Xem mockup tương tác](../../go-lab-roadmap-v4.html#stage-10-v2) · Dự kiến 240 phút thực hành, chia nhiều lượt.

### Đọc và giải thích

Ch. 11 tr. 274–286, Ch. 15 tr. 402–408. Đối chiếu toàn bộ chương 1–16.

[go-build](https://pkg.go.dev/cmd/go) · [testing: T, TempDir, Run](https://pkg.go.dev/testing) · [os/exec: CommandContext](https://pkg.go.dev/os/exec)

**Kết quả**

```text
Product Release · 1.0
── workspace --version
workspace 1.0.0    windows-amd64
smoke · repo  tree  shell
```

**Ca biên**

```text
Product Release · 1.0
── Verification
× checksum mismatch
installation stopped
```

### Mini lab

- Thử embed help, generate metadata và build tags. Kiểm tra go version -m trên binary.
- Build cho máy đích và thử cross-build thành phần portable. Ghi rõ giới hạn backend PTY và cgo.

### Tự triển khai

- Đóng gói binary, README, license của dependency cần phân phối, cấu hình mẫu không chứa đường dẫn riêng và checksum.
- Viết hướng dẫn cài, nâng cấp, rollback. Thử từ thư mục trống trên OS đích với repo giả, không phát hành công khai.

### Giao diện và đầu ra

- --version và --help chạy độc lập. Có bảng phân biệt đã build và đã chạy.

### Nghiệm thu

- Kiểm tra checksum, chạy ngoài IDE, mở repo, lọc branch, refresh cây, mở/đóng terminal rồi thoát sạch.
- Config lỗi có hướng phục hồi. Thay về bản trước vẫn mở được config cũ. Đối chiếu từng đề mục, bài tập và bằng chứng còn thiếu.

## Bàn giao từng phiên bản

Lưu đường dẫn bài làm, dự đoán, lệnh chạy, kết quả mong đợi và thực tế từng ca, một biến thể tự thử, mức hỗ trợ và phần còn chờ. Chạy `go fmt ./...`, `go vet ./...` và `go test ./...` khi có test. Mockup chỉ minh họa, không phải log đã chạy.
