package lab

import (
	"reflect"
	"testing"
)

func TestLayout(t *testing.T) {
	for _, v := range []any{struct {
		A byte
		B int64
		C byte
	}{}, struct {
		B int64
		A byte
		C byte
	}{}} {
		typ := reflect.TypeOf(v)
		var end uintptr
		for i := 0; i < typ.NumField(); i++ {
			f := typ.Field(i)
			t.Log(f.Name, "offset", f.Offset, "gap", f.Offset-end, "alignment", f.Type.Align())
			if f.Offset%uintptr(f.Type.Align()) != 0 {
				t.Fatal(f.Name)
			}
			end = f.Offset + f.Type.Size()
		}
		t.Log("size", typ.Size(), "tail", typ.Size()-end)
	}
}
