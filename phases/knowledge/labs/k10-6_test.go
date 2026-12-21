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

func TestGraph(t *testing.T) {
	dir := t.TempDir()
	for _, v := range []string{"v1.2.0", "v1.5.0", "v1.9.0"} {
		write(t, dir, v+"/go.mod", "module demo.test/lib\ngo 1.23\n")
	}
	for mod, v := range map[string]string{"a": "v1.2.0", "b": "v1.5.0"} {
		write(t, dir, mod+"/go.mod", "module demo.test/"+mod+"\ngo 1.23\nrequire demo.test/lib "+v+"\n")
	}
	const base = `module demo.test/root
go 1.23
require demo.test/a v1.0.0
replace demo.test/a => ./a
replace demo.test/b => ./b
replace demo.test/lib v1.2.0 => ./v1.2.0
replace demo.test/lib v1.5.0 => ./v1.5.0
replace demo.test/lib v1.9.0 => ./v1.9.0
`
	for _, tc := range []struct{ line, want string }{{"require demo.test/b v1.0.0\n", "v1.5.0"}, {"", "v1.2.0"}} {
		write(t, dir, "go.mod", base+tc.line)
		run(t, dir, "mod", "graph")
		got := run(t, dir, "list", "-m", "all")
		if !strings.Contains(got, "demo.test/lib "+tc.want) {
			t.Error("want", tc.want)
		}
	}
}
