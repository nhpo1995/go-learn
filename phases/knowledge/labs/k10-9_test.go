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
	put(t, dir, "go.work", "go 1.23\nuse (\n .\n ./lib\n)\n")
	put(t, dir, "lib/go.mod", "module learn.test/lib\ngo 1.23\n")
	put(t, dir, "lib/lib.go", "package lib\nconst N=17")
	put(t, dir, "main.go", `package main
import ("fmt";"learn.test/lib")
func main(){fmt.Println(lib.N)}
`)
	cmd := exec.Command("go", "run", ".")
	cmd.Dir = dir
	cmd.Env = append(os.Environ(), "GOWORK="+filepath.Join(dir, "go.work"), "GOPROXY=off", "GOFLAGS=")
	b, err := cmd.CombinedOutput()
	t.Log("workspace on", string(b))
	if err != nil || strings.TrimSpace(string(b)) != "17" {
		t.Fatal(err)
	}
	check(t, dir, false, "learn.test/lib", "go", "run", ".")
}
