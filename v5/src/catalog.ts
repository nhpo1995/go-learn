import type sample from "./lessons/utility-0.1.json";

export type Lesson = typeof sample;
const lessons = import.meta.glob<Lesson>("./lessons/*.json", {
  eager: true,
  import: "default",
});
const projects = import.meta.glob<string>("../../phases/projects/[0-9]*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});
import coverage from "../../phases/projects/coverage.md?raw";

const bullets = (s: string) =>
  s
    .split("\n")
    .filter((x) => x.startsWith("- "))
    .map((x) => x.slice(2));
export const chapters = coverage
  .replaceAll("\r", "")
  .split(/^## /m)
  .slice(1)
  .map((s) => ({
    title: s.split("\n")[0],
    stage: s.match(/tại (\d+)/)?.[1],
    task: s.match(/\) · (Bài tập .+)/)?.[1],
    topics: bullets(s),
  }));

export const groups = Object.entries(projects)
  .sort()
  .map(([path, raw]) => {
    const [, stage, slug] = path.match(/(\d\d)-(\w+)\.md$/)!;
    const [head, ...parts] = raw.replaceAll("\r", "").split(/^## /m);
    const [name, , purpose, , scope] = head.split("\n");
    const project = name.slice(7);
    const versions = parts
      .filter((s) => s.startsWith("V"))
      .map((s) => {
        const [meta, reading, lab, build, ui, accept] = s.split(/^### .+\n/m);
        const [version, title] = meta.split("\n")[0].split(/ · (.*)/);
        const id = slug + "-" + version.slice(1);
        const route =
          (
            { "hello-0.2": "make", "hello-1.0": "input" } as Record<
              string,
              string
            >
          )[id] ?? id;
        const content = lessons["./lessons/" + route + ".json"];
        const mockups = Array.from(
          reading.matchAll(/\*\*(.+?)\*\*\s+```text\n([\s\S]*?)\n```/g),
          (m) => [m[1], m[2]],
        );
        if ((route === id && !content) || !mockups.length)
          throw Error("Thiếu bài " + id);
        return {
          route,
          stage,
          project,
          purpose,
          scope,
          version,
          title,
          content,
          minutes: meta.match(/(\d+) phút/)?.[1],
          book: reading.trim().split("\n")[0],
          links: Array.from(
            reading.matchAll(/\[(.*?)\]\((https?:\/\/[^)]+)\)/g),
            (m) => [m[1], m[2]],
          ),
          mockups,
          lab: bullets(lab),
          build: bullets(build),
          ui: bullets(ui),
          accept: bullets(accept),
        };
      });
    return { name: name.slice(2), versions };
  });
export const catalog = groups.flatMap((g) => g.versions);
export type Entry = (typeof catalog)[number];
export const current =
  catalog.find((x) => x.route === location.hash.slice(1)) ??
  catalog.find((x) => x.route === "make")!;

export function testFile(d: Lesson) {
  const name = d.signature.split("(")[0];
  const cases = d.cases
    .map(
      ([args, want], i) => `
    if got := ${name}(${args}); got != ${want} {
        t.Errorf("Ca ${i + 1}: got %v, want %v", got, ${want})
    }`,
    )
    .join("\n");
  const pointer = d.cases.some(([args]) => args.includes("boolPtr("));
  return `package main

import "testing"

${pointer ? "func boolPtr(b bool) *bool { return &b }\n\n" : ""}func TestV5${name}(t *testing.T) {${cases}
${name === "Finish" ? '    v := false\n    Finish(&v)\n    if !v { t.Error("Done vẫn false sau khi gọi") }\n' : ""}}
`;
}
