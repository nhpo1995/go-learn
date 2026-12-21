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

	put(t, dir, "sum_test.go", `package sum
import "testing"
func TestSum(t *testing.T){if got:=sum(2,3);got!=5{t.Errorf("got %d want 5",got)}}`)
	put(t, dir, "sum.go", "package sum\nfunc sum(a,b int)int{return a-b}")
	check(t, dir, false, "got -1 want 5", "go", "test", "-count=1", ".")
	put(t, dir, "sum.go", "package sum\nfunc sum(a,b int)int{return a+b}")
	check(t, dir, true, "PASS", "go", "test", "-v", "-count=1", ".")
}
