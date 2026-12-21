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
	put(t, dir, "go.mod", "module learn.test/app\ngo 1.23\nrequire learn.test/lib/v2 v2.0.0\nreplace learn.test/lib/v2 => ./lib\n")
	put(t, dir, "lib/go.mod", "module learn.test/lib/v2\ngo 1.23\n")
	put(t, dir, "main.go", `package main
import ("fmt";"learn.test/lib/v2")
func main(){fmt.Println(lib.Name)}
`)
	for _, label := range []string{"alpha", "beta"} {
		put(t, dir, "lib/lib.go", "package lib\nconst Name=\""+label+"\"")
		if label == "beta" {
			check(t, dir, true, "alpha", "go", "run", "-mod=vendor", ".")
		}
		check(t, dir, true, "", "go", "mod", "vendor")
		check(t, dir, true, label, "go", "run", "-mod=vendor", ".")
	}
}
