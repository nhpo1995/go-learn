package lab

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func fixture(t *testing.T) string {
	t.Helper()
	dir := t.TempDir()
	put(t, dir, "go.mod", "module learn.test/app\ngo 1.23\n")
	return dir
}
func put(t *testing.T, dir, name, data string) {
	t.Helper()
	file := filepath.Join(dir, name)
	if err := os.MkdirAll(filepath.Dir(file), 0755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(file, []byte(data), 0644); err != nil {
		t.Fatal(err)
	}
}
func check(t *testing.T, dir string, pass bool, contains string, args ...string) {
	t.Helper()
	cmd := exec.Command(args[0], args[1:]...)
	cmd.Dir = dir
	cmd.Env = append(os.Environ(), "GOWORK=off", "GOPROXY=off", "GOFLAGS=")
	b, err := cmd.CombinedOutput()
	t.Log(args, string(b))
	if (err == nil) != pass || !strings.Contains(string(b), contains) {
		t.Fatalf("expected success=%t and %q, got %v", pass, contains, err)
	}
}

func TestObservation(t *testing.T) {
	dir := fixture(t)

	put(t, dir, "allow.go", "package lab\nfunc allow(n int)bool{if n<0{return false};return true}")
	put(t, dir, "allow_test.go", `package lab
import "testing"
func TestSigns(t *testing.T){if allow(-1)||!allow(1){t.Error("sign")}}`)
	check(t, dir, true, "100.0%", "go", "test", "-cover", ".")
	put(t, dir, "zero_test.go", `package lab
import "testing"
func TestZero(t *testing.T){if allow(0){t.Error("zero accepted")}}`)
	check(t, dir, false, "zero accepted", "go", "test", "-cover", ".")
}
