package lab

import (
	"os"
	"testing"
)

func TestCleanup(t *testing.T) {
	old, had := os.LookupEnv("LAB_MODE")
	var dir, order string
	t.Run("fixture", func(t *testing.T) {
		dir = t.TempDir()
		t.Setenv("LAB_MODE", "trial")
		t.Cleanup(func() { order += "A" })
		t.Cleanup(func() { order += "B" })
	})
	t.Log("cleanup:", order)
	if order != "BA" {
		t.Fatal(order)
	}
	if v, ok := os.LookupEnv("LAB_MODE"); v != old || ok != had {
		t.Fatal("env not restored")
	}
	if _, err := os.Stat(dir); !os.IsNotExist(err) {
		t.Fatal("dir remains", err)
	}
}
