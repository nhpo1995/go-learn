// Copy this file into your Hello CLI V1.0 module. Run: go test -v -run '^TestHelloInput$' .
package main

import (
	"bytes"
	"context"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestHelloInput(t *testing.T) {
	exe := filepath.Join(t.TempDir(), "hello.exe")
	if out, err := exec.Command("go", "build", "-o", exe, ".").CombinedOutput(); err != nil {
		t.Fatalf("Build: %v\n%s", err, out)
	}
	const prompt = "Tên: "
	const invalid = "Tên không được rỗng.\n"
	tests := []struct{ name, input, want string }{
		{"simple", "NHP\n", prompt + "Xin chào, NHP!\n"},
		{"spaces", "\t An  Bình \r\n", prompt + "Xin chào, An  Bình!\n"},
		{"retry", "\n  \t\nLan\n", prompt + invalid + prompt + invalid + prompt + "Xin chào, Lan!\n"},
		{"eof", "", prompt},
		{"emptyThenEOF", "\n", prompt + invalid + prompt},
		{"noNewline", "Hà", prompt + "Xin chào, Hà!\n"},
		{"stopAfterFirst", "Minh\nLan\n", prompt + "Xin chào, Minh!\n"},
		{"unicodeSpace", "\u2003Mai\u00a0\n", prompt + "Xin chào, Mai!\n"},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
			defer cancel()
			cmd := exec.CommandContext(ctx, exe)
			cmd.Stdin = strings.NewReader(tc.input)
			// Discard excess output if a broken loop keeps printing after EOF.
			out := &helloCapture{}
			cmd.Stdout = out
			cmd.Stderr = out
			err := cmd.Run()
			if ctx.Err() != nil {
				t.Fatal("Quá 2 giây. Kiểm tra điều kiện dừng khi hết dữ liệu.")
			}
			if err != nil {
				t.Fatalf("Lỗi chạy: %v, log: %q", err, out.String())
			}
			got := strings.ReplaceAll(out.String(), "\r\n", "\n")
			if got != tc.want {
				t.Errorf("stdin %q\nMuốn %q\nNhận %q", tc.input, tc.want, got)
			}
		})
	}
}

type helloCapture struct{ buf bytes.Buffer }

func (c *helloCapture) String() string { return c.buf.String() }
func (c *helloCapture) Write(p []byte) (int, error) {
	if left := 1024 - c.buf.Len(); left > 0 {
		if left > len(p) {
			left = len(p)
		}
		c.buf.Write(p[:left])
	}
	return len(p), nil
}
