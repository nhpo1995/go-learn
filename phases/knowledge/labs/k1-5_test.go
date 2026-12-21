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
	if _, err := exec.LookPath("make"); err != nil {
		t.Skip("GNU Make chưa có trong PATH")
	}
	put(t, dir, "Makefile", ".PHONY: build vet\nbuild: vet\n\tgo build -o sample.exe .\nvet:\n\tgo vet .\n")
	for _, arg := range []string{"", ", 1"} {
		put(t, dir, "main.go", "package main\nimport \"fmt\"\nfunc main(){fmt.Printf(\"%d\""+arg+")}\n")
		if arg == "" {
			check(t, dir, false, "Printf", "make", "build")
		} else {
			check(t, dir, true, "go build", "make", "build")
		}
		_, err := os.Stat(filepath.Join(dir, "sample.exe"))
		if (arg == "" && !os.IsNotExist(err)) || (arg != "" && err != nil) {
			t.Fatal("unexpected artifact", err)
		}
	}
}
