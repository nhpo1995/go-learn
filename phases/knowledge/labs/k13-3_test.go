package lab

import (
	"testing"
	"testing/synctest"
	"time"
)

func TestTicks(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		start := time.Now()
		tick := time.NewTicker(time.Second)
		defer tick.Stop()
		timer := time.NewTimer(1500 * time.Millisecond)
		defer timer.Stop()
		for i, at := range []time.Time{<-tick.C, <-timer.C, <-tick.C} {
			d := at.Sub(start)
			t.Log(i, d)
			if d != []time.Duration{time.Second, 1500 * time.Millisecond, 2 * time.Second}[i] {
				t.Fatal(d)
			}
		}
		tick.Stop()
		time.Sleep(3 * time.Second)
		select {
		case _, ok := <-tick.C:
			t.Fatal("unexpected receive", ok)
		default:
			t.Log("no value")
		}
	})
}
