//go:build !linux

package main

import "os/exec"

func configureLabCommand(cmd *exec.Cmd) {}
