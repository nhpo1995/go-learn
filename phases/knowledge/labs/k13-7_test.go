package lab

import (
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestResponse(t *testing.T) {
	s := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/item" {
			http.NotFound(w, r)
			return
		}
		io.WriteString(w, "item")
	}))
	defer s.Close()
	c := s.Client()
	c.Timeout = 3 * time.Second
	for path, want := range map[string]int{"/item": 200, "/missing": 404} {
		resp, err := c.Get(s.URL + path)
		if err != nil {
			t.Fatal(err)
		}
		b, err := io.ReadAll(resp.Body)
		closeErr := resp.Body.Close()
		t.Log(path, resp.Status, string(b))
		if err != nil || closeErr != nil || resp.StatusCode != want {
			t.Fatal(resp.Status, err, closeErr)
		}
	}
}
