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

	put(t, dir, "unit_test.go", `package demo
import "testing"
func TestUnit(t *testing.T){t.Log("unit")}`)
	put(t, dir, "disk_test.go", `//go:build integration

package demo
import("testing";"os";"path/filepath")
func TestDisk(t *testing.T){
 path:=filepath.Join(t.TempDir(),"state")
 if err:=os.WriteFile(path,[]byte("ok"),0600);err!=nil{t.Fatal(err)}
 if b,err:=os.ReadFile(path);err!=nil||string(b)!="ok"{t.Fatal(string(b),err)}
}`)
	check(t, dir, true, "no tests to run", "go", "test", "-v", "-run=TestDisk", ".")
	check(t, dir, true, "PASS: TestDisk", "go", "test", "-v", "-tags=integration", "-run=TestDisk", ".")
}
