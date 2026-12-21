package lab

import (
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestBoth(t *testing.T) {
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/health" {
			http.NotFound(w, r)
			return
		}
		w.WriteHeader(http.StatusAccepted)
		io.WriteString(w, "queued")
	})
	verify := func(t *testing.T, res *http.Response) {
		t.Helper()
		defer res.Body.Close()
		b, err := io.ReadAll(res.Body)
		t.Log(res.Status, string(b))
		if err != nil || res.StatusCode != 202 || string(b) != "queued" {
			t.Fatal(res.Status, string(b), err)
		}
	}
	t.Run("handler", func(t *testing.T) {
		rr := httptest.NewRecorder()
		h.ServeHTTP(rr, httptest.NewRequest("GET", "/health", nil))
		verify(t, rr.Result())
	})
	t.Run("client", func(t *testing.T) {
		s := httptest.NewServer(h)
		defer s.Close()
		c := s.Client()
		c.Timeout = 3 * time.Second
		res, err := c.Get(s.URL + "/health")
		if err != nil {
			t.Fatal(err)
		}
		verify(t, res)
	})
}
