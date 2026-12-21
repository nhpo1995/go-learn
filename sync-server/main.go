package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
	"time"
)

const host = "127.0.0.1:47831"

type edit struct {
	Key           string
	Base, Changes fields
}
type request struct {
	Edits    []edit
	Conflict conflict
	Choice   string
}
type view struct {
	Data          lessons
	Conflicts     []conflict
	Last, Problem string
	Busy, Dirty   bool
}

func (s *server) queue() {
	select {
	case s.trigger <- struct{}{}:
	default:
	}
}
func (s *server) loop() {
	ticker := time.NewTicker(5 * time.Minute)
	defer ticker.Stop()
	for {
		select {
		case <-ticker.C:
		case <-s.trigger:
		}
		if err := s.syncOnce(); err != nil {
			log.Print(err)
		}
	}
}
func (s *server) handler(addr string, html []byte) http.Handler {
	runSlot := make(chan struct{}, 1)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
		if r.Host != addr {
			http.Error(w, "host", 403)
			return
		}
		if r.Method == "GET" && r.URL.Path == "/" {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			w.Write(html)
			return
		}
		if r.Method != "POST" || r.Header.Get("Origin") != "http://"+addr || r.Header.Get("Content-Type") != "application/json" || r.Header.Get("X-GoLearn") != "6.1" {
			http.Error(w, "origin", 403)
			return
		}
		if r.URL.Path == "/api/run" {
			serveRun(w, r, runSlot)
			return
		}
		var q request
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16<<20))
		dec.DisallowUnknownFields()
		if dec.Decode(&q) != nil || dec.Decode(&struct{}{}) != io.EOF {
			http.Error(w, "request", 400)
			return
		}
		s.mu.Lock()
		defer s.mu.Unlock()
		var err error
		switch r.URL.Path {
		case "/api/edit", "/api/leave":
			err = s.change(func(st *state) error {
				for _, p := range q.Edits {
					if !valid(p.Key, p.Changes) {
						return errors.New("invalid lesson")
					}
					st.patch(p.Key, p.Base, p.Changes)
				}
				return nil
			})
			if err == nil && r.URL.Path == "/api/leave" {
				s.queue()
			}
		case "/api/resolve":
			err = s.change(func(st *state) error { return st.resolve(q.Conflict, q.Choice) })
			if err == nil {
				s.queue()
			}
		case "/api/sync":
			s.queue()
		case "/api/state":
		default:
			http.NotFound(w, r)
			return
		}
		if err != nil {
			http.Error(w, "edit rejected", 409)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		st := s.state
		var data lessons
		if r.URL.Path == "/api/state" {
			data = st.Data
		}
		json.NewEncoder(w).Encode(view{data, st.Conflicts, st.Last, s.problem, s.busy || len(s.trigger) > 0, !reflect.DeepEqual(st.Base, st.Data)})
	})
}
func main() {
	web := flag.String("web", "../v5/dist/index.html", "web build")
	open := flag.Bool("open", false, "open in Windows browser")
	flag.Parse()
	html, err := os.ReadFile(*web)
	if err != nil {
		log.Fatal(err)
	}
	if !bytes.Contains(html, []byte("GoLearn")) {
		log.Fatal("missing web build")
	}
	listener, err := net.Listen("tcp4", host)
	if err != nil {
		log.Fatal(err)
	}
	home, err := os.UserHomeDir()
	if err != nil {
		log.Fatal(err)
	}
	dir := filepath.Join(home, ".golearn", "sync-v1")
	repoDir := filepath.Join(dir, "cache.git")
	if err = os.MkdirAll(repoDir, 0700); err != nil {
		log.Fatal(err)
	}
	s := &server{file: filepath.Join(dir, "state.json"), repo: repository{repoDir, endpoint, private}}
	if err = s.load(); err != nil {
		log.Fatal(err)
	}
	fmt.Println("GoLearn V6.1 • Checking private progress...")
	if err = s.syncOnce(); err != nil {
		log.Print(err)
	}
	go s.loop()
	fmt.Println("http://" + host + " • Ctrl+C to stop")
	srv := http.Server{Handler: s.handler(host, html), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 30 * time.Second, WriteTimeout: 90 * time.Second, IdleTimeout: 60 * time.Second}
	if *open {
		if err := exec.Command("rundll32.exe", "url.dll,FileProtocolHandler", "http://"+host+"/").Start(); err != nil {
			log.Print(err)
		}
	}
	log.Fatal(srv.Serve(listener))
}
