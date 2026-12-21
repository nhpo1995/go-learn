.DEFAULT_GOAL := run

.PHONY: vet build run

vet:
	go vet .

build: vet
	go build .

run: build
	.\hello.exe

clear:
	go clean .
