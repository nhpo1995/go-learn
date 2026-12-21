package lab

import (
	"strings"
	"testing"
)

func FuzzCut(f *testing.F) {
	for _, s := range []string{"", "a\x00b", "Hà Nội\x00", "x\x00\x00"} {
		f.Add(s)
	}
	f.Fuzz(func(t *testing.T, s string) {
		a, b, found := strings.Cut(s, "\x00")
		if !found {
			if a != s || b != "" || strings.Contains(s, "\x00") {
				t.Fatalf("miss %q", s)
			}
			return
		}
		if strings.Contains(a, "\x00") || a+"\x00"+b != s {
			t.Fatalf("split %q", s)
		}
	})
}
