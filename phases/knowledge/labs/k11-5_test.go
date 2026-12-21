package lab

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func write(t *testing.T, dir, name, src string) {
	t.Helper()
	p := filepath.Join(dir, name)
	if err := os.MkdirAll(filepath.Dir(p), 0755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(p, []byte(src), 0644); err != nil {
		t.Fatal(err)
	}
}
func run(t *testing.T, dir string, args ...string) string {
	t.Helper()
	c := exec.Command("go", args...)
	c.Dir = dir
	c.Env = append(os.Environ(), "GOWORK=off", "GOPROXY=off", "GOFLAGS=")
	b, err := c.CombinedOutput()
	if err != nil {
		t.Fatal(err, string(b))
	}
	t.Log(args, string(b))
	return strings.TrimSpace(string(b))
}

func TestTags(t *testing.T) {
	dir := t.TempDir()
	write(t, dir, "go.mod", "module demo.test/tags\ngo 1.23\n")
	write(t, dir, "main.go", "package main\nimport \"fmt\"\nfunc main(){fmt.Print(backend)}\n")
	for _, tag := range []string{"demo", "!demo"} {
		name := strings.ReplaceAll(tag, "!", "no_")
		write(t, dir, name+".go", "//go:build "+tag+"\n\npackage main\nconst backend=\""+name+"\"\n")
	}
	for _, tc := range []struct{ flag, want string }{{"", "no_demo"}, {"demo", "demo"}} {
		flag := "-tags=" + tc.flag
		run(t, dir, "list", flag, "-f", "{{.GoFiles}}", ".")
		bin := filepath.Join(dir, tc.want+".exe")
		run(t, dir, "build", flag, "-o", bin, ".")
		run(t, dir, "version", "-m", bin)
		b, err := exec.Command(bin).Output()
		t.Log("backend", string(b))
		if err != nil || string(b) != tc.want {
			t.Fatal(err, string(b))
		}
	}
}
