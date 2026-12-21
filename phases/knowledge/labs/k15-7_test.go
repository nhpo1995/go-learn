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
	put(t, dir, "go.mod", "module learn.test/app\ngo 1.24\n")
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

	put(t, dir, "join_test.go", `package lab
import("strings";"testing")
var result string
func BenchmarkJoin(b *testing.B){
 parts:=[]string{"alpha","beta","gamma","delta"}
 b.Run("plus",func(b *testing.B){
 for b.Loop(){s:="";for _,p:=range parts{s+=p};result=s}
 })
 b.Run("join",func(b *testing.B){
 for b.Loop(){result=strings.Join(parts,"")}
 })
}`)
	check(t, dir, true, "allocs/op", "go", "test", "-bench=.", "-benchmem", "-benchtime=50ms", "-count=3", ".")
}
