package lab

import (
	"context"
	"sync"
	"testing"
	"time"
)

func TestPipeline(t *testing.T) {
	for _, scenario := range []string{"success", "error", "timeout"} {
		t.Run(scenario, func(t *testing.T) {
			timeout := time.Second
			if scenario == "timeout" {
				timeout = 30 * time.Millisecond
			}
			ctx, cancel := context.WithTimeout(context.Background(), timeout)
			defer cancel()
			var wg sync.WaitGroup
			values := make(chan int)
			for _, n := range []int{3, 5} {
				wg.Add(1)
				go func(n int) {
					defer wg.Done()
					if scenario == "timeout" || scenario == "error" && n == 5 {
						<-ctx.Done()
						return
					}
					if scenario == "error" {
						n = -1
					}
					select {
					case values <- n:
					case <-ctx.Done():
					}
				}(n)
			}
			state := "success"
			sum := 0
		collect:
			for i := 0; i < 2; i++ {
				select {
				case n := <-values:
					if n < 0 {
						state = "error"
						break collect
					}
					sum += n
				case <-ctx.Done():
					state = "timeout"
					break collect
				}
			}
			cancel()
			wg.Wait()
			if state == "success" {
				t.Log("C", sum)
			}
			t.Log(state, "A and B stopped")
			if state != scenario || state == "success" && sum != 8 {
				t.Fail()
			}
		})
	}
}
