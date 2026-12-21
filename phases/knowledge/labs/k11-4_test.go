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
	put(t, dir, "main.go", `package main
import "fmt"
//go:generate go run ./generator
func main(){fmt.Println(revision)}
`)
	put(t, dir, "version.go", "package main\nconst revision=1")
	put(t, dir, "generator/gen.go", `package main
import "os"
func main(){
 if err:=os.WriteFile("version.go",[]byte("package main\nconst revision=2"),0644);err!=nil{panic(err)}
}
`)
	check(t, dir, true, "go run ./generator", "go", "generate", "-n", ".")
	check(t, dir, true, "1", "go", "run", ".")
	check(t, dir, true, "", "go", "generate", ".")
	check(t, dir, true, "2", "go", "run", ".")
}
