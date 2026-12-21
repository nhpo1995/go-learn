package main

import (
	"encoding/json"
	"errors"
	"maps"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"sync"
)

type fields map[string]string
type lessons map[string]fields
type conflict struct {
	Key, Field string
	Choices    []string
}
type state struct {
	Base      lessons
	Data      lessons
	Conflicts []conflict
	Last      string
}
type server struct {
	mu      sync.Mutex
	file    string
	repo    repository
	state   state
	busy    bool
	problem string
	trigger chan struct{}
}

var keyPattern = regexp.MustCompile(`^golearn:(v[56]):([a-z0-9][a-z0-9.:_-]{0,79})$`)
var fieldPattern = regexp.MustCompile(`^[a-zA-Z0-9_.:-]{1,100}$`)

func valid(key string, f fields) bool {
	if !keyPattern.MatchString(key) || f == nil {
		return false
	}
	for k, v := range f {
		if !fieldPattern.MatchString(k) || k == "__proto__" || k == "constructor" || k == "prototype" {
			return false
		}
		if k == "step" || k == "page" {
			max := byte('3')
			if k == "page" {
				max = '5'
			} else if strings.HasPrefix(key, "golearn:v6:review-") {
				max = '2'
			}
			if len(v) != 1 || v[0] < '0' || v[0] > max {
				return false
			}
		}
	}
	return true
}
func clone(l lessons) lessons {
	out := lessons{}
	for k, f := range l {
		out[k] = maps.Clone(f)
	}
	return out
}
func (s *server) load() error {
	s.trigger = make(chan struct{}, 1)
	b, e := os.ReadFile(s.file)
	if errors.Is(e, os.ErrNotExist) {
		s.state = state{Data: lessons{}, Base: lessons{}}
		return nil
	}
	if e != nil {
		return e
	}
	if json.Unmarshal(b, &s.state) != nil || s.state.Data == nil || s.state.Base == nil {
		return errors.New("invalid local state, keep the file for recovery")
	}
	return nil
}

// Commit a whole snapshot before acknowledging a browser edit.
func (s *server) change(fn func(*state) error) error {
	next := s.state
	next.Data = clone(next.Data)
	next.Conflicts = slices.Clone(next.Conflicts)
	if err := fn(&next); err != nil {
		return err
	}
	b, e := json.Marshal(next)
	if e != nil {
		return e
	}
	f, e := os.CreateTemp(filepath.Dir(s.file), "draft-*")
	if e != nil {
		return e
	}
	defer os.Remove(f.Name())
	_, e = f.Write(b)
	if e == nil {
		e = f.Sync()
	}
	if err := f.Close(); e == nil {
		e = err
	}
	if e == nil {
		e = os.Rename(f.Name(), s.file)
	}
	if e == nil {
		s.state = next
	}
	return e
}

func (st *state) patch(key string, base, edits fields) {
	if len(edits) == 0 {
		return
	}
	if st.Data[key] == nil {
		st.Data[key] = fields{}
	}
	for k, v := range edits {
		old, exists := st.Data[key][k]
		before, was := base[k]
		if exists && old == v {
			continue
		}
		// Navigation is a cursor, not learner evidence.
		cursor := k == "page" || k == "step" || key == "golearn:v6:profile" && k == "route"
		unresolved := false
		for i, c := range st.Conflicts {
			if c.Key == key && c.Field == k {
				if !slices.Contains(c.Choices, v) {
					st.Conflicts[i].Choices = append(slices.Clone(c.Choices), v)
				}
				unresolved = true
				break
			}
		}
		if unresolved {
			continue
		}
		if !cursor && exists && (!was || old != before) {
			st.Conflicts = append(st.Conflicts, conflict{key, k, []string{old, v}})
			continue
		}
		st.Data[key][k] = v
	}
}

// Replay local changes over the fetched branch. Missing fields are never
// interpreted as deletions. An explicit empty string is a real edit.
func (st *state) merge(remote lessons) {
	local := st.Data
	st.Data = clone(remote)
	for key, f := range local {
		edits := fields{}
		for k, v := range f {
			b, ok := st.Base[key][k]
			_, present := remote[key][k]
			if !present || !ok || b != v {
				edits[k] = v
			}
		}
		st.patch(key, st.Base[key], edits)
	}
	for i, c := range st.Conflicts {
		if v, ok := st.Data[c.Key][c.Field]; ok && !slices.Contains(c.Choices, v) {
			st.Conflicts[i].Choices = append(slices.Clone(c.Choices), v)
		}
	}
	st.Base = remote
}
func (st *state) resolve(c conflict, value string) error {
	for i, item := range st.Conflicts {
		if item.Key == c.Key && item.Field == c.Field && slices.Equal(item.Choices, c.Choices) && slices.Contains(item.Choices, value) {
			if st.Data[c.Key] == nil {
				st.Data[c.Key] = fields{}
			}
			st.Data[c.Key][c.Field] = value
			st.Conflicts = slices.Delete(st.Conflicts, i, i+1)
			return nil
		}
	}
	return errors.New("conflict has changed")
}
