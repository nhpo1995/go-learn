package lab

import (
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

type masked struct{ http.ResponseWriter }
type wrapped struct{ http.ResponseWriter }

func (w wrapped) Unwrap() http.ResponseWriter { return w.ResponseWriter }
func TestFlush(t *testing.T) {
	for _, tc := range []struct {
		name string
		want bool
	}{{"direct", true}, {"masked", false}, {"unwrap", true}} {
		rec := httptest.NewRecorder()
		var w http.ResponseWriter = rec
		switch tc.name {
		case "masked":
			w = masked{rec}
		case "unwrap":
			w = wrapped{rec}
		}
		err := http.NewResponseController(w).Flush()
		t.Log(tc.name, rec.Flushed, err)
		if rec.Flushed != tc.want || tc.want && err != nil || !tc.want && !errors.Is(err, http.ErrNotSupported) {
			t.Fail()
		}
	}
}
