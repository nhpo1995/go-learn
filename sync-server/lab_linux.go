package main

import (
	"os/exec"
	"syscall"
)

// Stop nested go/test/make processes along with their parent on cancellation.
func configureLabCommand(cmd *exec.Cmd) {
	cmd.SysProcAttr = &syscall.SysProcAttr{Setpgid: true}
	cmd.Cancel = func() error { return syscall.Kill(-cmd.Process.Pid, syscall.SIGKILL) }
}
