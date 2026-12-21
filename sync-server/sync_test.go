package main

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

const lesson = "golearn:v6:k1-5"

func ok(t *testing.T, err error) {
	t.Helper()
	if err != nil {
		t.Fatal(err)
	}
}
func remote(t *testing.T) string {
	d := t.TempDir()
	ok(t, exec.Command("git", "init", "--bare", "-q", d).Run())
	return d
}
func machine(t *testing.T, url string) *server {
	s := &server{file: filepath.Join(t.TempDir(), "state.json"), repo: repository{t.TempDir(), url, func(context.Context) error { return nil }}}
	ok(t, s.load())
	return s
}
func (s *server) edit(t *testing.T, key string, f fields) {
	t.Helper()
	ok(t, s.change(func(st *state) error { st.patch(key, st.Data[key], f); return nil }))
}
func TestTwoMachines(t *testing.T) {
	url := remote(t)
	a, b := machine(t, url), machine(t, url)
	ok(t, a.syncOnce())
	a.edit(t, lesson, fields{"draft": "fmt.Println(1)\n", "step": "2", "notes": "Tiếng Việt"})
	a.edit(t, "golearn:v5:hello:1.3", fields{"page": "4"})
	ok(t, a.syncOnce())
	ok(t, b.syncOnce())
	if !reflect.DeepEqual(a.state.Data, b.state.Data) {
		t.Fatal(b.state)
	}
	a.edit(t, lesson, fields{"draft": "A"})
	b.edit(t, lesson, fields{"notes": "B"})
	ok(t, a.syncOnce())
	ok(t, b.syncOnce())
	if b.state.Data[lesson]["draft"] != "A" || b.state.Data[lesson]["notes"] != "B" || len(b.state.Conflicts) > 0 {
		t.Fatal(b.state)
	}
	ok(t, a.syncOnce())
	a.edit(t, lesson, fields{"notes": "new A"})
	b.edit(t, lesson, fields{"notes": "new B"})
	ok(t, a.syncOnce())
	ok(t, b.syncOnce())
	ok(t, b.load())
	ok(t, b.syncOnce())
	if len(b.state.Conflicts) != 1 {
		t.Fatal(b.state)
	}
	c := b.state.Conflicts[0]
	if !reflect.DeepEqual(c.Choices, []string{"new A", "new B"}) {
		t.Fatal(c)
	}
	if b.state.resolve(c, "unknown") == nil {
		t.Fatal("invalid resolution accepted")
	}
	ok(t, b.state.resolve(c, "new B"))
	ok(t, b.syncOnce())
	ok(t, a.syncOnce())
	if a.state.Data[lesson]["notes"] != "new B" {
		t.Fatal(a.state)
	}
}
func TestOfflineAndRejectedPush(t *testing.T) {
	url := remote(t)
	a, b := machine(t, url), machine(t, url)
	a.edit(t, lesson, fields{"notes": "base"})
	ok(t, a.syncOnce())
	ok(t, b.syncOnce())
	head, base, err := a.repo.fetch(context.Background())
	ok(t, err)
	b.edit(t, lesson, fields{"notes": "server"})
	ok(t, b.syncOnce())
	a.edit(t, lesson, fields{"draft": "offline"})
	if a.repo.push(context.Background(), head, a.state.Data, base) == nil {
		t.Fatal("non-fast-forward accepted")
	}
	a.repo.url = filepath.Join(t.TempDir(), "missing")
	if a.syncOnce() == nil {
		t.Fatal("offline succeeded")
	}
	ok(t, a.load())
	if a.state.Data[lesson]["draft"] != "offline" {
		t.Fatal("lost draft")
	}
	a.repo.url = url
	ok(t, a.syncOnce())
	ok(t, b.syncOnce())
	if b.state.Data[lesson]["draft"] != "offline" || b.state.Data[lesson]["notes"] != "server" {
		t.Fatal(b.state)
	}
}
func TestGuard(t *testing.T) {
	s := machine(t, remote(t))
	s.repo.verify = func(context.Context) error { return errors.New("not private") }
	if s.syncOnce() == nil || s.repo.push(context.Background(), "", lessons{}, lessons{}) == nil {
		t.Fatal("privacy gate bypassed")
	}
	h := s.handler(host, nil)
	for _, c := range []struct {
		origin, addr, body string
		want               int
	}{
		{"null", host, "{}", 403}, {"http://" + host, "elsewhere", "{}", 403},
		{"http://" + host, host, `{"Edits":[{"Key":"../../hello","Changes":{"draft":"x"}}]}`, 409},
		{"http://" + host, host, `{"Edits":[{"Key":"golearn:v6:k1-5","Changes":{"step":"8"}}]}`, 409},
		{"http://" + host, host, `{"Edits":[{"Key":"golearn:v6:k1-5","Changes":{"step":"3"}}]}`, 200},
	} {
		r := httptest.NewRequest("POST", "http://"+c.addr+"/api/edit", strings.NewReader(c.body))
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("Origin", c.origin)
		r.Header.Set("X-GoLearn", "6.1")
		w := httptest.NewRecorder()
		h.ServeHTTP(w, r)
		if w.Code != c.want {
			t.Fatal(w.Code, c)
		}
	}
}

// Opt-in, read only. Never push test records to GitHub.
func TestPrivateFetch(t *testing.T) {
	if os.Getenv("GOLEARN_CHECK_PRIVATE") != "1" {
		t.Skip("local tests only")
	}
	r := repository{t.TempDir(), endpoint, private}
	_, _, err := r.fetch(context.Background())
	ok(t, err)
}

// Test-only harness for browser_sync.py. It cannot use production storage.
func TestBrowserFixture(t *testing.T) {
	if os.Getenv("GOLEARN_BROWSER_TEST") != "1" {
		t.Skip("run browser_sync.py")
	}
	html, err := os.ReadFile("../v5/dist/index.html")
	ok(t, err)
	s := machine(t, remote(t))
	ok(t, s.syncOnce())
	go s.loop()
	mux := http.NewServeMux()
	mux.Handle("/", s.handler(host, html))
	stopped := make(chan struct{})
	mux.HandleFunc("/end-test", func(w http.ResponseWriter, r *http.Request) { close(stopped) })
	srv := http.Server{Addr: host, Handler: mux}
	go func() { <-stopped; srv.Close() }()
	if err = srv.ListenAndServe(); err != http.ErrServerClosed {
		t.Fatal(err)
	}
}
