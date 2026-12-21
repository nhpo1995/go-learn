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
	put(t, dir, "team/internal/x/x.go", "package x")
	for _, p := range []string{"team/ok", "other"} {
		put(t, dir, p+"/use.go", "package user\nimport _ \"learn.test/app/team/internal/x\"")
		if p == "other" {
			check(t, dir, false, "not allowed", "go", "build", "./other")
		} else {
			check(t, dir, true, "", "go", "build", "./team/ok")
		}
	}
	put(t, dir, "a/a.go", "package a\nimport _ \"learn.test/app/b\"")
	put(t, dir, "b/b.go", "package b\nimport _ \"learn.test/app/a\"")
	check(t, dir, false, "import cycle", "go", "build", "./a")
}
