.DEFAULT_GOAL := run

.PHONY: vet build run clean

vet:
	go vet .

build: vet
	go build .

run: build
	.\hello.exe

clean:
	go clean .
