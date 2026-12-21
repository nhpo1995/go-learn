package lab

import (
	"strings"
	"testing"
)

func TestTrim(t *testing.T) {
	for _, tc := range []struct{ name, in, want string }{{"empty", " ", ""}, {"unicode", "\t Hà Nội  ", "Hà Nội"}} {
		tc := tc
		t.Run(tc.name, func(t *testing.T) {
			t.Parallel()
			if got := strings.TrimSpace(tc.in); got != tc.want {
				t.Errorf("got %q want %q", got, tc.want)
			}
		})
	}
}
