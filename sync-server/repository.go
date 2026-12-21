package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"maps"
	"os"
	"os/exec"
	"reflect"
	"slices"
	"strings"
	"time"
)

const owner = "nhpo1995"
const slug = owner + "/go-learn-progress"
const endpoint = "https://github.com/" + slug + ".git"
const repoID = "R_kgDOWbuOuA"

type repository struct {
	dir, url string
	verify   func(context.Context) error
}

func private(ctx context.Context) error {
	b, e := exec.CommandContext(ctx, "gh", "api", "--hostname", "github.com", "repos/"+slug, "--jq", `[.node_id,.visibility,.full_name,.permissions.push]|@tsv`).Output()
	if e != nil || strings.TrimSpace(string(b)) != repoID+"\tprivate\t"+slug+"\ttrue" {
		return errors.New("Không xác minh được kho private. Kiểm tra mạng, gh auth status và quyền ghi.")
	}
	return nil
}
func (r repository) git(ctx context.Context, in string, args ...string) (string, error) {
	a := []string{"-c", "credential.helper=", "-c", "credential.helper=!gh auth git-credential", "-c", "http.followRedirects=false", "-c", "core.autocrlf=false", "-c", "user.name=GoLearn", "-c", "user.email=golearn@localhost"}
	cmd := exec.CommandContext(ctx, "git", append(a, args...)...)
	cmd.Dir = r.dir
	cmd.Stdin = strings.NewReader(in)
	for _, v := range os.Environ() {
		if !strings.HasPrefix(strings.ToUpper(v), "GIT_") {
			cmd.Env = append(cmd.Env, v)
		}
	}
	cmd.Env = append(cmd.Env, "GIT_TERMINAL_PROMPT=0", "GH_PROMPT_DISABLED=1", "GIT_CONFIG_NOSYSTEM=1", "GIT_CONFIG_GLOBAL="+os.DevNull)
	b, err := cmd.Output()
	if err != nil {
		return "", fmt.Errorf("Git %s chưa thành công. Dữ liệu vẫn ở máy này.", args[0])
	}
	return string(b), nil
}
func filename(key string) string { return strings.ReplaceAll(key, ":", "+") + ".json" }

// Use only objects in a dedicated bare cache. Never check out remote paths,
// run a merge in the learner's workspace or add files from the working tree.
func (r repository) fetch(ctx context.Context) (string, lessons, error) {
	if err := r.verify(ctx); err != nil {
		return "", nil, err
	}
	if _, err := r.git(ctx, "", "init", "--bare", "-q", "."); err != nil {
		return "", nil, err
	}
	refs, e := r.git(ctx, "", "ls-remote", r.url, "refs/heads/main")
	if e != nil || refs == "" {
		return "", lessons{}, e
	}
	if _, e = r.git(ctx, "", "fetch", "--no-tags", r.url, "refs/heads/main"); e != nil {
		return "", nil, e
	}
	head, e := r.git(ctx, "", "rev-parse", "FETCH_HEAD")
	if e != nil {
		return "", nil, e
	}
	head = strings.TrimSpace(head)
	// Git emits a flat JSON file per lesson, in the same order as ls-tree.
	names, e := r.git(ctx, "", "ls-tree", "--name-only", head)
	if e != nil {
		return "", nil, e
	}
	keys := []string{}
	var requests strings.Builder
	invalid := errors.New("Kho tiến độ có dữ liệu lạ. Đã dừng để tránh ghi đè.")
	for _, name := range strings.Fields(names) {
		key := strings.ReplaceAll(strings.TrimSuffix(name, ".json"), "+", ":")
		if !keyPattern.MatchString(key) || filename(key) != name {
			return "", nil, invalid
		}
		keys = append(keys, key)
		fmt.Fprintf(&requests, "%s:%s\n", head, name)
	}
	content, e := r.git(ctx, requests.String(), "cat-file", "--batch")
	if e != nil {
		return "", nil, e
	}
	buf := bytes.NewBufferString(content)
	remote := lessons{}
	for _, key := range keys {
		header, e := buf.ReadString('\n')
		var sha, typ string
		var size int
		if n, _ := fmt.Sscan(header, &sha, &typ, &size); e != nil || n != 3 || typ != "blob" || size < 0 || size >= buf.Len() {
			return "", nil, invalid
		}
		var data fields
		if json.Unmarshal(buf.Next(size), &data) != nil || !valid(key, data) {
			return "", nil, invalid
		}
		buf.Next(1)
		remote[key] = data
	}
	return head, remote, nil
}
func (r repository) push(ctx context.Context, head string, next, base lessons) error {
	if err := r.verify(ctx); err != nil {
		return err
	}
	if head != "" {
		if _, e := r.git(ctx, "", "read-tree", head); e != nil {
			return e
		}
	} else if _, e := r.git(ctx, "", "read-tree", "--empty"); e != nil {
		return e
	}
	for _, key := range slices.Sorted(maps.Keys(next)) {
		if maps.Equal(next[key], base[key]) {
			continue
		}
		if !valid(key, next[key]) {
			return errors.New("Dữ liệu không hợp lệ")
		}
		data, _ := json.MarshalIndent(next[key], "", "  ")
		blob, e := r.git(ctx, string(data)+"\n", "hash-object", "-w", "--stdin")
		if e != nil {
			return e
		}
		if _, e = r.git(ctx, "", "update-index", "--add", "--cacheinfo", "100644,"+strings.TrimSpace(blob)+","+filename(key)); e != nil {
			return e
		}
	}
	tree, e := r.git(ctx, "", "write-tree")
	if e != nil {
		return e
	}
	args := []string{"commit-tree", strings.TrimSpace(tree)}
	if head != "" {
		args = append(args, "-p", head)
	}
	id, e := r.git(ctx, "Sync GoLearn progress\n", args...)
	if e != nil {
		return e
	}
	_, e = r.git(ctx, "", "push", r.url, strings.TrimSpace(id)+":refs/heads/main")
	return e
}

func (s *server) syncOnce() (err error) {
	s.mu.Lock()
	if s.busy {
		s.mu.Unlock()
		return nil
	}
	s.busy = true
	s.mu.Unlock()
	defer func() {
		s.mu.Lock()
		defer s.mu.Unlock()
		s.busy = false
		s.problem = ""
		if err != nil {
			s.problem = err.Error()
		}
	}()
	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	defer cancel()
	head, remote, err := s.repo.fetch(ctx)
	if err != nil {
		return err
	}
	s.mu.Lock()
	if head == "" && len(s.state.Base) > 0 {
		s.mu.Unlock()
		return errors.New("Không tìm thấy nhánh main đã đồng bộ.")
	}
	err = s.change(func(st *state) error { st.merge(remote); return nil })
	blocked := len(s.state.Conflicts) > 0
	snapshot := clone(s.state.Data)
	s.mu.Unlock()
	if err != nil || blocked {
		return err
	}
	if !reflect.DeepEqual(snapshot, remote) {
		if err = s.repo.push(ctx, head, snapshot, remote); err != nil {
			return err
		}
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.change(func(st *state) error {
		st.Base = snapshot
		st.Last = time.Now().UTC().Format(time.RFC3339)
		return nil
	})
}
