package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"go/version"
	"io"
	"io/fs"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"
)

type runResult struct {
	Status    string `json:"status"`
	Output    string `json:"output"`
	Truncated bool   `json:"truncated"`
}

type runLog struct {
	buf       bytes.Buffer
	truncated bool
}

func (log *runLog) Write(p []byte) (int, error) {
	n := min(len(p), (64<<10)-log.buf.Len())
	log.buf.Write(p[:n])
	log.truncated = log.truncated || n < len(p)
	return len(p), nil
}

type labRequest struct {
	Source *string           `json:"source"`
	Files  map[string]string `json:"files"`
	Mode   string            `json:"mode"`
	Stdin  string            `json:"stdin"`
	Args   []string          `json:"args"`
}

func (q *labRequest) valid() bool {
	if q.Source != nil && q.Files == nil {
		q.Files = map[string]string{"practice.go": *q.Source}
	}
	if len(q.Files) == 0 || len(q.Files) > 64 || len(q.Args) > 64 {
		return false
	}
	for name := range q.Files {
		if !fs.ValidPath(name) || name == "." || strings.ContainsAny(name, "\\:\x00") || !filepath.IsLocal(name) {
			return false
		}
	}
	switch q.Mode {
	case "", "run", "test", "make", "plan", "clean":
		return true
	}
	return false
}

type labStep struct {
	name    string
	args    []string
	timeout time.Duration
	failure string
}

func runLab(ctx context.Context, q labRequest) (runResult, error) {
	dir, err := os.MkdirTemp("", "golearn-practice-")
	if err != nil {
		return runResult{}, err
	}
	defer os.RemoveAll(dir)
	if _, ok := q.Files["go.mod"]; !ok {
		lang := strings.TrimPrefix(version.Lang(runtime.Version()), "go")
		if lang == "" {
			lang = "1.23"
		}
		q.Files["go.mod"] = "module example.com/hello\n\ngo " + lang + "\n"
	}
	for name, source := range q.Files {
		path := filepath.Join(dir, filepath.FromSlash(name))
		if err := os.MkdirAll(filepath.Dir(path), 0700); err != nil {
			return runResult{}, err
		}
		if err := os.WriteFile(path, []byte(source), 0600); err != nil {
			return runResult{}, err
		}
	}
	var output runLog
	executable := filepath.Join(dir, ".golearn-run.exe")
	steps := []labStep{
		{"go", []string{"build", "-o", executable, "."}, time.Minute, "build-error"},
		{executable, q.Args, 5 * time.Second, "runtime-error"},
	}
	switch q.Mode {
	case "test":
		steps = []labStep{{"go", []string{"test", "-v", "-count=1", "-timeout=45s", "./..."}, 75 * time.Second, "test-error"}}
	case "make", "plan", "clean":
		args := []string{"build"}
		if q.Mode == "plan" {
			args = []string{"-n", "build"}
		}
		steps = []labStep{{"make", args, 25 * time.Second, "make-error"}}
		if q.Mode == "clean" {
			steps = append(steps, labStep{"make", []string{"clean"}, 10 * time.Second, "make-error"}, labStep{"make", []string{"build"}, 25 * time.Second, "make-error"})
		}
	}
	for _, step := range steps {
		stepCtx, cancel := context.WithTimeout(ctx, step.timeout)
		cmd := exec.CommandContext(stepCtx, step.name, step.args...)
		cmd.Dir = dir
		cmd.Env = append(cmd.Environ(), "GOWORK=off")
		cmd.Stdin = strings.NewReader(q.Stdin)
		configureLabCommand(cmd)
		if step.name == "make" {
			fmt.Fprintln(&output, "make", strings.Join(step.args, " "))
		}
		cmd.Stdout, cmd.Stderr = &output, &output
		cmd.WaitDelay = time.Second
		err := cmd.Run()
		timedOut := errors.Is(stepCtx.Err(), context.DeadlineExceeded)
		cancel()
		if ctx.Err() != nil {
			return runResult{}, ctx.Err()
		}
		if timedOut {
			return runResult{"timeout", output.buf.String(), output.truncated}, nil
		}
		if err != nil {
			var exit *exec.ExitError
			if !errors.As(err, &exit) {
				return runResult{step.failure, err.Error(), false}, nil
			}
			if step.name == "make" {
				fmt.Fprintln(&output, exit.ExitCode())
			} else if step.failure == "runtime-error" {
				output.Write([]byte("\n" + exit.Error()))
			}
			return runResult{step.failure, output.buf.String(), output.truncated}, nil
		}
		if step.name == "make" {
			fmt.Fprintln(&output, 0)
		}
		if q.Mode == "clean" {
			for _, name := range []string{"hello", "hello.exe", "main.go", "go.mod", "Makefile"} {
				_, err := os.Stat(filepath.Join(dir, name))
				if err == nil {
					fmt.Fprintln(&output, name, "· còn")
				} else if os.IsNotExist(err) {
					fmt.Fprintln(&output, name, "· thiếu")
				}
			}
		}
	}
	return runResult{"ok", output.buf.String(), output.truncated}, nil
}

func serveRun(w http.ResponseWriter, r *http.Request, slot chan struct{}) {
	var req labRequest
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
	dec.DisallowUnknownFields()
	if dec.Decode(&req) != nil || !req.valid() || dec.Decode(&struct{}{}) != io.EOF {
		http.Error(w, "invalid source", http.StatusBadRequest)
		return
	}
	select {
	case slot <- struct{}{}:
		defer func() { <-slot }()
	default:
		http.Error(w, "busy", http.StatusTooManyRequests)
		return
	}
	result, err := runLab(r.Context(), req)
	if err != nil {
		http.Error(w, "local Go unavailable", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(result)
}
