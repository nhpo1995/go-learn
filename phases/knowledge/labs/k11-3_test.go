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
	put(t, dir, "docs/.draft", "test")
	put(t, dir, "main.go", `package main
import ("embed";"fmt")
//go:embed docs
var ordinary embed.FS
//go:embed all:docs
var all embed.FS
func main(){
 data,_:=ordinary.ReadFile("docs/help")
 _,a:=ordinary.ReadFile("docs/.draft")
 _,b:=all.ReadFile("docs/.draft")
 fmt.Println(string(data),a==nil,b==nil)
}
`)
	put(t, dir, "docs/help", "old")
	check(t, dir, true, "", "go", "build", "-o", "guide.exe", ".")
	put(t, dir, "docs/help", "new")
	check(t, dir, true, "old false true", filepath.Join(dir, "guide.exe"))
	check(t, dir, true, "new false true", "go", "run", ".")
}
