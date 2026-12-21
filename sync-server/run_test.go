package main

import (
	"context"
	"strings"
	"testing"
)

func TestPracticeRunLimits(t *testing.T) {
	for _, tc := range []struct {
		name, body, status string
		truncated          bool
	}{
		{"output limit", "for i:=0;i<70000;i++ { print(\"a\") }", "ok", true},
		{"runtime error", "panic(\"stop\")", "runtime-error", false},
		{"timeout", "for {}", "timeout", false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			result, err := runLab(context.Background(), labRequest{Files: map[string]string{"practice.go": "package main\nfunc main(){" + tc.body + "}"}})
			if err != nil || result.Status != tc.status || result.Truncated != tc.truncated {
				t.Fatalf("status=%q truncated=%t err=%v", result.Status, result.Truncated, err)
			}
			if tc.truncated && result.Output != strings.Repeat("a", 64<<10) {
				t.Fatal("unexpected output prefix")
			}
		})
	}
}
